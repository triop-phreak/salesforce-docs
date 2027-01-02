---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ff5dee3499d34741c4a61aca2449275d81462d1909abba72912e6c202f63743
title: Use Tableau Agent for Tableau Studio
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9a9e15e3d50585048cf2417ea0fb4cd3a72b3fed9edf347272d5f7d25a5d8da
description: Tableau Studio is rolling out to Tableau+, Tableau Cloud+, and Tableau Server+ customers over a two-week period starting on November 17, 2026
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Use Tableau Agent for Tableau Studio

> [!TIP]
> 
> Tableau Studio is rolling out to Tableau+, Tableau Cloud+, and Tableau Server+ customers over a two-week period starting on November 17, 2026.

Tableau Agent is an AI-powered authoring assistant built into Tableau Studio that lets you create and refine visualizations through natural conversation. Instead of manually configuring charts, calculated fields, and worksheets from scratch, you describe what you want — and Tableau Agent handles the rest, drawing on your connected data source to suggest, build, and apply changes directly in Tableau Studio.

## General requirements

Make sure that you complete the following requirements:

1. Download and install Tableau Desktop version 2026.3.1 or later.
2. Verify that you have Creator or higher site permissions.
3. Turn on Tableau Agent for your site.
4. Sign in to a Tableau site that has an eligible license:
    
    **Tableau Cloud**: Requires Tableau Cloud+, Tableau+, or a Tableau Cloud new site trial. For more information, see [Turn on AI for Tableau in Your Cloud Site](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm).
    
    **Tableau Server**: (version 2026.3 and later): Requires Tableau Server+. For more information, see [Turn on AI in Your Tableau Server Site.](https://help.tableau.com/current/server/en-us/sites_gai_server.htm)

**Note**: If you don’t have Tableau+, Tableau Cloud+, or Tableau Server+, you can use a Tableau Cloud new site trial to explore Tableau Studio. The trial creates a new Tableau Cloud site that’s separate from any existing site. To start, [sign up for a trial](https://www.tableau.com/products/trial-studio). Then sign in to the trial site as a site administrator and turn on Tableau Agent. For more information, see [Turn on AI in Tableau with a Tableau Cloud new site trial.](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
  
If you’re a Tableau+, Tableau Cloud+, or Tableau Server+ user, you don’t need a trial. Download the latest version of Tableau Desktop and sign in with your credentials. Site administrators must turn on the Tableau Agent site setting for all users.

### Tableau Studio trial FAQs

Is the Tableau Studio trial available in my region?

The Tableau Studio trial is available in many regions, and we're adding more by the end of 2026. Availability, including Tableau AI features, varies by region and depends on local infrastructure and service requirements.

I completed the form, but I already have a Tableau account. How can I access the trial?

1. On the [Tableau Studio product page](https://www.tableau.com/products/tableau-studio), select Sign in in the upper-right corner.
2. Sign in to [Tableau.com](https://www.tableau.com/) with your existing sign-in information.
3. Select Start Free Trial.

## Set up Tableau Agent

When you first launch Tableau Agent, you'll need to review any applicable terms and choose a project directory to store your project files.

### Invoke Tableau Agent

You can open the agent in two ways:

- Extensions menu: Expand the extensions menu and select Tableau Agent.
- Tableau Agent icon: Select the Agent icon on the right side of the toolbar in Tableau Studio.

### Review applicable terms

Review any applicable terms when prompted before you use Tableau Agent in Tableau Studio.

1. Launch Tableau Studio.
2. Invoke the Tableau Agent.
3. Review any applicable terms and continue when prompted.
4. Confirm whether additional admin approvals are required if your org manages policy centrally.

### How Tableau Agent secures your data

Tableau Agent secures your data and interactions based on whether the Tableau site you're connected to is on Tableau Cloud or Tableau Server:

- **Tableau Cloud:** Tableau Agent is powered by the Einstein Trust Layer. As you interact with the agent, neither your data nor your conversations are stored by the LLM, and customer data is never used to train global models.
- **Tableau Server:** Tableau Agent connects directly to your organization’s designated LLM provider. Because these requests bypass the Einstein Trust Layer, PII protection, data retention, and security are governed strictly by your organization's enterprise agreement with the LLM provider.

If you use the default Tableau Agent setup without connecting a custom Salesforce org, you'll be automatically connected to a shared, secure Salesforce org. This default configuration has the Einstein Trust Layer and generative AI pre-enabled, ensuring immediate out-of-the-box data protection.

If you're connected to a configured Salesforce org, the Einstein Trust Layer can use pattern-based data masking to protect Personally Identifiable Information (PII) before prompts are sent to the LLM, if this functionality is turned on. For more information, see [Data Masking and Privacy in Tableau Agent](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm#data-masking-and-privacy-in-tableau-agent).

The Einstein Trust Layer is a secure AI architecture, built into the Salesforce platform. It is a set of agreements, security technology, and data and privacy controls used to keep your company safe while you explore generative AI solutions.

As an added layer of security, the Einstein Trust Layer ensures that the LLM forgets both the prompt and the response immediately after processing.

To learn more, see [AI in Tableau and Trust.](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm)

## Use Tableau Agent to help visualize your data

With built-in chart templates, Tableau Skills, and tight integration with Tableau’s authoring surface, Tableau Agent is designed to accelerate your path from raw data to meaningful insight.

With your Tableau Agent window open, use natural language to create vizzes, troubleshoot calculations, or brainstorm the best way to tell your story.

Ask for the chart you want, such as a bar, line, waterfall, or box plot. The agent picks a matching template (you’ll see “Matching template” in chat) and rebinds it to your data source and fields. There’s no template gallery to browse, because only the agent can use the templates. Studio can also use bookmarks (.tbm files) from your Bookmarks folder as templates.

Tableau Skills are written instructions for a particular kind of task. Find them in the Skill library. The agent uses a skill when it fits, or you can call one yourself with /skill-name.

### Access your chat history

Use chat history to continue prior work instead of starting from scratch with every new session.

1. Open Chat History in the top-right corner of the Agent window.
2. Search past chats by topic.
3. Start a new chat when you want a clean context.
4. To prevent duplicating effort, reuse past outputs and assets whenever appropriate.

Tableau Agent can remember details across chats, such as your preferences and context about your work, and it uses those memories to tailor its responses. There’s no way to view or manage memories in the Tableau Agent window. The agent writes them to a folder in your My Tableau Repository: My Tableau Repository/Tableau Agent/.memories.

### Use agent modes

Tableau Studio supports different ways of working depending on task complexity and speed.

#### Plan mode

Use Plan mode for longer, reasoning-heavy, or token-intensive tasks.

- Best for multi-step analysis and higher-ambiguity requests.
- Encourages deliberate agent reasoning before action.
- Useful when you expect iterative planning and refinement.

#### Auto-run mode

Use Auto-run mode for fewer interruptions for routine flows.

- Ideal when you want faster end-to-end execution.
- Best paired with trusted project setup and clear prompts.

### Use Skills

Tableau Studio Skills are reusable workflows and curated capabilities designed to assist Tableau Agent with specialized tasks in Tableau Studio. Rather than manually completing repetitive or complex processes—such as auditing data quality, troubleshooting broken calculations, reviewing workbooks, or clearing duplicate worksheets—you can describe your goals using plain language. Tableau Agent then automatically identifies and applies the right Skill directly within your authoring workflow.

There are two primary categories of Skills: built-in Skills and custom Skills.

#### Built-in Skills

Tableau Studio comes installed with many Skills created by Tableau to get you started. We're adding more built-in Skills often.

#### Custom Skills

To extend Tableau Agent beyond its default capabilities, you can build your own Skill or find pre-built Skills on the Tableau Exchange that fit your specific work.

### Edit a previous message

Edit a previous message to go back to an earlier point in the chat and take a different direction. Use it when a prompt path goes off track or you want to compare alternate directions.

Editing a message only changes the conversation. It doesn’t undo changes the agent made to your workbook, so any sheets, calculations, or formatting it created stay as they are. To revert workbook changes, use Undo in Tableau.

1. In the Tableau Agent window, hover over the message you want to change.
2. Select the Edit icon (pencil).
3. Update the message, then select Send. To discard your changes, select Cancel.

**Note**: You can’t edit the first message in a chat. If you need to go back that far, start a new chat instead.