import React, { useState } from "react";

import Button from "./components/Button";
import Card from "./components/Card";
import Modal from "./components/Modal";

import "./App.css";

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [count, setCount] = useState(0);

    return (
        <div className="app">

            <header className="navbar">
                <h2>ComponentKit</h2>
                <span>React Component Library</span>
            </header>

            <section className="hero">
                <h1>Build Better Interfaces</h1>
                <p>
                    A collection of reusable React components
                    for modern web applications.
                </p>
            </section>

            <main className="container">

                <section className="section">
                    <h2>Button Components</h2>

                    <div className="demo">
                        <Button onClick={() => alert("Primary Button clicked!")}>
                            Primary
                        </Button>

                        <Button variant="secondary">
                            Secondary
                        </Button>

                        <Button variant="danger">
                            Danger
                        </Button>

                        <Button size="large">
                            Large Button
                        </Button>

                        <Button disabled>
                            Disabled
                        </Button>
                    </div>
                </section>

                <section className="section">
                    <h2>Card Components</h2>

                    <div className="card-grid">

                        <Card
                            title="Reusable Components"
                            description="Create components once and reuse them throughout your application."
                        >
                            <Button size="small">
                                Learn More
                            </Button>
                        </Card>

                        <Card
                            title="Easy Customization"
                            description="Customize component appearance using props and CSS."
                        >
                            <Button variant="secondary" size="small">
                                Explore
                            </Button>
                        </Card>

                        <Card
                            title="Modern Design"
                            description="Build clean and consistent user interfaces."
                        >
                            <Button variant="danger" size="small">
                                View Details
                            </Button>
                        </Card>

                    </div>
                </section>

                <section className="section">
                    <h2>Modal Component</h2>

                    <div className="demo">
                        <Button onClick={() => setIsModalOpen(true)}>
                            Open Modal
                        </Button>
                    </div>

                    <Modal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        title="Welcome to ComponentKit"
                    >
                        <p>
                            This is a reusable React Modal component.
                            You can open and close this popup.
                        </p>
                    </Modal>
                </section>

                <section className="section">
                    <h2>Interactive Counter</h2>

                    <div className="counter">
                        <h3>{count}</h3>

                        <Button onClick={() => setCount(count + 1)}>
                            Increase
                        </Button>

                        <Button
                            variant="secondary"
                            onClick={() => setCount(0)}
                        >
                            Reset
                        </Button>
                    </div>
                </section>

            </main>

            <footer>
                © 2026 ComponentKit | Built with React
            </footer>

        </div>
    );
}

export default App;