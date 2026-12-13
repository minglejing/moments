document.addEventListener("DOMContentLoaded", () => {
  const synth = new Tone.Synth(Tone.FMSynth).toDestination();

  // Create a 30-step sequencer with three octaves of C major pentatonic notes
  const sequencerSteps = 30;
  const notes = ["A5", "G5", "E5", "D5", "C5", "A4", "G4", "E4", "D4", "C4", "A3", "G3", "E3", "D3", "C3"];

  // Get the grid container
  const sequencerGrid = document.getElementById("sequencerGrid");

  // Create grid cells
  notes.forEach((note, rowIndex) => {
    const rowElement = document.createElement("div");
    rowElement.className = "sequencer-row";

    for (let step = 0; step < sequencerSteps; step++) {
      const cell = document.createElement("div");
      cell.className = "sequencer-cell";
      cell.dataset.note = note;
      cell.dataset.step = step;

      cell.addEventListener("click", () => {
        cell.classList.toggle("active");
        synth.triggerAttackRelease(note, "3n");
      });

      rowElement.appendChild(cell);
    }
    sequencerGrid.appendChild(rowElement);
  });

  // Set up control buttons
  const toggleButton = document.querySelector(".controls #playButton");
  toggleButton.addEventListener("click", async () => {
    if (Tone.Transport.state === "started") {
      Tone.Transport.stop();
      toggleButton.textContent = "Play";
    } else {
      await Tone.start();
      Tone.Transport.start();
      toggleButton.textContent = "Stop";
    }
  });

  // Create the playback loop
  let currentStep = 0;
  const sequencerLoop = new Tone.Loop((time) => {
    console.log(time);

    // Remove previous column highlighting
    document.querySelectorAll(".current-step").forEach((cell) => {
      cell.classList.remove("current-step");
    });

    // Add highlighting to current column
    document
      .querySelectorAll(`.sequencer-cell[data-step="${currentStep}"]`)
      .forEach((cell) => {
        cell.classList.add("current-step");
      });

    // Play active notes
    document
      .querySelectorAll(`.sequencer-cell[data-step="${currentStep}"].active`)
      .forEach((cell) => {
        synth.triggerAttackRelease(cell.dataset.note, "3n", time);
      });

    currentStep = (currentStep + 1) % sequencerSteps;
  }, "16n").start(0);
});