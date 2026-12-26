export const technologies = [
  { name: "Java", group: "Programming", level: "Practising", topics: ["OOP concepts", "Collections", "Arrays & Strings", "DSA patterns"], code: `import java.util.*;

public class Main {
  public static void main(String[] args) {
    int[] numbers = {2, 7, 11, 15};
    int target = 9;
    Map<Integer, Integer> seen = new HashMap<>();

    for (int i = 0; i < numbers.length; i++) {
      int need = target - numbers[i];
      if (seen.containsKey(need)) {
        System.out.println(seen.get(need) + ", " + i);
        return;
      }
      seen.put(numbers[i], i);
    }
  }
}`, output: "0, 1", explanation: "HashMap stores numbers already visited. For each number, check whether its complement exists. This is the common Two Sum pattern." },
  { name: "Python", group: "Programming", level: "Learning", topics: ["Lists & dictionaries", "Functions", "OOP", "Problem solving"], code: `numbers = [2, 7, 11, 15]
target = 9
seen = {}

for index, number in enumerate(numbers):
    need = target - number
    if need in seen:
        print(seen[need], index)
        break
    seen[number] = index`, output: "0 1", explanation: "A dictionary gives fast lookups. The loop checks the complement before storing the current number." },
  { name: "C++", group: "Programming", level: "Practising", topics: ["STL", "Vectors", "Maps & sets", "DSA"], code: `#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
  vector<int> nums{2, 7, 11, 15};
  unordered_map<int, int> seen;
  int target = 9;

  for (int i = 0; i < nums.size(); i++) {
    int need = target - nums[i];
    if (seen.count(need)) {
      cout << seen[need] << " " << i;
      break;
    }
    seen[nums[i]] = i;
  }
}`, output: "0 1", explanation: "unordered_map stores value-to-index pairs and supports average constant-time lookup." },
  { name: "HTML", group: "Frontend", level: "Practising", topics: ["Semantic HTML", "Forms", "Accessibility", "Page structure"], code: `<main>
  <section aria-labelledby="intro-title">
    <h1 id="intro-title">Hello, I'm Richa</h1>
    <p>I build useful digital experiences.</p>
    <a href="#projects">Explore projects</a>
  </section>
</main>`, output: "A semantic page section with a heading, paragraph and link.", explanation: "Semantic elements describe the meaning of content and help accessibility, SEO and maintainability." },
  { name: "CSS", group: "Frontend", level: "Practising", topics: ["Flexbox", "Grid", "Responsive design", "Animations"], code: `.profile-card {
  display: grid;
  gap: 1rem;
  padding: 1.5rem;
  border: 1px solid #263653;
  border-radius: 1.25rem;
  background: #101a2e;
}

@media (max-width: 640px) {
  .profile-card {
    padding: 1rem;
  }
}`, output: "A responsive card layout with a mobile breakpoint.", explanation: "CSS Grid creates the layout. The media query reduces spacing on smaller screens." },
  { name: "JavaScript", group: "Frontend", level: "Practising", topics: ["ES6+", "Promises", "DOM", "Async/await"], code: `const skills = ["React", "Node.js", "TypeScript"];

const featuredSkills = skills
  .filter((skill) => skill !== "TypeScript")
  .map((skill) => skill.toUpperCase());

console.log(featuredSkills);`, output: '["REACT", "NODE.JS"]', explanation: "filter() selects matching items and map() transforms each selected item into a new value." },
  { name: "React", group: "Frontend", level: "Practising", topics: ["Components", "Props & state", "Hooks", "API integration"], code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}

export default Counter;`, output: "A button that increases its count when clicked.", explanation: "useState stores component state. Calling its setter requests a re-render with the updated value." },
  { name: "TypeScript", group: "Frontend", level: "Learning", topics: ["Types", "Interfaces", "Generics", "Typed React"], code: `type Project = {
  name: string;
  technologies: string[];
  completed: boolean;
};

const project: Project = {
  name: "GharKaKhana",
  technologies: ["React", "TypeScript", "Firebase"],
  completed: false
};

console.log(project.name);`, output: "GharKaKhana", explanation: "The Project type defines the expected shape of an object and helps catch type mistakes during development." },
  { name: "Node.js", group: "Backend", level: "Practising", topics: ["File System", "Express APIs", "Modules", "Async operations"], code: `const fs = require("node:fs");

fs.writeFileSync("practice.txt", "Hello Richa!");

const content = fs.readFileSync(
  "practice.txt",
  "utf8"
);

console.log(content);`, output: "Hello Richa!", explanation: "The fs module reads and writes files. This is a Node.js example; it runs in Node, not directly in a browser." },
  { name: "Express.js", group: "Backend", level: "Learning", topics: ["Routes", "Middleware", "REST APIs", "Error handling"], code: `const express = require("express");
const app = express();

app.use(express.json());

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from my API!" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});`, output: "Server running on port 3000", explanation: "Express defines HTTP routes. This snippet is intended to run in a Node.js project with Express installed." },
  { name: "SQL", group: "Database", level: "Practising", topics: ["SELECT & WHERE", "JOIN", "GROUP BY", "Subqueries"], code: `SELECT department, COUNT(*) AS total
FROM employees
WHERE status = 'active'
GROUP BY department
ORDER BY total DESC;`, output: "Returns active employee counts grouped by department.", explanation: "WHERE filters rows before grouping. GROUP BY aggregates rows, and ORDER BY sorts the grouped result." },
  { name: "MongoDB", group: "Database", level: "Learning", topics: ["CRUD", "Queries", "Mongoose", "Aggregation"], code: `db.projects.insertOne({
  name: "GharKaKhana",
  stack: ["React", "TypeScript", "Firebase"],
  status: "in-progress"
});

db.projects.find({ status: "in-progress" });`, output: "Inserts a project document and finds in-progress projects.", explanation: "MongoDB stores flexible BSON documents. These commands are intended for mongosh." },
  { name: "Firebase", group: "Backend", level: "Practising", topics: ["Authentication", "Firestore", "Realtime listeners", "Security rules"], code: `import { doc, onSnapshot } from "firebase/firestore";

const userRef = doc(db, "users", userId);

const unsubscribe = onSnapshot(userRef, (snapshot) => {
  if (snapshot.exists()) {
    console.log(snapshot.data());
  }
});`, output: "Logs updated user data whenever the document changes.", explanation: "onSnapshot subscribes to Firestore changes. This snippet assumes Firebase has already been configured." },
  { name: "Tailwind CSS", group: "Frontend", level: "Practising", topics: ["Utility classes", "Responsive layouts", "Dark UI", "Reusable patterns"], code: `<article className="rounded-2xl border border-slate-700
  bg-slate-900 p-6 text-white shadow-xl">
  <p className="text-sm text-cyan-300">Featured project</p>
  <h2 className="mt-2 text-2xl font-bold">GharKaKhana</h2>
  <p className="mt-2 text-slate-300">
    A homemade food delivery platform.
  </p>
</article>`, output: "A dark project card with responsive-friendly utility styling.", explanation: "Tailwind utility classes compose styles directly in markup. This JSX example belongs in a React component." }
];

