import React from "react";
import "../App.css";

const updates = [
    {
        title: 'Speaking · DSC Europe 2026',
        detail: 'Spoke at Data Science Conference Europe in Belgrade on sizing and architecting local Kubernetes inference for Sovereign AI — system design, infrastructure planning, and security.',
    },
    {
        title: 'Certification · Claude Certified Architect',
        detail: 'Earned the Claude Certified Architect – Foundations credential from Anthropic, validating design and delivery of production-grade AI solutions with Claude.',
    },
    {
        title: 'Open Source · Balkan DevOps Agents',
        detail: '10 GitHub Copilot Chat agents with Balkan DevOps personas — log and database cleanup, FinOps, secret hunting, architecture review, incident analysis and more. Free on the VS Code Marketplace.',
        link: 'https://subzone.github.io/balkan-devops-agent/',
    },
    {
        title: 'Open Source · Knowledge Master',
        detail: 'Local-first knowledge graph for developers. Graph-native RAG with multi-language static analysis (Python, TypeScript, Go, Rust, Java, C#, Terraform), blast radius analysis, and MCP server for AI agents. Published on PyPI.',
        link: 'https://github.com/subzone/knowledge-master',
    },
    {
        title: 'Open Source · Agentctl',
        detail: 'MD-driven agent CLI for code, infrastructure, and automation. 6 AI providers, 8 tools, zero SDK dependencies. Execute complex workflows from simple markdown files.',
        link: 'https://github.com/subzone/Agentctl',
    },
    {
        title: 'Open Source · MS 365 MCP Server',
        detail: 'Model Context Protocol server for Microsoft 365 — 200+ tools covering Outlook, Calendar, OneDrive, Teams, SharePoint. Enables AI agents to interact with Microsoft Graph API.',
        link: 'https://github.com/subzone/ms-365-mcp',
    },
    {
        title: 'Open Source · AI Workstation Bootstrap',
        detail: 'Automated setup for local-first AI coding workstations via Intune/MDM. Configures Ollama, Docker, VS Code, and AI tools in one deployment.',
        link: 'https://github.com/subzone/ai-workstation-bootstrap',
    },
    {
        title: 'Azure DevOps · ADO Terraform Agent',
        detail: 'Extension that provisions self-hosted pipeline agents with Terraform pre-installed, enabling seamless IaC workflows directly within ADO pipelines.',
        link: 'https://marketplace.visualstudio.com/items?itemName=subzone.ado-tf-agent',
    },
    {
        title: 'Azure DevOps · AI PR Reviewer',
        detail: 'Pipeline task that uses Claude AI to automatically review pull requests. Supports GitHub, GitLab, Bitbucket, and multiple AI backends (Anthropic, Azure AI Foundry, AWS Bedrock, Vertex AI).',
        link: 'https://marketplace.visualstudio.com/items?itemName=subzone.ad-ai-pr-reviewer',
    },
    {
        title: 'Azure DevOps · Terraform Drift',
        detail: 'Pipeline task that detects infrastructure drift between Terraform config and live state. Supports auto-reconciliation, manual approval workflows, Terraform and OpenTofu across Azure, AWS, and GCP.',
        link: 'https://marketplace.visualstudio.com/items?itemName=subzone.terraform-drift',
    },
    {
        title: 'Speaking · Vision Days 2025',
        detail: 'Spoke at Vision Days IT conference in Mostar — IT Security & DevOps track.',
        link: 'https://visiondays.ba/',
    },
    {
        title: 'Speaking · CodeCamp 2024',
        detail: 'Spoke at CodeCamp Festival 2024 on DevOps and cloud platform topics.',
        link: 'https://codecamp.ro/speakers/milenko-mitrovic/',
    },
    {
        title: 'GitHub Action · AI SSDLC Security Suite',
        detail: 'Published AI-powered SSDLC action to GitHub Marketplace — SAST, secret detection, SCA, IaC, AI triage, and STRIDE threat modeling in a single pipeline step.',
        link: 'https://github.com/marketplace/actions/ai-ssdlc-security-suite',
    },
];

const WhatsNew = () => {
    return (
        <section className="section no-print" id="whatsnew">
            <div className="section-header">
                <div>
                    <div className="section-kicker">Latest</div>
                    <h2 className="section-title">What's New</h2>
                </div>
            </div>

            <div className="news-grid">
                {updates.map((item) => (
                    <div className="card" key={item.title}>
                        <h3>{item.title}</h3>
                        <p className="muted">{item.detail}</p>
                        {item.link && (
                            <a href={item.link} target="_blank" rel="noopener noreferrer" className="button-secondary" style={{ padding: '8px 12px', display: 'inline-flex' }}>
                                Learn more
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default WhatsNew;