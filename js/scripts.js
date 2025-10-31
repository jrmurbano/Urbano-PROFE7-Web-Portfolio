;(() => {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
        // Close mobile menu if open
        const navbarCollapse = document.querySelector(".navbar-collapse")
        if (navbarCollapse.classList.contains("show")) {
          document.querySelector(".navbar-toggler").click()
        }
      }
    })
  })

  // Active nav link on scroll
  const sections = Array.from(document.querySelectorAll("section[id]"))
  const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"))

  function highlightActiveNav() {
    const scrollPos = window.scrollY + 150

    let current = null
    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        current = section
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute("href")
      if (current && href === "#" + current.id) {
        link.classList.add("active")
      } else {
        link.classList.remove("active")
      }
    })
  }

  window.addEventListener("scroll", highlightActiveNav)
  highlightActiveNav()

  // Contact form handling
  const contactForm = document.getElementById("contactForm")
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const name = document.getElementById("name").value.trim()
      const email = document.getElementById("email").value.trim()
      const subject = document.getElementById("subject").value.trim()
      const message = document.getElementById("message").value.trim()

      // Simple validation
      if (!name || !email || !subject || !message) {
        alert("Please fill in all required fields.")
        return
      }

      // Simple email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.")
        return
      }

      // Success message
      alert(`Thanks ${name}! Your message has been received. I'll get back to you soon.`)
      contactForm.reset()

      // In a real application, you would send this data to a server
      // Example: fetch('/api/contact', { method: 'POST', body: JSON.stringify({name, email, subject, message}) })
    })
  }

  // Project filtering
  const filterBtns = document.querySelectorAll(".filter-btn")
  const projectGroups = document.querySelectorAll(".project-group")

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter")

      // Update active button
      filterBtns.forEach((b) => b.classList.remove("active"))
      this.classList.add("active")

      // Show/hide project groups
      projectGroups.forEach((group) => {
        const category = group.getAttribute("data-category")
        if (filter === "all" || category === filter) {
          group.style.display = "block"
          group.style.opacity = "0"
          setTimeout(() => {
            group.style.transition = "opacity 0.3s ease"
            group.style.opacity = "1"
          }, 10)
        } else {
          group.style.display = "none"
        }
      })
    })
  })

  // Keyboard accessibility for focus tracking
  ;(function keyboardFocusTracker() {
    function handleFirstTab(e) {
      if (e.key === "Tab") {
        document.documentElement.classList.add("user-is-tabbing")
        window.removeEventListener("keydown", handleFirstTab)
        window.addEventListener("mousedown", handleMouseDownOnce)
      }
    }

    function handleMouseDownOnce() {
      document.documentElement.classList.remove("user-is-tabbing")
      window.removeEventListener("mousedown", handleMouseDownOnce)
      window.addEventListener("keydown", handleFirstTab)
    }

    window.addEventListener("keydown", handleFirstTab)
  })()

  // Load more buttons
  const loadMoreBtns = document.querySelectorAll(".load-more-btn")
  loadMoreBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault()
      alert("More items would load here. Connect a backend or API to fetch additional content.")
    })
  })

  // Add subtle animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  // Observe project cards and other elements
  document.querySelectorAll(".project-card, .project-card-featured, .cert-badge").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })
})()
