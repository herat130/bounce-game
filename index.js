"use strict";
(function () {
  // const SPEED = 100;
  const PX_MOVEMENT = 5; // increase , decrease speed

  const ball = document.querySelector(".dot");
  const bar = document.querySelector(".bar");

  const ballHeight = ball.clientHeight;
  const barHeight = bar.clientHeight;

  const totalHeight = window.innerHeight - ballHeight - barHeight;

  ball.style.top = "10px";
  ball.style.left = "100px";

  let currentTop = 0;
  let currentLeft = 10;

  function moveBall(args) {
    const direction = args || "down";

    if (isBallCollideTopBoundary()) {
      currentTop += PX_MOVEMENT;
      ball.style.top = `${currentTop}px`;
      requestAnimationFrame(() => moveBall("down"));
      return;
    }
    if (isBallCollideBottomBoundary()) {
      currentTop -= PX_MOVEMENT;
      ball.style.top = `${currentTop}px`;
      requestAnimationFrame(() => moveBall("up"));
      return;
    }
    if (isBallCollideRightBoundary()) {
      currentLeft -= PX_MOVEMENT;
      ball.style.left = `${currentLeft}px`;
      requestAnimationFrame(() => moveBall("up"));
      return;
    }

    if (isBallAndBarCollision() || direction === "up") {
      currentTop -= PX_MOVEMENT;
      ball.style.top = `${currentTop}px`;
      requestAnimationFrame(() => moveBall("up"));
    } else if (currentTop < totalHeight) {
      currentTop += PX_MOVEMENT;
      ball.style.top = `${currentTop}px`;
      if (currentLeft < window.innerWidth) {
        currentLeft += PX_MOVEMENT;
        ball.style.left = `${currentLeft}px`;
      } else if (currentLeft >= window.innerWidth) {
        currentLeft -= PX_MOVEMENT;
        ball.style.left = `${currentLeft}px`;
      }
      requestAnimationFrame(() => moveBall("down"));
    }
  }

  function isBallAndBarCollision() {
    const BallBottom = ball.getBoundingClientRect().bottom;
    const BarTop = bar.getBoundingClientRect().top;

    if (BallBottom >= BarTop) {
      return true;
    }
    return false;
  }

  function isBallCollideTopBoundary() {
    const BallTop = ball.getBoundingClientRect().top;
    if (BallTop <= 0) {
      return true;
    }
    return false;
  }

  function isBallCollideRightBoundary() {
    const BallRight = ball.getBoundingClientRect().right;
    if (BallRight >= window.innerWidth) {
      return true;
    }
    return false;
  }

  function isBallCollideBottomBoundary() {
    const BallBottom = ball.getBoundingClientRect().bottom;
    if (BallBottom >= window.innerHeight) {
      return true;
    }
    return false;
  }
  function isBallCollideLeftBoundary() {}

  requestAnimationFrame(moveBall);

  window.addEventListener("keydown", function (event) {
    const pressKey = event.key;
    if (pressKey === "ArrowRight") {
      requestAnimationFrame(() => {
        bar.style.left = bar.getBoundingClientRect().left + PX_MOVEMENT + "px";
      });
    } else if (pressKey === "ArrowLeft") {
      requestAnimationFrame(() => {
        bar.style.left = bar.getBoundingClientRect().left - PX_MOVEMENT + "px";
      });
    }
  });
})();
