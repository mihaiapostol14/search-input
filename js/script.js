/**
 * Standalone Search Input Controller
 *
 * Features:
 * - Automatic sentence-case formatting.
 * - Real-time input tracking.
 * - Cursor position preservation.
 * - Ctrl + K / Cmd + K keyboard shortcut.
 * - Protection against interfering with other editable fields.
 * - Duplicate initialization prevention.
 * - Clean event listener management.
 */

;(() => {
  'use strict'

  const INIT_KEY = '__standaloneSearchController'

  // Prevent duplicate initialization.
  if (window[INIT_KEY]) return

  const initializeSearch = () => {
    const searchInput = document.querySelector('.search-input')

    // Exit if the search input doesn't exist.
    if (!searchInput) return

    /* =========================================
       INPUT FORMATTING
    ========================================= */

    /**
     * Capitalizes the first letter and lowercases
     * the remaining characters.
     */
    const handleInputFormatting = event => {
      const input = event.target
      const value = input.value

      if (!value.length) return

      // Preserve cursor position.
      const selectionStart = input.selectionStart
      const selectionEnd = input.selectionEnd

      // Apply sentence-case formatting.
      input.value = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()

      // Restore cursor position.
      if (selectionStart !== null && selectionEnd !== null) {
        input.setSelectionRange(selectionStart, selectionEnd)
      }
    }

    /* =========================================
       EDITABLE ELEMENT DETECTION
    ========================================= */

    const isTypingTarget = target => {
      if (!(target instanceof Element)) {
        return false
      }

      return Boolean(target.closest(['input', 'textarea', '[contenteditable]'].join(',')))
    }

    /* =========================================
       GLOBAL SEARCH SHORTCUT
       Ctrl + K / Cmd + K
    ========================================= */

    const handleGlobalKeydown = event => {
      const isShortcut =
        (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k'

      if (!isShortcut) return

      // Don't interrupt another editable element.
      if (isTypingTarget(event.target) && event.target !== searchInput) {
        return
      }

      // Prevent browser default shortcut.
      event.preventDefault()

      // Focus and select search input.
      searchInput.focus()
      searchInput.select()
    }

    /* =========================================
       EVENT LISTENERS
    ========================================= */

    searchInput.addEventListener('input', handleInputFormatting)

    document.addEventListener('keydown', handleGlobalKeydown)

    /* =========================================
       CLEANUP
    ========================================= */

    window[INIT_KEY] = {
      destroy() {
        searchInput.removeEventListener('input', handleInputFormatting)

        document.removeEventListener('keydown', handleGlobalKeydown)

        delete window[INIT_KEY]
      },
    }
  }

  // Initialize when DOM is ready.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSearch, { once: true })
  } else {
    initializeSearch()
  }
})()
