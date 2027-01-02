---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3184d4b8ea03995842184c7db980953775e8540b70c31b7d79694bc8b41e62d
title: Tableau Studio Basics
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/studio-dev-guide/tableau-studio-basics.md
canonical_url: https://help.tableau.com/current/api/studio-dev-guide/en-us/tableau-studio-basics.html
source_site: help.tableau.com
content_type: documentation
content_hash: b48a5d4d9eea93bdd58ae1e815420afc1f90a3ca37e844df7d99bb1a3962a210
description: Developer documentation for Tableau Studio
---
# Tableau Studio Basics

  

#### On This Page

## What is Tableau Studio?

### Tableau authoring with Tableau Agent in Tableau Studio

Tableau Studio updates Tableau Desktop with AI agent-based authoring. The update is made up of three related parts:

- **[Tableau Agent](#tableau-agent-harness-and-guardrails)** has been redesigned as a harness and orchestrator for the Tableau MCP and new desktop external client API surface. The agent appears as a chat and configuration interface for authoring using natural language. The agent also provides guardrails, monitoring, and process management for the MCP that increases speed, lowers cost, and verifies outputs.
- **[External Client API![(opens in new window)](https://help.tableau.com/current/api/studio-dev-guide/en-us/assets/external-link.svg)](https://help.tableau.com/current/api/studio-api-ref/en-us/index.html)** is a REST API surface within Tableau Studio that enables programmatic access to the authoring-related actions you can do using the Tableau Desktop UI.
- **[Tableau MCP![(opens in new window)](https://help.tableau.com/current/api/studio-dev-guide/en-us/assets/external-link.svg)](https://tableau.github.io/tableau-mcp/docs/intro)** has received a major update, adding tools and expertise for authoring that enable you to drive Tableau Studio authoring actions through the Tableau Agent or through the AI tooling/IDE of your choice.

For more information, see [Tableau Studio general help docs](https://help.tableau.com/v0.0/pro/desktop/en-us/tableau-studio.htm).

### Headless Tableau authoring

“Headless Tableau” means using Tableau services without the Tableau user interface or Tableau Agent. Tableau authentication, governance, permissions, and other features remain available. Headless use cases include workflow automation and accessing data in Tableau data sources directly. Using the AI coding tools of your choice you can:

**Drive Tableau Studio using your agent**

Using Tableau Studio headlessly means that you can drive the authoring experience using the AI tooling of your choice instead of using the Tableau Agent chat. [Learn more](https://help.tableau.com/current/api/studio-dev-guide/en-us/use-tableau-studio-headless.html#drive-tableau-studio-using-your-ai-tool-of-choice)

**Drive Tableau Studio using API calls**

Another way you can use Tableau Studio headlessly is to call the operations it makes available through the [External Client API![(opens in new window)](https://help.tableau.com/current/api/studio-dev-guide/en-us/assets/external-link.svg)](https://help.tableau.com/current/api/studio-api-ref/en-us/index.html) . You can create a reusable script to perform batch processing on a folder of workbooks, or enforce style or content compliance for each dashboard in a project. A script or app has the advantage of being deterministic and adding no token cost. [Learn more](https://help.tableau.com/current/api/studio-dev-guide/en-us/use-tableau-studio-headless.html#call-tableau-desktops-external-client-api-directly)

**Author Tableau using Tableau MCP and Plugins**

The same expanded capabilities of the MCP used by Tableau Agent to turn natural language into authoring actions are available to any agent that supports MCPs. [Learn more](https://help.tableau.com/current/api/studio-dev-guide/en-us/use-tableau-studio-headless.html#author-using-tableau-mcp-without-tableau-desktop)

### Should I use Tableau headless or Tableau Studio?

Choose Tableau Agent, Tableau MCP, or the External Client API depending on whether you are authoring interactively, integrating a custom agent, or running deterministic scripts:

| Approach | Use it for |
| --- | --- |
| Use [Tableau Agent](#tableau-agent-harness-and-guardrails) in Tableau Studio | Interactive authoring, learning, and prototyping |
| Use [Tableau MCP](https://help.tableau.com/current/api/studio-dev-guide/en-us/use-tableau-studio-headless.html#author-using-tableau-mcp-without-tableau-desktop) to drive Tableau Studio | Custom agent integration and workflow automation |
| Call [External Client API](https://help.tableau.com/current/api/studio-dev-guide/en-us/use-tableau-studio-headless.html#call-tableau-desktops-external-client-api-directly) to drive Tableau Studio | Batch processing and compliance-driven workflows |

### Customizability for agentic Tableau authoring

Tableau Agent and Tableau MCP are built to allow you to customize the authoring experience to suit your requirements.

**Install skills**

Tableau Exchange offers installable skills that enhance authoring capabilities for use in Tableau Agent and for using your agentic tool of choice with Tableau MCP. Once installed, you can customize the content of these skills manually or with prompts to Tableau Agent. [Learn more](https://help.tableau.com/current/api/studio-dev-guide/en-us/customize-tableau-agent.html#add-a-skill-from-tableau-exchange).

**Create, import, and modify Tableau Agent skills**

The Tableau Studio ships with a set of skills that enact desktop Tableau Agent’s behavior, define tasks and their context, and provide guidance to the model. In the agent UI you can import existing skills, create your own skills using natural language, and modify the agent’s overrideable shipped skills. [Learn more](https://help.tableau.com/current/api/studio-dev-guide/en-us/customize-tableau-agent.html)

**Note** Expertise is another form of context used by the shipped skills that is also built in to Tableau Studio. While these markdown files are overridable, their architecture may change as Tableau Studio evolves.

## Tableau MCP authoring expertise updates

[Tableau MCP![(opens in new window)](https://help.tableau.com/current/api/studio-dev-guide/en-us/assets/external-link.svg)](https://tableau.github.io/tableau-mcp/docs/intro) tools and resources, released in November 2025, enabled your agent to access Tableau APIs including the Tableau REST, VizQL Data Service (VDS), and Metadata APIs, to perform many tasks.

With the Tableau Studio release, the MCP is being greatly expanded to give agents access to External Client API tools and a Tableau authoring expertise engine.

### Tools for Tableau Studio REST API operations

The MCP now includes tools that give access to External Client API operations that create, read, update, and delete (and more!) the authoring elements of your workbook.

### Optimized Access to Deep Tableau expertise

Tableau Studio expands Tableau MCP with a rich and deep source of Tableau data visualization practice knowledge and recommended procedural information. It contains dozens of chart templates and best practice guidance descriptions.

Tableau Studio also adds an authoring engine - a layer of behavioral control that results in:

- Much lower token cost and rapid response for a growing body of the most common questions and tasks
- Facilitation and guidance for the LLM on more complex tasks
- Full LLM resource use for very large complex tasks and ambiguous ones that could use more clarity

This diagram provides a sketch of the behavioral level components:

flowchart LR A(\["Incoming  
request"\]) --> SB{"Deterministic  
match?"} SB -->|"Fits a known  
chart pattern"| TS\["Chart templates:  
bind fields  
and apply"\] SB -->|"Needs  
judgment"| RT{"Relevant  
expertise?"} RT -->|"Expertise  
available"| GS\["Expertise library:  
agent reasons  
with the guidance"\] RT -->|"No  
expertise"| LLM\["Agent authors  
from its  
own knowledge"\] TS --> OUT(\["Authored  
workbook"\]) GS --> OUT LLM --> OUT

For more details about authoring through Tableau MCP works, see [MCP Authoring Expertise![(opens in new window)](https://help.tableau.com/current/api/studio-dev-guide/en-us/assets/external-link.svg)](https://tableau.github.io/tableau-mcp/docs/tableau-authoring) .

## Tableau Agent harness and guardrails

When you use Tableau Agent in Tableau Studio, you are accessing the power of Tableau MCP and the External Client API within a Claude-optimized framework that monitors the thinking and actions of the MCP. It uses this visibility to optimize the MCP’s behavior, ensures that costs stay within expected bounds, and checks that the MCP has delivered the promised results.

### Locally hosted Tableau MCP for Tableau Agent

A current, self-updating version of the Tableau MCP will be locally hosted within Tableau Studio. This speeds up responses and lowers token cost because the local MCP can avoid network round trips in some common cases and can provide some types of responses without token use.

### Monitoring

If Tableau Agent detects behavior that seems off-track, it acts to try to improve the outcome. For instance, if the model using the MCP gives a repetitive answer that leads to a dead end, the harness may detect that, invoke a circuit breaker, and redirect the MCP. If the MCP finds the path for a decision point ambiguous, the agent will tend to pause the thinking flow to prompt the user for input rather than charging ahead and polishing a potentially wrong solution.

### Promise Checking

The Tableau Agent harness applies a check for each MCP response to verify that it did what it claimed. For instance, if the MCP reports it successfully created a sheet, the promise checker will verify that the sheet exists.

## Availability and Pricing

Tableau Studio is available to [Tableau Plus](https://help.tableau.com/current/online/en-us/to_tab_plus_features.htm) users with the [Creator](https://help.tableau.com/current/online/en-us/permission_license_siterole.htm) role or higher in the November 2026 (2026.3.1) release. You can also use Tableau Studio during a free Tableau Cloud trial.

For more information, see the [Tableau Studio general requirements page](https://help.tableau.com/current/pro/desktop/en-us/tableau-studio.htm#general-requirements).