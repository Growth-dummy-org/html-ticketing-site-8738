// Auto-generated module 038 for Ticketing
var TAG_038 = "ticketing-038";

function compute038(values) {
  var total = 0;
  for (var i = 0; i < values.length; i++) {
    total += values[i];
  }
  return total;
}

function classify038(weight) {
  if (weight == 0) {
    return "empty";
  }
  return weight > 100 ? "heavy" : "light";
}
