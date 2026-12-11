console.log("Urban Explorer is ready!");

// The teacher's original eight clickable layout divs.
var leftTopDiv = document.getElementById("leftTop");
var leftBottomDiv = document.getElementById("leftBottom");
var topLeftDiv = document.getElementById("topLeft");
var topCenterDiv = document.getElementById("topCenter");
var topRightDiv = document.getElementById("topRight");
var bottomDiv = document.getElementById("bottom");
var rightTopDiv = document.getElementById("rightTop");
var rightBottomDiv = document.getElementById("rightBottom");

var allDivs = [
  leftTopDiv, leftBottomDiv, topLeftDiv, topCenterDiv,
  topRightDiv, bottomDiv, rightTopDiv, rightBottomDiv
];

var mobileScreen = window.matchMedia("(max-width: 700px)");
var currentRoom = "start";
var stairsPreviousRoom = "foyer";
var panOffset = 0;
var maxPanOffset = 0;
var panLoadNumber = 0;

var rooms = {
  start:       { className: "startRoom", image: "images/Screenshot_2026-11-09_181003.png" },
  foyer:       { className: "foyerRoom", image: "images/Screenshot_2026-11-09_181035.png" },
  darkRoom:    { className: "darkRoom", image: "images/Screenshot_2026-11-09_181055.png" },
  stairsDown:  { className: "stairsDownRoom", image: "images/Screenshot_2026-11-09_181127.png" },
  brickDoor:   { className: "brickDoorRoom", image: "images/Screenshot_2026-11-09_181313.png" },
  path:        { className: "pathRoom", image: "images/Screenshot_2026-11-09_181407.png" },
  trees:       { className: "treesRoom", image: "images/Screenshot_2026-11-09_181511.png" },
  chimney:     { className: "chimneyRoom", image: "images/Screenshot_2026-11-09_181527.png" },
  tileCorridor:{ className: "tileCorridorRoom", image: "images/Screenshot_2026-11-09_181643.png" },
  classroom:   { className: "classroomRoom", image: "images/Screenshot_2026-11-09_181733.png" },
  greenStairs: { className: "greenStairsRoom", image: "images/Screenshot_2026-11-09_182018.png" }
};

function resetDivs() {
  allDivs.forEach(function (div) {
    div.onclick = null;
    div.onkeydown = null;
    div.classList.remove("clickable", "icon-up", "icon-down", "icon-left", "icon-right", "icon-back", "icon-turn", "camera-control", "at-edge");
    div.removeAttribute("role");
    div.removeAttribute("tabindex");
    div.removeAttribute("aria-label");
    div.removeAttribute("aria-disabled");
  });
}

function makeClickable(div, action, label, iconName) {
  div.classList.add("clickable");
  if (iconName) div.classList.add("icon-" + iconName);
  div.setAttribute("role", "button");
  div.setAttribute("tabindex", "0");
  div.setAttribute("aria-label", label);
  div.onclick = action;
  div.onkeydown = function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      action();
    }
  };
}

function makeBackButton(action, label, isTurnAround) {
  makeClickable(bottomDiv, action, label, isTurnAround ? "turn" : "back");
}

function updateTurnControlEdges() {
  if (!mobileScreen.matches) return;
  var leftAtEdge = panOffset >= maxPanOffset - 1;
  var rightAtEdge = panOffset <= -maxPanOffset + 1;
  leftBottomDiv.classList.toggle("at-edge", leftAtEdge || maxPanOffset === 0);
  rightBottomDiv.classList.toggle("at-edge", rightAtEdge || maxPanOffset === 0);
  leftBottomDiv.setAttribute("aria-disabled", String(leftAtEdge || maxPanOffset === 0));
  rightBottomDiv.setAttribute("aria-disabled", String(rightAtEdge || maxPanOffset === 0));
}

function setPanOffset(value) {
  panOffset = Math.max(-maxPanOffset, Math.min(maxPanOffset, value));
  document.body.style.setProperty("--pan-offset", panOffset + "px");
  updateTurnControlEdges();
}

function turnViewLeft() {
  if (!mobileScreen.matches || maxPanOffset <= 0) return;
  var step = Math.max(70, Math.round(document.documentElement.clientWidth * 0.28));
  setPanOffset(panOffset + step);
}

function turnViewRight() {
  if (!mobileScreen.matches || maxPanOffset <= 0) return;
  var step = Math.max(70, Math.round(document.documentElement.clientWidth * 0.28));
  setPanOffset(panOffset - step);
}

function addMobileTurnControls() {
  if (!mobileScreen.matches) return;
  leftBottomDiv.classList.add("camera-control", "icon-left");
  rightBottomDiv.classList.add("camera-control", "icon-right");
  makeClickable(leftBottomDiv, turnViewLeft, "Turn view left");
  makeClickable(rightBottomDiv, turnViewRight, "Turn view right");
  leftBottomDiv.classList.add("camera-control", "icon-left");
  rightBottomDiv.classList.add("camera-control", "icon-right");
  updateTurnControlEdges();
}

