# Course Scheduler

Build a course plan, connect prerequisites and see one valid order for taking the courses. The map and schedule update after each edit.

## Run locally

Open `index.html` in a modern browser. Keep `styles.css` and `script.js` beside it. The app uses HTML, CSS, JavaScript and SVG and runs offline without a build step.

## Plan courses

1. Explore the eight-course example or choose **Clear all** for a blank plan. **Load example** also includes the original nine-course example under **Extended CS**.
2. Choose **Add course** and enter an ID and a name. On a narrow screen, open the editor using the panel icon in the top left.
3. In **Prerequisites**, choose **Add prerequisite**. Select the course to complete first and the course it unlocks. For example, CS101 → CS201 means CS101 must come first.
4. Open **View schedule** for the full order or **Algorithm steps** to inspect the queue and indegrees.

Select a course on the map or in the list to rename it. Changing a course ID keeps its connections. Removing a course removes its connections too. Use **Undo** to reverse a removal or reset before making another change.

Drag the map background to pan. Use the zoom buttons or fit the map to the available space. With the map focused, use the arrow keys to pan, + and − to zoom, and 0 to fit.

Edits stay in the current page. Reloading restores the example.

## How the scheduler works

Each course is a vertex. An edge points from a prerequisite to the course that needs it. Kahn’s algorithm starts with courses whose indegree is zero. It takes the next course from the queue, decreases the indegree of each dependent course, and queues newly available courses.

If the queue empties before all courses are processed, the app shows a loop and the courses blocked by it. A blocked course can depend on a loop without belonging to it. Remove a prerequisite in the displayed loop to resolve it. The schedule shows any courses that can already be completed.

With V courses and E prerequisites, graph construction and the queue traversal use O(V + E) time and space. Alphabetically sorting the S initial starting courses adds O(S log S) time. The optional walkthrough records queue snapshots and may use O(V² + E) space.

The order respects prerequisites. It does not assign terms, times or credit limits.
