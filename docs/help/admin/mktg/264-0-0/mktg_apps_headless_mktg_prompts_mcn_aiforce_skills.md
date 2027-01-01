---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b5b271d1573aed27830ee3b730abb42955630ed53c35d44402f0cd599d0065f
title: Use AIforce Skills in Claude and ChatGPT
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_headless_mktg_prompts_mcn_aiforce_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_prompts_mcn_aiforce_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17eae80b3912031a0f28a586e02e95d691a9ee8e4ea6d457d90ddf3ef2d92d29
description: If your company uses the Salesforce plugin in Claude or ChatGPT, you can use marketing skills to interact with Marketing Cloud Next. A skill is a packaged, step-by-step playbook that your AI agent follows for a marketing task.
products:
  - Marketing
release: "264"
---
# Use AIforce Skills in Claude and ChatGPT

If your company uses the Salesforce plugin in Claude or ChatGPT, you can use marketing skills to interact with Marketing Cloud Next. A skill is a packaged, step-by-step playbook that your AI agent follows for a marketing task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong> and <strong>Unlimited</strong> editions with access to Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> edition.</td></tr></tbody></table>

Each skill has defined tasks, giving you more consistent results with less prompting. Skills run through the Headless 360 MCP Server connection.

The available skills depend on the plugin version that your admin installs. See [Connect Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_up_salesforce_in_claude.htm&type=5&language=en_US).

Your admin installs the plugin and sets the approval policy for changes. For best results, set the dispatch tool to **Needs approval**. For setup steps, see [Connect Your AI App to Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_connect_agents.htm&release=264.0.0&type=5 "Connect your preferred AI interface to your Marketing Cloud account through a Model Context Protocol (MCP) server. An MCP server is a standardized way of connecting an AI agent to a platform such as Salesforce. It translates natural language into commands that run on the connected platform.") and [Set Up Other Salesforce Agents](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_configure_other_agents.htm&release=264.0.0&type=5 "Marketing Cloud ships with purpose-built agents that you can run headlessly. Turn on the agents that are relevant to your work."). To see which ChatGPT plans support the plugin, check with your admin.

## Use Marketing Skills

Both Claude and ChatGPT try to determine the appropriate skill to use based on the context of your request. Use natural language in your request, and your AI agent determines which skills best meet your request.

You don't have to name a skill in your request. To make sure that the agent selects the correct skill, name it explicitly.

- To specify a skill in Claude, enter `/` followed by the skill name and a description of what you want to do. For example, enter this prompt: `/campaign-performance Summarize my email results for the last 30 days.`
- To specify a skill in ChatGPT, name the skill in your request. For example, enter this prompt: `Use the campaign-performance skill to summarize my email results for the last 30 days.`

## Campaign Execution Prompts

Use these skills to plan, run, and monitor your campaigns.

- Use the `marketing-daily` skill to identify items that need your attention. Items in the briefing can include flows that produced an error, campaigns due this week, briefs awaiting review, and deliverability problems. This skill is read-only.
    
    `Which marketing items need my attention today?`
- Use the `campaign-calendar` skill to see everything scheduled on one marketing calendar. The calendar includes campaign launches, scheduled email sends, scheduled marketing flows, and channel or audience collisions. This skill is read-only.
    
    `Does my spring sale launch collide with anything on the calendar?`
- Use the `campaign-pulse` skill to check the health of your live campaigns. The response ranks each campaign as Healthy, Stale, or Broken and suggests a fix for unhealthy campaigns. The check covers delivery, marketing flows, data freshness, and Marketing Intelligence spend pacing. This skill is read-only.
    
    `Is anything wrong with my live campaigns right now?`
- Use the `campaign-performance` skill to find out how a finished campaign performed. Results include performance against goal and benchmark, the top drivers, at-risk customer groups, and a readout you can share. This skill is read-only.
    
    `How did my fall email campaign perform?`
- Use the `campaign-plan` skill to plan a campaign from a plain-language request and check that it's ready to launch. The check includes audience, brief, timeline, conflicts, and a go or no-go verdict. This skill creates or drafts content.
    
    `Plan a holiday campaign for my loyalty members.`
- Use the `agentic-campaign-build` skill to start from a goal and create a goal-based agentic campaign draft. The draft includes email or SMS channels, audience, content, budget, and dates. The skill requests approval only after you confirm. This skill creates or drafts content.
    
    `Create an agentic campaign to get 400 email clicks from new subscribers in April.`

## Content and Flow Generation Prompts

Use these skills to find, draft, personalize, and validate content, and to build marketing flows.

- Use the `content-source` skill to find existing content to reuse before you make something new. Results can include emails, templates, landing pages, images, and mobile messages, ranked by fit. For emails and mobile messages, you can also rank results by send performance on request. This skill is read-only.
    
    `What existing assets can I reuse for my back-to-school campaign?`
- Use the `content-draft` skill to draft campaign content from a brief and your brand voice. Content can include emails, mobile messages, landing pages, sign-up forms, and preference centers. This skill creates or drafts content.
    
    `Write a launch email for my new trail shoe.`
- Use the `content-personalize` skill to personalize an existing draft for each customer. Personalization includes merge fields with fallbacks, conditional blocks, and lookups from customer profiles and CRM records. This skill creates or drafts content.
    
    `Personalize my welcome email with each customer's first name and city.`
- Use the `content-validate` skill to check content before it goes out. The skill returns a Go, Caution, or No-go verdict. Checks include links, merge fields, accessibility, brand and compliance, and sender setup. This skill is read-only.
    
    `Is my spring sale email ready to send? Check links, accessibility, and sender.`
- Use the `marketing-flow-build` skill to build or edit a marketing flow as a draft. Flows can include an entry audience, messages, waits, decisions, and A/B paths. The skill lists any step errors. This skill creates or drafts content.
    
    `Build a welcome flow with an email, a 3-day wait, then an SMS.`

## Segmentation and Data Prompts

Use these skills to explore and build audiences, lists, calculated insights, and marketing data.

- Use the `segment-build` skill to explore or build Data 360 audiences. You can see which segments exist, their size and freshness, and the overlap between two segments. You can also create a segment from a plain-language description. This skill creates or drafts content.
    
    `Build a segment of customers who bought in the last 90 days.`
- Use the `actionable-list-build` skill to review or build Lead and Contact lists. You can see who is on a list, create a list from record IDs, emails, or criteria, and see members added or removed. This skill creates or drafts content.
    
    `Build a list of webinar attendees from these emails.`
- Use the `calculated-insight-build` skill to understand, run, or build Data 360 calculated insights. You can see what an insight measures, whether it's stale, and where it's used. You can also check a new insight on real data. This skill creates or drafts content.
    
    `Build a calculated insight for customer lifetime value.`
- Use the `marketing-object-build` skill to see which data fields you can use in content or to set up campaign data. You can see field types, fill rates on custom objects, new marketing objects, fields on custom objects, and rows loaded from a file. This skill creates or drafts content.
    
    `Which fields on my event registrations object can I use in an email?`

#### See Also

- [Use Headless Marketing with Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_prompts_mcn.htm&release=264.0.0&type=5 "Use natural-language requests in your AI app to plan, build, run, and measure Marketing Cloud Next campaigns. Describe what you want to do or know.")
- [_Salesforce Help_: AI Partners](https://help.salesforce.com/s/articleView?id=platform.aif_ai_partners.htm&language=en_US)