
type Point = {
  x: number;
  y: number;
};

function printPoint(point: Point): void {
  console.log(`x: ${point.x}, y: ${point.y}`);
}
const myPoint: Point = { x: 10, y: 20 };

printPoint(myPoint);