export const projects = [
  {
    name: "GharKaKhana",
    type: "Full Stack Product",
    description: "A homemade food delivery platform concept connecting customers with home chefs and local food providers.",
    stack: ["React", "TypeScript", "Firebase", "Firestore", "Tailwind CSS", "Cloudinary"],
    details: ["Customer food discovery and ordering flows", "Role-based customer, chef, delivery and admin experiences", "Order status flow and delivery tracking concepts", "GharCoins rewards and meal health-score concept"],
    status: "In development",
    accent: "cyan"
  },
  {
    name: "Real-Time Chat Application",
    type: "MERN Stack",
    description: "A real-time messaging application with group chats, authentication, file sharing and encrypted secret chat.",
    stack: ["React", "Node.js", "Express", "Socket.io", "MongoDB", "JWT", "Cloudinary"],
    details: ["Real-time messaging with Socket.io", "Authentication using JWT and bcryptjs", "Group chat and file-sharing features", "Web Crypto API-based secret chat concept"],
    status: "Project",
    accent: "purple"
  },
  {
    name: "ResumeInsight-AI",
    type: "AI-focused application",
    description: "A resume-building and job-description analysis application designed to help users prepare a focused resume.",
    stack: ["React", "TypeScript", "Python", "FastAPI"],
    details: ["Structured resume profile sections", "Job description analysis workflow", "Backend API for profile and analysis", "One-page PDF output concept"],
    status: "Project",
    accent: "blue"
  }
];
