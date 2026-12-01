# etch-a-sketch

> This is a browser version of something between a sketchpad and an Etch-A-Sketch, part of the Odin curriculum [Fundations Path](https://www.theodinproject.com/lessons/foundations-etch-a-sketch).

### screenshot
![screenshot](./etch-a-sketch-screen.png)


## JavaScript skills demonstrated
- using the browser Developer Tools
- writing functions and returning values
- creating, removing DOM elements
- adding and using Event listeners
- writing clean explanatory code
- writing clear and concise comments

## GIT skills demonstrated
- staging and commiting to GIT
- writing clear and concise commits


> ### Problems encoutered and solved: 
 Getting the squares of the grid to grow and align themselves using the flexbox model

`.sketch-pad {
    display: flex;
    flex-flow: row wrap;
}`

`.row {
    width: 100%;
    display: flex;
}`

`.square {
    flex-grow: 1;
}`

I drew the grid using a nested loop to draw rows of squares using a variable for the number of squares per side. That was the easy part. The hard part was managing to understand that I needed to use the simple principle of having each row occupy the whole width of the parent.
