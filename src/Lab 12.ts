enum Direction {
  Up,
  Down,
  Left,
  Right
}
enum Status {
  PENDING = "PENDING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED"
}
function printStatusOrDirection(
  value: Direction | Status
): void {
  console.log("Value:", value);
}
let move: Direction = Direction.Up;
let result: Status = Status.SUCCESS;

printStatusOrDirection(move);
printStatusOrDirection(result);
