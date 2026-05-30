import "./App.css";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const SOCIAL_LINKS = {
    facebook: "https://www.facebook.com/fransel.sentales.92/",
    github: "https://github.com/Franz045",
    instagram: "https://www.instagram.com/frnsl.irl/",
    email: "fransel.sentales01@gmail.com",
};

function App() {
    const form = useRef();
    const [status, setStatus] = useState("");

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus("sending");
        emailjs
            .sendForm(
                process.env.REACT_APP_EMAILJS_SERVICE_ID,
                process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
                form.current,
                process.env.REACT_APP_EMAILJS_PUBLIC_KEY
            )
            .then(() => { setStatus("success");
                form.current.reset(); })
            .catch(() => { setStatus("error"); });
    };

    return ( <
            div className = "container" >

            <
            nav className = "navbar" >
            <
            div className = "logo-badge" > F < /div> <
            span className = "logo-text" > FRANZ. < span className = "logo-accent" > DEV < /span></span >
            <
            ul className = "nav-links" >
            <
            li > < a href = "#home" > Home < /a></li >
            <
            li > < a href = "#about" > About < /a></li >
            <
            li > < a href = "#skills" > Skills < /a></li >
            <
            li > < a href = "#contact" > Contact < /a></li >
            <
            /ul> <
            a href = "#contact"
            className = "hire-btn" > HIRE ME→ < /a> <
            /nav>

            <
            section id = "home"
            className = "hero" >
            <
            div className = "hero-bg-grid" > < /div>

            <
            div className = "hero-left" >
            <
            h1 className = "hero-name" >
            FRANSEL < br / >
            <
            span > SENTALES < /span> <
            /h1> <
            h2 className = "hero-title" > FULL STACK DEVELOPER < /h2> <
            p className = "hero-desc" >
            Passionate about web development, UI design, and creating modern systems that are fast, accessible, and visually engaging. <
            /p> <
            div className = "hero-cta" >
            <
            a href = "#skills"
            className = "btn-primary" > VIEW PROJECTS→ < /a> <
            a href = "#contact"
            className = "btn-secondary" > ✉CONTACT ME < /a> <
            /div> <
            div className = "hero-stats" >
            <
            div className = "stat" >
            <
            span className = "stat-num" > 1 < /span> <
            span className = "stat-label" > PROJECTS < /span> <
            /div> <
            div className = "stat-divider" > < /div> <
            div className = "stat" >
            <
            span className = "stat-num" > 3 + < /span> <
            span className = "stat-label" > YEARS < /span> <
            /div> <
            div className = "stat-divider" > < /div> <
            div className = "stat" >
            <
            span className = "stat-num" > 1 < /span> <
            span className = "stat-label" > CLIENT < /span> <
            /div> <
            div className = "stat-divider" > < /div> <
            div className = "available-badge" >
            <
            span className = "badge-dot" > < /span> AVAILABLE FOR HIRE <
            /div> <
            /div> <
            /div>

            <
            div className = "hero-right" >
            <
            div className = "profile-frame" >
            <
            img src = "/profile.jpg"
            alt = "Fransel Sentales"
            className = "profile-img" / >
            <
            div className = "profile-accent-line" > < /div> <
            /div> <
            /div> <
            /section>

            <
            section id = "about"
            className = "card" >
            <
            h2 > About Me < /h2> <
            p >
            Information Technology student with a strong interest in front - end and back - end development.Skilled in developing responsive websites and system applications with a focus on usability, functionality, and modern design.Passionate about learning new technologies, solving problems, and continuously improving technical skills through academic and project - based experience. <
            /p> <
            div className = "about-stats" >
            <
            div className = "info-card" > < h3 > 1 < /h3><p>Projects Built</p > < /div> <
            div className = "info-card" > < h3 > 1 < /h3><p>Client</p > < /div> <
            div className = "info-card" > < h3 > BSIT < /h3><p>Course</p > < /div> <
            div className = "info-card" > < h3 > Philippines < /h3><p>Location</p > < /div> <
            /div> <
            /section>

            <
            section id = "skills"
            className = "card" >
            <
            h2 > Skills < /h2> <
            div className = "skill-tags" >
            <
            span > HTML < /span><span>CSS</span > < span > JavaScript < /span> <
            span > React < /span><span>Node.js</span >
            <
            /div> <
            /section>

            <
            section className = "card" >
            <
            h2 > Education < /h2> <
            p > Bachelor of Science in Information Technology < /p> <
            p > STI San Jose Del Monte Bulacan < /p> <
            p > Incoming 4 th - Year Student < /p> <
            /section>

            <
            section className = "card" >
            <
            h2 > Achievements < /h2> <
            ul >
            <
            li > Developed a Fleet Connect, a capstone project focused on fleet and booking management. < /li> <
            li > Designed and built a responsive web - based portfolio showcasing technical projects and skills. < /li> <
            li > Successfully completed multiple programming projects and academic software development activities. < /li> <
            li > Applied front - end and back - end development skills in creating functional web and system applications. < /li> <
            li > Maintained strong academic performance
            while pursuing a Bachelor of Science in Information Technology. < /li> <
            /ul> <
            /section>

            <
            section id = "contact"
            className = "contact-section" >

            <
            div className = "contact-form" >
            <
            h2 className = "contact-form-title" > LET 'S WORK<br /><span>TOGETHER</span></h2> <
            form ref = { form }
            onSubmit = { sendEmail } >
            <
            div className = "form-row" >
            <
            div className = "form-group" >
            <
            label > NAME < /label> <
            input type = "text"
            name = "from_name"
            placeholder = "Your name"
            required / >
            <
            /div> <
            div className = "form-group" >
            <
            label > EMAIL < /label> <
            input type = "email"
            name = "from_email"
            placeholder = "your@email.com"
            required / >
            <
            /div> <
            /div> <
            div className = "form-group" >
            <
            label > MESSAGE < /label> <
            textarea rows = "6"
            name = "message"
            placeholder = "Tell me about your project..."
            required > < /textarea> <
            /div> <
            button className = "send-btn"
            type = "submit"
            disabled = { status === "sending" } > { status === "sending" ? "SENDING..." : "SEND MESSAGE ✈" } <
            /button> {
                status === "success" && < p className = "status-success" > ✓Message sent successfully! < /p>} {
                    status === "error" && < p className = "status-error" > ✕Failed to send.Please
                    try again. < /p>} <
                        /form> <
                        /div>

                    <
                    div className = "contact-info" >
                        <
                        div className = "contact-info-item" >
                        <
                        div className = "contact-icon" > ✉ < /div> <
                        div >
                        <
                        span className = "contact-label" > EMAIL < /span> <
                        a href = { `mailto:${SOCIAL_LINKS.email}` }
                    className = "contact-value" > { SOCIAL_LINKS.email } <
                        /a> <
                        /div> <
                        /div>

                    <
                    div className = "contact-info-item" >
                        <
                        div className = "contact-icon" > 📍 < /div> <
                        div >
                        <
                        span className = "contact-label" > LOCATION < /span> <
                        p className = "contact-value" > CSJDM, Philippines < /p> <
                        /div> <
                        /div>

                    <
                    div className = "social-block" >
                        <
                        span className = "contact-label" > SOCIAL LINKS < /span> <
                        div className = "social-icons" >
                        <
                        a href = { SOCIAL_LINKS.github }
                    target = "_blank"
                    rel = "noreferrer"
                    className = "social-icon"
                    title = "GitHub" >
                        <
                        svg viewBox = "0 0 24 24"
                    fill = "currentColor" > < path d = "M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" / > < /svg> <
                        /a> <
                        a href = { SOCIAL_LINKS.facebook }
                    target = "_blank"
                    rel = "noreferrer"
                    className = "social-icon"
                    title = "Facebook" >
                        <
                        svg viewBox = "0 0 24 24"
                    fill = "currentColor" > < path d = "M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" / > < /svg> <
                        /a> <
                        a href = { SOCIAL_LINKS.instagram }
                    target = "_blank"
                    rel = "noreferrer"
                    className = "social-icon"
                    title = "Instagram" >
                        <
                        svg viewBox = "0 0 24 24"
                    fill = "currentColor" > < path d = "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" / > < /svg> <
                        /a> <
                        /div> <
                        /div> <
                        /div>

                    <
                    /section> <
                    /div>
                );
            }

            export default App;