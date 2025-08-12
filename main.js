/*
AvO Colour Palette Generator 2025

A quick experiment to test out colour palettes for the AvO project.
 */

/*
Palette Config
--------------------------------------------------------------------------------
 */

// Hard-coded colour sets: grayscale colours and high-saturation colours.
const INITIAL_HSL_COLOURS = [
  undefined,
  [0, 0, 0],
  [0, 0, 100],
  [0, 0, 95],
  [0, 0, 90],
  [0, 0, 75],
  [0, 0, 50],
  [0, 0, 25],

  [0, 100, 50],
  [30, 100, 50],
  [60, 100, 50],
  [120, 100, 50],
  [180, 100, 50],
  [210, 100, 50],
  [240, 100, 50],
  [300, 100, 50]
]

// Combination of hues, saturations, and lightness from which to generate
// 12 hue-groups worth of colours.
const HUES_TO_GENERATE = [0, 30, 45, 60, 120, 150, 180, 210, 240, 270, 300, 330]
const SATURATION_AND_LIGHTNESS_COMBOS = [
  [80, 30],
  [80, 40],
  [80, 60],
  [80, 80]
]

/*
Palette App
--------------------------------------------------------------------------------
 */

class App {
  constructor () {
    // Colour palette, in HSL format.
    this.hslColours = [ ...INITIAL_HSL_COLOURS ]

    this.pickColour = this.pickColour.bind(this)
    this.unpickColour = this.unpickColour.bind(this)
    this.toggleDesaturate = this.toggleDesaturate.bind(this)

    this.generateColours()
    this.renderPalette()
    this.setupAdditionalControls()
  }

  /*
  Create palette of colours based on pre-defined selection of hues, and
  selection of saturation + lightness values. 

  Adds to the initial set of colours; modifies this.hslColours.
   */
  generateColours () {
    // Given an array of 12 hues, and an array of 4 saturation + lighness
    // combinations, generate 48 distinct colours.
    HUES_TO_GENERATE.forEach(h => {
      SATURATION_AND_LIGHTNESS_COMBOS.forEach(([s, l]) => {
        this.hslColours.push([h, s, l])
      })
    })
  }

  /*
  Render the colours in the palette (this.hslColours) onto the webpage.
   */
  renderPalette () {
    // Reset the palette HTML element.
    const elePalette = document.querySelector('#palette')
    while (elePalette.firstChild) {
      elePalette.removeChild(elePalette.firstChild)
    }

    // For each colour in the generated palette (this.hslColours), add it to the
    // palette HTML element.
    this.hslColours.forEach((colour, index) => {
      const eleColour = document.createElement('div')
      eleColour.className = 'colour'
      eleColour.innerHTML = '&nbsp;'
      
      if (colour) {
        eleColour.style.background = `hsl(${colour[0]}, ${colour[1]}%, ${colour[2]}%)`
        eleColour.dataset.colour = `${colour[0]},${colour[1]},${colour[2]}`  // data-colour is used as an identity for the element.
      } else {
        // no-colour (i.e. transparent) is a special case
        eleColour.innerHTML = '❌'
        eleColour.dataset.colour = ''
      }

      // Feature: clicking on a colour in the palette will add it to the
      // selection box.
      eleColour.addEventListener('click', this.pickColour)

      elePalette.appendChild(eleColour)
    })
  }

  /*
  Clicking on a colour in the palette will add it to the selection box.
   */
  pickColour (e) {
    const colourString = e.currentTarget.dataset.colour  // data-colour is used as an identity for the element.
    const colour = (colourString.length > 0) ? colourString.split(',').map(i => parseInt(i)) : undefined
    if (!colour) return

    const existingColour = document.querySelector(`#selection [data-colour="${colourString}"]`)
    if (existingColour) return

    const eleColour = document.createElement('div')
    eleColour.className = 'colour'
    eleColour.innerHTML = '&nbsp;'
    eleColour.style.background = `hsl(${colour[0]}, ${colour[1]}%, ${colour[2]}%)`
    eleColour.dataset.colour = `${colour[0]},${colour[1]},${colour[2]}`
    eleColour.addEventListener('click', this.unpickColour)

    const eleSelection = document.querySelector('#selection')
    eleSelection.appendChild(eleColour)
  }

  /*
  Clicking on a colour in the selection box will remove it.
   */
  unpickColour (e) {
    const colourString = e.currentTarget.dataset.colour  // data-colour is used as an identity for the element.
    const colour = (colourString.length > 0) ? colourString.split(',').map(i => parseInt(i)) : undefined
    if (!colour) return

    const eleColour = document.querySelector(`#selection [data-colour="${colourString}"]`)
    const eleSelection = document.querySelector('#selection')
    eleSelection.removeEventListener('click', this.unpickColour)
    eleSelection.removeChild(eleColour)
  }

  /*
  Setup additional controls!
   */
  setupAdditionalControls () {
    const controlDesaturate = document.querySelector('#control-desaturate')
    controlDesaturate.addEventListener('change', this.toggleDesaturate)
  }

  toggleDesaturate (e) {
    const controlInput = e.currentTarget
    if (controlInput.checked) {
      document.querySelector('#palette').style.filter = 'saturate(0)'
      document.querySelector('#selection').style.filter = 'saturate(0)'
    } else {
      document.querySelector('#palette').style.filter = ''
      document.querySelector('#selection').style.filter = ''
    }
  }
}

/*
App Initialisation
--------------------------------------------------------------------------------
 */

window.onload = function init () {
  new App()
}
