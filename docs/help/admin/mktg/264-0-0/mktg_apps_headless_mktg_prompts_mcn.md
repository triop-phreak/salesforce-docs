---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: add4079328c258fcbd28a678d070d139ad41e13844b4234ef35455415f1d3437
title: Use Headless Marketing with Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_headless_mktg_prompts_mcn.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_prompts_mcn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62a67d7b3908942f75a2b4c7b941fd193d2ed1faeab332a3b7f9e88ed86bc191
description: Use natural-language requests in your AI app to plan, build, run, and measure Marketing Cloud Next campaigns. Describe what you want to do or know.
products:
  - Marketing
release: "264"
---
# Use Headless Marketing with Marketing Cloud Next

Use natural-language requests in your AI app to plan, build, run, and measure Marketing Cloud Next campaigns. Describe what you want to do or know.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong> and <strong>Unlimited</strong> editions with access to Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> edition.</td></tr></tbody></table>

The agent reads your campaigns, segments, content, flows, and engagement data through the Headless 360 MCP Server. The agent answers your questions with data from your org and makes changes only with your approval. Use these prompts at each phase of the campaign lifecycle, from planning to measuring results.

## Scenario

You're a marketer at a retail brand, and the holiday season is your busiest time of the year. Every morning, you want to know which campaigns are running, which ones end soon, and how your emails are performing. Before you launch a campaign, you want to check your audiences and review your email content for issues. Instead of opening several apps and reports, you connect an AI agent to the Headless 360 MCP Server and ask your questions in your own words. The agent reads your org's data, summarizes what it finds, and flags anything that needs your attention.

## Requirements

- Marketing Cloud Next set up in your org. To set it up with AI tools, see [Configure Marketing Cloud Products with AI Tools](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_configure_mc.htm&release=264.0.0&type=5 "To configure Marketing Cloud products and capabilities, use natural-language requests in your preferred AI tool. When you describe your goals to an AI agent, the agent analyzes your org and configures the features that meet your needs.").
- An AI agent, such as ChatGPT or Claude Desktop, connected to the Headless 360 MCP Server. To connect one, see [Connect Your AI App to Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_connect_agents.htm&release=264.0.0&type=5 "Connect your preferred AI interface to your Marketing Cloud account through a Model Context Protocol (MCP) server. An MCP server is a standardized way of connecting an AI agent to a platform such as Salesforce. It translates natural language into commands that run on the connected platform.").
- Permissions for the tasks that you want to complete.

If your company uses the Salesforce plugin in ChatGPT, you can also run these tasks by using packaged skills. Your admin configures these skills. See [Use AIforce Skills in Claude and ChatGPT](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_prompts_mcn_aiforce_skills.htm&release=264.0.0&type=5 "If your company uses the Salesforce plugin in Claude or ChatGPT, you can use marketing skills to interact with Marketing Cloud Next. A skill is a packaged, step-by-step playbook that your AI agent follows for a marketing task.").

## Suggested Technology and Experience

Recommended for marketers who are comfortable describing a campaign goal in plain language. No coding or API experience is required.

## Agentic Tips

- Ask the agent to explain what it plans to do before it changes anything.
- Read each proposed change and accept it only if you agree that it's necessary. Read operations don't require approval, but changes such as creating a segment or activating a flow do.
- Start with a question about your data, and then build on the answer. For example, after the agent lists your segments, ask it to build a new segment from the largest one.
- If a result looks wrong, ask the agent which objects and fields it used. Field names and data vary from org to org. For example, the loyalty tier prompt needs a loyalty tier field in your data.
- Never paste credentials into a prompt. The agent acts as your authenticated user through the connected org.

## Suggested Prompts

Describe the task that you want to complete in your own words, or use these examples as a starting point.

You can also run these tasks by using the [packaged skills for ChatGPT](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_prompts_mcn_aiforce_skills.htm&release=264.0.0&type=5 "If your company uses the Salesforce plugin in Claude or ChatGPT, you can use marketing skills to interact with Marketing Cloud Next. A skill is a packaged, step-by-step playbook that your AI agent follows for a marketing task.").

## Plan Campaigns

Use these prompts in the planning phase to review your campaigns and briefs.

- See your seasonal campaigns, budgets, and dates in one list
    
    `Show me my holiday and Black Friday campaigns with their status, budget, and start and end dates.`
- Find overlapping campaigns before they compete for the same customers
    
    `Which campaigns are running between now and mid-December, and which ones overlap?`
- Follow up on campaign briefs that still need work
    
    `List my campaign briefs that are still in draft.`

## Select Audiences

Use these prompts to research and select the right audience for a send.

- Compare segment size and readiness to select the right segment for a send
    
    `Show me my largest segments with their member counts and publish status.`
- Research the audience for a loyalty offer
    
    `How many customers are in each loyalty tier?`

## Find and Check Content

Use these prompts to find email content to reuse and to check an email for issues before you send it.

- Find existing email content to reuse instead of starting from scratch
    
    `Find the holiday emails in my content workspace, and show me each one's name and last-modified date.`
- Check for issues in an email before you send it
    
    `Review my Black Friday email for untracked links, personalization without a fallback, and a missing unsubscribe link. Don't change anything.`

## Orchestrate Flows

Use this prompt to review the flows that act on your segments.

- Get an inventory of the flows that act on your segments
    
    `List my active flows that start from a segment, and tell me what type each one is.`

## Monitor Campaigns

Use these prompts to find campaigns and sends that need your attention.

- See which campaigns need attention before they end
    
    `Which of my in-progress campaigns end in the next 2 weeks?`
- Find scheduled emails that didn't go out as planned
    
    `List my scheduled emails and flag any whose scheduled date has already passed.`

## Measure Outcomes

Use these prompts to review email performance and report campaign progress.

- Get a quick read on email performance without building a report
    
    `Summarize email engagement for the last 30 days: sends, opens, clicks, bounces, unsubscribes, and complaints.`
- Report campaign progress to your team
    
    `Give me a status summary of my campaigns, showing how many are planned, in progress, and completed.`

- **[Use AIforce Skills in Claude and ChatGPT](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_prompts_mcn_aiforce_skills.htm&release=264.0.0&type=5)**  
    If your company uses the Salesforce plugin in Claude or ChatGPT, you can use marketing skills to interact with Marketing Cloud Next. A skill is a packaged, step-by-step playbook that your AI agent follows for a marketing task.

#### See Also

- [Use AIforce Skills in Claude and ChatGPT](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_prompts_mcn_aiforce_skills.htm&release=264.0.0&type=5 "If your company uses the Salesforce plugin in Claude or ChatGPT, you can use marketing skills to interact with Marketing Cloud Next. A skill is a packaged, step-by-step playbook that your AI agent follows for a marketing task.")
- [_Salesforce Help_: Getting Started with Marketing Cloud Next Setup](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_overview.htm&language=en_US)
- [_Salesforce Help_: Use Segments](https://help.salesforce.com/s/articleView?id=mktg.mktg_audiences_segments.htm&language=en_US)
- [_Salesforce Help_: Measure Success](https://help.salesforce.com/s/articleView?id=mktg.mktg_reporting.htm&language=en_US)
- [_Salesforce Developers_: Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [_Salesforce Developers_: Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)