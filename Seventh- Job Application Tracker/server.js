import express from 'express';
import methodOverride from 'method-override';
import { v4 as uuid } from 'uuid';
import path from 'path';
import { fileURLToPath } from 'url';
import { log } from 'console';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, "/assets")));


let jobs = [
    { id: uuid(), company: 'TechCorp', role: 'Frontend Developer', status: 'Applied', notes: 'Found on LinkedIn.' },
    { id: uuid(), company: 'Innovate LLC', role: 'Backend Engineer', status: 'Interviewing', notes: 'First round next Monday.' }
];


app.get("/jobs", (req, res) => {
    res.render("index.ejs", { jobs });
})
app.get("/jobs/new", (req, res) => {
    res.render("new.ejs")
})
app.post("/jobs", (req, res) => {
    const { company, role, status, notes } = req.body;
    const newJob = { id: uuid(), company, role, status, notes }
    jobs.push(newJob);
    res.redirect("/jobs");
})
app.get("/jobs/:id", (req, res) => {
    const job = jobs.find((j) => {
        return j.id === req.params.id;
    });
    res.render("detail.ejs", { job });
})
app.get("/jobs/:id/edit", (req, res) => {
    const job = jobs.find((j) => {
        return j.id === req.params.id;
    });
    res.render("edit.ejs", { job });
})
app.put("/jobs/:id", (req, res) => {
    const { company, role, status, notes } = req.body;
    const job = jobs.find((j) => {
        return j.id === req.params.id;
    });
    job.company = company;
    job.role = role;
    job.status = status;
    job.notes = notes;
    res.redirect("/jobs");
});
app.delete("/jobs/:id", (req, res) => {
    jobs = jobs.filter((j) => {
        return j.id !== req.params.id;
    });
    res.redirect("/jobs");
})
app.listen(5001, () => {
    console.log("Listening on Port 5001");
})