function calculatePanBounds(roomName) {
  var requestNumber = ++panLoadNumber;
  panOffset = 0;
  maxPanOffset = 0;
  document.body.style.setProperty("--pan-offset", "0px");
  if (!mobileScreen.matches) return;

  var photo = new Image();
  photo.onload = function () {
    if (requestNumber !== panLoadNumber || roomName !== currentRoom || !mobileScreen.matches) return;
    var viewportWidth = document.documentElement.clientWidth;
    var viewportHeight = document.documentElement.clientHeight;
    var scale = Math.max(viewportWidth / photo.naturalWidth, viewportHeight / photo.naturalHeight);
    var displayedPhotoWidth = photo.naturalWidth * scale;
    maxPanOffset = Math.max(0, (displayedPhotoWidth - viewportWidth) / 2);
    setPanOffset(0);
  };
  photo.onerror = function () {
    console.error("Could not load room image:", rooms[roomName].image);
  };
  photo.src = rooms[roomName].image;
}

// OUTSIDE BUILDING: only the front-door hotspot enters the building.
function showRoom(roomName) {
  if (!rooms[roomName]) {
    console.error("Room not found:", roomName);
    return;
  }

  resetDivs();
  currentRoom = roomName;
  document.body.className = rooms[roomName].className;

  if (roomName === "start") {
    makeClickable(topCenterDiv, goToFoyer, "Enter through the front door", "up");
    makeBackButton(goToPath, "Turn around toward the Overgrown Path", true);
  }

  if (roomName === "foyer") {
    makeClickable(topCenterDiv, goToDarkRoom, "Go through the open doorway", "up");
    if (mobileScreen.matches) {
      makeClickable(topLeftDiv, function () {
        stairsPreviousRoom = "foyer";
        goToStairsDown();
      }, "Go toward the red-railing stairwell", "up");
    } else {
      makeClickable(leftBottomDiv, function () {
        stairsPreviousRoom = "foyer";
        goToStairsDown();
      }, "Go toward the red-railing stairwell", "left");
    }
    makeBackButton(goToStart, "Return outside", false);
  }

  if (roomName === "darkRoom") {
    makeClickable(leftTopDiv, goToFoyer, "Return through the doorway to the foyer", "left");
    makeBackButton(goToBrickDoor, "Turn around to face the Brick Doorway", true);
  }

  if (roomName === "brickDoor") {
    makeBackButton(goToDarkRoom, "Turn back toward the Dark Room", false);
    if (mobileScreen.matches) {
      makeClickable(topRightDiv, function () {
        stairsPreviousRoom = "brickDoor";
        goToStairsDown();
      }, "Continue toward the stairwell", "up");
    } else {
      makeClickable(rightBottomDiv, function () {
        stairsPreviousRoom = "brickDoor";
        goToStairsDown();
      }, "Continue toward the stairwell", "right");
    }
  }

  if (roomName === "stairsDown") {
    makeBackButton(function () {
      if (stairsPreviousRoom === "brickDoor") goToBrickDoor();
      else goToFoyer();
    }, "Return to the room you came from", false);
  }

  if (roomName === "path") {
    makeClickable(topCenterDiv, goToTrees, "Continue along the overgrown path", "up");
    makeBackButton(goToStart, "Return to the starting area", false);
  }

  if (roomName === "trees") {
    makeClickable(topCenterDiv, goToChimney, "Go toward the chimney", "up");
    makeClickable(topRightDiv, goToTileCorridor, "Enter the tiled corridor", "right");
    makeBackButton(goToPath, "Return to the path", false);
  }

  if (roomName === "chimney") {
    makeBackButton(goToTrees, "Return to the trees and courtyard", false);
  }

  if (roomName === "tileCorridor") {
    makeClickable(topCenterDiv, goToClassroom, "Go through the doorway to the classroom", "up");
    makeBackButton(goToTrees, "Return to the trees and courtyard", false);
  }

  if (roomName === "classroom") {
    makeBackButton(goToGreenStairs, "Return to the Green Stairwell", false);
  }

  if (roomName === "greenStairs") {
    makeClickable(topCenterDiv, goToTileCorridor, "Continue to the Tiled Corridor", "up");
    makeBackButton(goToClassroom, "Return to the Yellow Classroom", false);
  }

  addMobileTurnControls();
  calculatePanBounds(roomName);
}

function startExperience() { showRoom("start"); }
function goToStart() { showRoom("start"); }
function goToFoyer() { showRoom("foyer"); }
function goToDarkRoom() { showRoom("darkRoom"); }
function goToStairsDown() { showRoom("stairsDown"); }
function goToBrickDoor() { showRoom("brickDoor"); }
function goToPath() { showRoom("path"); }
function goToTrees() { showRoom("trees"); }
function goToChimney() { showRoom("chimney"); }
function goToTileCorridor() { showRoom("tileCorridor"); }
function goToClassroom() { showRoom("classroom"); }
function goToGreenStairs() { showRoom("greenStairs"); }

mobileScreen.addEventListener("change", function () { showRoom(currentRoom); });
window.addEventListener("resize", function () { calculatePanBounds(currentRoom); });
