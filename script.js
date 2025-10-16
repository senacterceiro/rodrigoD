// Smooth scroll and active navigation
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link")
  const sections = document.querySelectorAll(".section")
  const sidebar = document.querySelector(".sidebar")

  // Update active navigation on scroll
  const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -70% 0px",
    threshold: 0,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id")
        console.log(id)
        navLinks.forEach((link) => {
          link.classList.remove("active") 
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active")
          }
        })
      }
    })
  }, observerOptions)

  sections.forEach((section) => {
    if (section.id) {
      observer.observe(section)
    }
  })

  // Mobile menu toggle
  if (window.innerWidth <= 768) {
    document.body.addEventListener("click", (e) => {
      const rect = e.target.getBoundingClientRect()
      // Check if click is on the menu button (top-left area)
      if (rect.top < 100 && rect.left < 100 && e.target === document.body) {
        sidebar.classList.toggle("open")
      }
    })

    // Close sidebar when clicking a link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        sidebar.classList.remove("open")
      })
    })

    // Close sidebar when clicking outside
    document.addEventListener("click", (e) => {
      if (!sidebar.contains(e.target) && sidebar.classList.contains("open")) {
        const rect = e.target.getBoundingClientRect()
        if (rect.left > 260) {
          sidebar.classList.remove("open")
        }
      }
    })
  }

  // Parallax effect on scroll
  let lastScrollY = window.scrollY

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY
    const delta = scrollY - lastScrollY

    // Subtle parallax for section numbers
    document.querySelectorAll(".section-number").forEach((num, index) => {
      const speed = 0.3 + index * 0.05
      num.style.transform = `translateY(${scrollY * speed * 0.1}px)`
    })

    lastScrollY = scrollY
  })

  // Add hover effect to work items
  const workItems = document.querySelectorAll(".work-item")
  workItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.borderColor = "var(--color-primary)"
    })

    item.addEventListener("mouseleave", function () {
      this.style.borderColor = "var(--color-border)"
    })
  })

  // Animate elements on scroll
  const animateOnScroll = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    },
  )

  document.querySelectorAll(".work-item, .partnership").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    animateOnScroll.observe(el)
  })
})
