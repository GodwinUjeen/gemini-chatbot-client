// src/app/chat/copy-code.directive.ts
import {
  Directive,
  ElementRef,
  Renderer2,
  OnInit,
  inject,
} from '@angular/core';

@Directive({
  selector: 'markdown',
  standalone: true,
})
export class CopyCodeDirective implements OnInit {
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);

  ngOnInit() {
    // Delay slightly to wait for ngx-markdown to finish rendering the HTML
    setTimeout(() => {
      this.addCopyFunctionality();
    }, 50);
  }

  private addCopyFunctionality() {
    const componentElement = this.el.nativeElement;

    // 1. --- HANDLE BLOCK-LEVEL CODE (<pre><code>) ---
    const blockCodeBlocks = componentElement.querySelectorAll('pre');

    blockCodeBlocks.forEach((pre: HTMLElement) => {
      this.injectBlockCopyButton(pre);
    });

    // 2. --- HANDLE INLINE CODE (<code>) ---
    // Select all code elements that are NOT direct children of a <pre> block
    const inlineCodeBlocks = componentElement.querySelectorAll(
      'code:not(pre > code)'
    );

    inlineCodeBlocks.forEach((code: HTMLElement) => {
      // Ensure we only process elements that haven't been modified
      if (!code.getAttribute('title')) {
        this.makeInlineCodeClickable(code);
      }
    });
  }

  // Helper for BLOCK-LEVEL code (Injects button)
  private injectBlockCopyButton(preElement: HTMLElement) {
    const codeElement = preElement.querySelector('code');
    if (!codeElement || preElement.querySelector('.copy-button-injected'))
      return;

    const codeText = codeElement.textContent || '';

    const button = this.renderer.createElement('button');
    this.renderer.setProperty(button, 'textContent', 'Copy');
    this.renderer.addClass(button, 'copy-button-injected'); // Block CSS hook

    // 1. Add click listener
    this.renderer.listen(button, 'click', () => {
      navigator.clipboard
        .writeText(codeText)
        .then(() => {
          this.renderer.setProperty(button, 'textContent', 'Copied!');
          setTimeout(
            () => this.renderer.setProperty(button, 'textContent', 'Copy'),
            2000
          );
        })
        .catch((err) => {
          console.error('Failed to copy block code: ', err);
        });
    });

    // 2. Inject button
    this.renderer.insertBefore(preElement, button, preElement.firstChild);
  }

  // Helper for INLINE code (Makes code clickable)
  private makeInlineCodeClickable(codeElement: HTMLElement) {
    const codeText = codeElement.textContent || '';

    // Set a title for visual cue (appears on hover)
    this.renderer.setAttribute(codeElement, 'title', 'Click to Copy');
    this.renderer.setStyle(codeElement, 'cursor', 'copy'); // Change cursor

    // Add a CSS class for styling the background/border slightly
    this.renderer.addClass(codeElement, 'inline-code-clickable');

    // Add click listener
    this.renderer.listen(codeElement, 'click', () => {
      navigator.clipboard
        .writeText(codeText)
        .then(() => {
          // OPTIONAL: Simple visual feedback (e.g., temporary background flash)
          this.renderer.setStyle(
            codeElement,
            'background-color',
            'yellowgreen'
          );
          setTimeout(() => {
            this.renderer.removeStyle(codeElement, 'background-color');
          }, 500);
        })
        .catch((err) => {
          console.error('Failed to copy inline code: ', err);
        });
    });
  }
}
