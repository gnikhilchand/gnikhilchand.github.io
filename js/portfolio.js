const CASE_STUDIES = {
  "multi-agent-bi": {
    category: "GenAI & Multi-Agent Systems · 2026",
    title: "Autonomous Multi-Agent Business Intelligence Platform",
    image: "images/project-agents.jpg",
    challenge:
      "Single-prompt LLM workflows break down on open-ended business intelligence tasks that require market research, strategy synthesis, verification, and structured execution.",
    architecture:
      "Built a seven-agent organization (Orchestrator, Research, Strategy, Critic, Planner, Memory, QA) with dynamic LLM routing, ChromaDB vector memory, WebSocket streaming, prompt-injection guardrails, and Dockerized FastAPI services.",
    tags: ["Multi-Agent", "FastAPI", "ChromaDB", "WebSockets", "LLM Router", "Docker"],
    repo: "https://github.com/gnikhilchand/Autonomous-Multi-Agent-Business-Intelligence-Execution-Platform"
  },
  safetylens: {
    category: "Computer Vision & MLOps · 2025",
    title: "SafetyLens — Active Learning Object Detection Pipeline",
    image: "images/project-vision.jpg",
    challenge:
      "Static object detectors degrade on edge-case lighting, occlusions, and novel factory conditions without a continuous feedback loop to surface uncertain frames.",
    architecture:
      "Wrapped a YOLOv8 FastAPI inference microservice with an active-learning trigger that flags predictions below 40% confidence and isolates raw frames into S3 storage for prioritized annotation and retraining, paired with a Streamlit inspection UI.",
    tags: ["YOLOv8", "FastAPI", "Docker", "Streamlit", "Active Learning", "S3 Loop"],
    repo: "https://github.com/gnikhilchand/SafetyLens-An-Active-Learning-Object-Detection-System."
  },
  multimodal: {
    category: "Multimodal VLM & NLP · 2025",
    title: "Multimodal Misinformation Detector Agent",
    image: "images/project-multimodal.jpg",
    challenge:
      "Misleading posts often combine real photographs with fabricated claims or manipulated framing, making text-only or image-only classifiers unreliable.",
    architecture:
      "Combined CLIP (ViT-Base) visual-text alignment, DeBERTa textual entailment, evidence retrieval, and Llama 3.1 reasoning into an interpretable credibility agent deployed as an interactive Gradio Space.",
    tags: ["PyTorch", "CLIP ViT-Base", "DeBERTa", "Llama 3.1", "Gradio"],
    repo: "https://github.com/gnikhilchand/Multimodal-Misinformation-Detector-Agent",
    demo: "https://huggingface.co/spaces/gnikhilchand/multimodal_misinformation_detector",
    demoLabel: "Open Live HF Space"
  },
  cricket: {
    category: "Computer Vision & Tracking · 2025",
    title: "Multi-Video Cricket Detection, Tracking & Homography",
    image: "images/project-cricket.jpg",
    challenge:
      "Broadcast cricket footage mixes camera angles and frequent player occlusions, making spatial tactics and movement trails hard to quantify in raw pixel space.",
    architecture:
      "Paired RT-DETR player detection (filtering non-human objects) with ByteTrack persistent ID tracking and a homography transformation module projecting coordinates onto a calibrated 2D pitch map.",
    tags: ["RT-DETR", "ByteTrack", "OpenCV", "Homography", "2D Pitch Projection"],
    repo: "https://github.com/gnikhilchand/Cricket-Player-Detection-Tracking-Pipeline"
  },
  "gnn-llm": {
    category: "Scientific ML & GenAI · 2025",
    title: "Hybrid GNN-LLM for CO₂ Capture Material Discovery",
    image: "images/project-gnn.jpg",
    challenge:
      "Graph neural networks predict molecular adsorption accurately but output opaque numbers that domain chemists still need to interpret against structural motifs.",
    architecture:
      "Converted SMILES strings via RDKit into molecular graphs for a PyTorch Geometric GCN predicting CO₂ adsorption capacity, then fed predictions into Mistral-7B / TinyLlama to synthesize actionable chemical insights.",
    tags: ["PyTorch Geometric", "RDKit", "Mistral-7B", "TinyLlama", "Graph ML"],
    repo: "https://github.com/gnikhilchand/Co2_adsorption-"
  },
  pinns: {
    category: "Physics-Informed ML · 2024",
    title: "Physics-Informed Neural Networks (2D Navier-Stokes)",
    image: "images/project-pinn.jpg",
    challenge:
      "Conventional Computational Fluid Dynamics (FVM/FEM) relies on expensive mesh generation and struggles when integrating sparse boundary measurements.",
    architecture:
      "Trained a mesh-free deep neural network in TensorFlow/Keras mapping spatial coordinates (x, y) to stream function and pressure while directly minimizing Navier-Stokes PDE residuals and lid-driven cavity boundary conditions.",
    tags: ["TensorFlow", "Keras", "Navier-Stokes", "Mesh-Free CFD", "PDE Loss"],
    repo: "https://github.com/gnikhilchand/PINNS"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Work track filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      workCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const show = selected === "all" || categories.includes(selected);
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // Journey company tabs
  const journeyTabs = document.querySelectorAll(".journey-tab");
  const rolePanels = document.querySelectorAll(".journey-role-panel");

  journeyTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.role;
      journeyTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      rolePanels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === `role-${target}`);
      });
    });
  });

  // Case study modal
  const modal = document.getElementById("case-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalChallenge = document.getElementById("modal-challenge");
  const modalArchitecture = document.getElementById("modal-architecture");
  const modalTags = document.getElementById("modal-tags");
  const modalLinks = document.getElementById("modal-links");

  function openCaseStudy(id) {
    const study = CASE_STUDIES[id];
    if (!study || !modal) return;

    modalImg.src = study.image;
    modalImg.alt = study.title;
    modalCategory.textContent = study.category;
    modalTitle.textContent = study.title;
    modalChallenge.textContent = study.challenge;
    modalArchitecture.textContent = study.architecture;

    modalTags.innerHTML = study.tags
      .map((tag) => `<span class="tag">${tag}</span>`)
      .join("");

    let linksHtml = `<a href="${study.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">View Repository ↗</a>`;
    if (study.demo) {
      linksHtml += `<a href="${study.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${study.demoLabel || "Live Demo"} ↗</a>`;
    }
    modalLinks.innerHTML = linksHtml;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeCaseStudy() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-study]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openCaseStudy(trigger.dataset.study);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeCaseStudy);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCaseStudy();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeCaseStudy();
    }
  });

  // Scroll spy
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links .nav-link");

  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${id}`
              );
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Copy email toast
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("copy-toast");

  if (copyBtn && toast) {
    let timer;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "gnikhilchand123@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        toast.textContent = `Copied ${email}`;
      } catch {
        toast.textContent = `Email: ${email}`;
      }
      toast.classList.add("visible");
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove("visible"), 2600);
    });
  }
});
