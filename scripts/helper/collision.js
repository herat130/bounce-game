function isBallAndBarCollision({ ball, bar }) {
  const BallBottom = ball.getBoundingClientRect().bottom;
  const BarTop = bar.getBoundingClientRect().top;

  if (BallBottom >= BarTop) {
    return true;
  }
  return false;
}

function isBallCollideTopBoundary({ ball, bar, topBorder }) {
  const BallTop = ball.getBoundingClientRect().top;
  if (BallTop <= topBorder) {
    return true;
  }
  return false;
}

function isBallCollideRightBoundary({ ball, bar, rightBorder }) {
  const BallRight = ball.getBoundingClientRect().right;
  if (BallRight >= rightBorder) {
    return true;
  }
  return false;
}

function isBallCollideBottomBoundary({ ball, bar, bottomBorder }) {
  const BallBottom = ball.getBoundingClientRect().bottom;
  if (BallBottom >= bottomBorder) {
    return true;
  }
  return false;
}

function isBallCollideLeftBoundary({ ball, bar }) {}

export {
  isBallAndBarCollision,
  isBallCollideTopBoundary,
  isBallCollideLeftBoundary,
  isBallCollideRightBoundary,
  isBallCollideBottomBoundary,
};
