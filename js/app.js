const menu = () => {
  const humburgerClick = () => {
    boxMenu.classList.add("active");
  };
  const closeHandler = () => {
    boxMenu.classList.remove("active");
  };
  const boxMenu = document.querySelector(".menu-mobile");
  const closeMenu = boxMenu.querySelector(".close-box");
  const humburger = document.querySelector(".humburger");
  humburger.addEventListener("click", humburgerClick);
  closeMenu.addEventListener("click", closeHandler);
};
// //////////////////////////////////////////////////////////////

const accordion = () => {
  const aco = document.querySelectorAll(".aco");
  const svg = document.querySelectorAll(".fa-chevron-down");

  aco.forEach((aco) => {
    const acoHndler = () => {
      const isOpen = aco.style.maxHeight === "100px";
      if (isOpen) {
        aco.style.maxHeight = aco.scrollHeight + "px";
      } else {
        aco.style.maxHeight = "100px";
      }
      svg.forEach((svg) => {
        if (svg.dataset.svg === aco.dataset.aco) {
          svg.classList.add("activedrop");
          if (aco.style.maxHeight === "100px") {
            svg.classList.remove("activedrop");
          }
        } else if (svg.dataset.svg !== aco.dataset.aco) {
          svg.classList.remove("activedrop");
        }
      });
    };
    aco.addEventListener("click", acoHndler);
  });
};

menu();
accordion();
