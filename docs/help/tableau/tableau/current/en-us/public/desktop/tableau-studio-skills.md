---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20289db635c8db6c643080eafa4fc499e34caf363be0d822015572de3bbf11af
title: Add Tableau Studio Skills
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/tableau-studio-skills.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/tableau-studio-skills.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcfcfa22229bc73e6fc01a7d8af5a6b645d855c5bdf013659c23c6f344b037d6
description: Tableau Studio Skills are curated capabilities and reusable analytics workflows that enable Tableau Agent to complete specialized tasks in Tableau Studio
---
[Skip to main content](#main-content)

# Add Tableau Studio Skills

Tableau Studio Skills are curated capabilities and reusable analytics workflows that enable Tableau Agent to complete specialized tasks in Tableau Studio.

Each Skill equips Tableau Agent to more effectively perform a specific task—whether that involves reviewing a workbook, troubleshooting a broken calculation, auditing data quality, or cleaning up duplicate worksheets. You simply describe your goals in plain language, and Tableau Agent automatically detects and invokes the appropriate Skill directly within your authoring workflow.

Tableau Studio comes installed with a handful of built-in Skills. You can find and install more Skills on the Tableau Exchange or create your own custom Skills.

## How Skills work

Every Skill has a short list of trigger phrases. When you ask Tableau Agent something that matches one of those phrases, the agent picks up the matching Skill automatically. You don't need to open or run the Skill yourself. In addition, each Skill has its own slash command for direct access.

Without a Skill, the agent answers your request using general knowledge. With the right Skill installed, the agent follows a tested, step-by-step workflow for that task, checks its work, and tells you plainly what it could and could not do.

## What kinds of Skills are available?

Skills are grouped into seven categories so you can find the right one for the job:

 
| Category | What they help with |
| --- | --- |
| Analysis support | Broader analysis tasks: orienting on an inherited workbook, building what-if analyses, writing presenter walkthroughs, and explaining dashboards to non-technical stakeholders. |
| Build and design | Planning or evaluating a dashboard: layout, color, tooltips, annotation, viz critique, and phone layouts. |
| Calculations | Reading, writing, refactoring, translating (for example, from SQL or DAX), documenting, explaining, debugging, and optimizing calculated fields. |
| Content quality | Hygiene checks: spelling, localization readiness, chart-type fit, formatting consistency, captions, and tooltip rewrites. |
| Data and model | Data sources, joins, relationships, schema, extracts, and geographic roles. |
| Publish and deploy | Getting a workbook ready to hand off: preflight checks, publish readiness, performance, cleanup, and duplicate-sheet detection. |
| Meta (For Tableau admins only) | Skills about Studio itself: getting started, learning Tableau basics, prompting tips, and creating or grading your own Skills. |

## Where to find Skills

Skills are divided into two main types: built-in Skills and custom Skills.

### Built-in Skills

Tableau Studio comes installed with many Skills created by Tableau to get you started. We're adding more built-in Skills often.

1. To see the list of built-in Skills, navigate to Tableau Agent.
2. In the chat box, select the slash command to see the Skills that are already built-in, along with a brief description of what they do.
3. Scroll the list of Skills or type a query into the search box to find specific Skills.

### Custom Skills

To extend Tableau Agent beyond its default capabilities, you can build your own Skill or find pre-built Skills on the Tableau Exchange that fit your specific work.

On the Tableau Exchange you can:

- Search by keyword
- Browse by category
- Filter by tag

Why not install everything? Every installed Skill competes for the agent's attention when it decides how to respond. Installing only the Skills you need keeps the agent focused and makes it more likely the right Skill fires.

### How to access and use Skills

#### Use a built-in Skill

Type a request in the Studio agent using natural language that explains what you want to do. For example:

"I'm new here" or "Where do I start?" starts Onboarding Concierge. "Teach me Tableau" or "What is the Marks card?" starts Studio Primer. "Why didn't the agent do this?" or "Which Skill should I use for…?" starts Prompt Coach.

#### Install a Skill from the Tableau Exchange

1. In the Tableau Agent chat box, go to More Actions in the top right toolbar and select Skills.
2. Select \+ Add skill  
    ![](/tableau/current/en-us/public/desktop/en-us/Img/studio_add_skill.png)
    
    The Skills Exchange dialog launches in a new window.
3. Search for what you need, or browse by category.
4. Select the Skill to learn more about what it does and its example trigger phrases.
5. Select Download.

The Skill downloads to your instance of Tableau Agent and appears on the bottom of the Skills list, ready to use.

#### Create a custom Skill

1. Prompt Tableau Agent by asking it to "create a Skill" or select /skill-creator.
2. Follow the step-by-step instructions provided by the Skill Creator.
3. When it's done, ask Tableau Agent to review it with the Skill Grader Skill (/skill-grader-studio).

### Run a Skill

There are two ways to start a Skill once it is installed:

- **Describe what you want**. For example, "Check data quality on this data source." Tableau Agent matches your request to the right Skill.
- **Use a slash command**. Some Skills also respond to a slash command, such as /datareview.

## Tips for getting the right Skill

- Be specific about the task: "review this workbook before publishing" works better than "check this."
- Open the workbook you want to work on before you ask, so Tableau Agent can read it.
- If the wrong Skill runs, or none does, ask the Prompt Coach: "Help me phrase this." It will give you a line to paste that uses the Skill's exact trigger.
- Skills tell you when they can't do part of a task, and what they did instead. Read the summary at the end of each response.

### See also

[Tableau Studio Developer Guide](https://help.vnext.tabint.net/current/api/studio-dev-guide/en-us/customize-tableau-agent.html#tableau-agent-skills-overview)

[Skills on the Tableau Exchange](https://exchange.tableau.com/skills)