"use strict";

import {
  isBallAndBarCollision,
  isBallCollideBottomBoundary,
  isBallCollideRightBoundary,
  isBallCollideTopBoundary,
} from "./helper/collision.js";

(function () {
  // const SPEED = 100;
  const PX_MOVEMENT = 5; // increase , decrease speed

  /**
   * Ball Details
   */
  const ball = document.querySelector(".dot");
  const ballHeight = ball.clientHeight;

  const bar = document.querySelector(".bar");
  const barHeight = bar.clientHeight;
  const para = document.querySelector(".info-para");

  /**
   * Container Details
   */
  const gameContainer = document.querySelector(".game-container");
  const totalHeight = gameContainer.getBoundingClientRect().height;

  const topBorder = gameContainer.getBoundingClientRect().top;
  const leftBorder = gameContainer.getBoundingClientRect().left;
  const rightBorder = gameContainer.getBoundingClientRect().right;
  const bottomBorder = gameContainer.getBoundingClientRect().bottom;

  ball.style.left = leftBorder + "px";
  ball.style.top = topBorder + "px";

  let currentTop = topBorder;
  let currentLeft = 10;

  function moveBall(args) {
    const direction = args || "down";

    if (isBallCollideTopBoundary({ ball, bar, topBorder })) {
      currentTop += PX_MOVEMENT;
      ball.style.top = `${currentTop}px`;
      requestAnimationFrame(() => moveBall("down"));
      return;
    }

    if (isBallCollideBottomBoundary({ ball, bar, bottomBorder })) {
      currentTop -= PX_MOVEMENT;
      ball.style.top = `${currentTop}px`;
      requestAnimationFrame(() => moveBall("up"));
      return;
    }

    if (isBallCollideRightBoundary({ ball, bar, rightBorder })) {
      currentLeft -= PX_MOVEMENT;
      ball.style.left = `${currentLeft}px`;
      requestAnimationFrame(() => moveBall("up"));
      return;
    }

    if (isBallAndBarCollision({ ball, bar }) || direction === "up") {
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

  requestAnimationFrame(moveBall);

  window.addEventListener("keydown", function (event) {
    const { top, left, right, bottom } = bar.getBoundingClientRect();
    console.log({ top, left, right, bottom });
    const pressKey = event.key;
    if (pressKey === "ArrowRight") {
      // console.log("Arrow right");
      // requestAnimationFrame(() => {
        bar.style.left = bar.getBoundingClientRect().left + PX_MOVEMENT + "px";
      // });
    } else if (pressKey === "ArrowLeft") {
      // console.log(
      //   "Arrow left",
      //   bar.getBoundingClientRect().left,
      //   PX_MOVEMENT,
      //   bar.getBoundingClientRect().left - PX_MOVEMENT + "px",
      // );

      // requestAnimationFrame(() => {
        bar.style.left = bar.getBoundingClientRect().left - PX_MOVEMENT + "px";
      // });
    }
  });
})();
