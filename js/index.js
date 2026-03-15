;(function () {
  const body = document.body

  const burger = document.querySelector('.header__burger')
  const mobileNav = document.querySelector('.header__nav-mobile')
  const overlayMenu = document.querySelector('.header__nav-mobile-overlay')
  const mobileLinks = document.querySelectorAll('[data-mobile-link]')

  function openMenu() {
    if (!burger || !mobileNav) return
    burger.classList.add('is-open')
    mobileNav.classList.add('is-open')
    burger.setAttribute('aria-expanded', 'true')
    mobileNav.setAttribute('aria-hidden', 'false')
    body.dataset.scrollLock = '1'
    body.style.overflow = 'hidden'
  }

  function closeMenu() {
    if (!burger || !mobileNav) return
    burger.classList.remove('is-open')
    mobileNav.classList.remove('is-open')
    burger.setAttribute('aria-expanded', 'false')
    mobileNav.setAttribute('aria-hidden', 'true')
    if (!document.querySelector('.modal.is-open')) {
      body.style.overflow = ''
      delete body.dataset.scrollLock
    }
  }

  if (burger) {
    burger.addEventListener('click', function () {
      const isOpen = burger.classList.contains('is-open')
      isOpen ? closeMenu() : openMenu()
    })
  }

  if (overlayMenu) {
    overlayMenu.addEventListener('click', closeMenu)
  }

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu)
  })

  const modal = document.querySelector('.modal')
  const modalOpenButtons = document.querySelectorAll('[data-open-modal]')
  const modalCloseElements = document.querySelectorAll('[data-modal-close]')
  const requestForm = document.querySelector('#requestForm')

  function openModal() {
    if (!modal) return
    modal.classList.add('is-open')
    modal.setAttribute('aria-hidden', 'false')
    body.style.overflow = 'hidden'
  }

  function closeModal() {
    if (!modal) return
    modal.classList.remove('is-open')
    modal.setAttribute('aria-hidden', 'true')
    if (!body.dataset.scrollLock) {
      body.style.overflow = ''
    }
  }

  modalOpenButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal()
    })
  })

  modalCloseElements.forEach(function (el) {
    el.addEventListener('click', function () {
      closeModal()
    })
  })

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal()
      }
    })
  }

  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMenu()
      closeModal()
    }
  })

  if (requestForm) {
    requestForm.addEventListener('submit', function (event) {
      event.preventDefault()

      alert('Talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.')
      requestForm.reset()
      closeModal()
    })
  }
})()

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('footerYear')
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear()
  }
})
