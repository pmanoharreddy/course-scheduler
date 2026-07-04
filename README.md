# Course Scheduler

An interactive web application that generates a valid course completion order based on prerequisite relationships.

## Features

- Add and remove courses dynamically
- Add prerequisite relationships between courses
- Generate a valid course completion order
- Detect cyclic dependencies
- Prevent duplicate courses and self-dependencies
- Visualize course prerequisite relationships
- Display the execution steps of Kahn's Algorithm

## Technologies Used

- HTML
- CSS
- JavaScript
- Directed Graphs
- Kahn's Algorithm
- Topological Sorting

## How to Run

1. Download or clone this repository.
2. Open `index.html` in a web browser.
3. Add courses.
4. Add prerequisite relationships.
5. Click the button to generate the course order.

## How It Works

Courses are represented as vertices in a directed graph.

A prerequisite relationship:

CS101 -> CS201

means CS101 must be completed before CS201.

The application uses Kahn's Algorithm for topological sorting.

First, the indegree of every course is calculated.

Courses with indegree 0 are added to a queue.

Courses are repeatedly removed from the queue and added to the final schedule.

The indegrees of dependent courses are reduced.

When a dependent course reaches indegree 0, it is added to the queue.

If the number of processed courses is smaller than the total number of courses, the graph contains a cycle and no complete valid schedule exists.

## Complexity

Time Complexity: O(V + E)

Space Complexity: O(V + E)

where:

V = number of courses

E = number of prerequisite relationships

## Future Improvements

- Store courses using browser local storage
- Allow importing and exporting course data
- Improve graph visualization for large course graphs