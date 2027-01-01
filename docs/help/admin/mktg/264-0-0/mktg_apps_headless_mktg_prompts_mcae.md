---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c85db8574b2685aabb53de064d9afc43f521de39e20bfe82954202813b5425b2
title: Use Headless Marketing with Marketing Cloud Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_headless_mktg_prompts_mcae.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_prompts_mcae.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b8a14e39e69a77c5d8e6b33df739fdb3081644904fc86950fd248c035167b35
description: Use AI tools to explore prospects, review engagement activity, and work with supported Account Engagement data through natural-language requests.
products:
  - Marketing
release: "264"
---
# Use Headless Marketing with Marketing Cloud Account Engagement

Use AI tools to explore prospects, review engagement activity, and work with supported Account Engagement data through natural-language requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Account Engagement editions with Account Engagement API access.</td></tr></tbody></table>

The Account Engagement MCP Server connects an AI client to your business unit. It uses your signed-in Salesforce user and existing Account Engagement permissions. You can query prospects and visitor activities, review campaign records, import prospects, export data, and connect an Account Engagement campaign to an existing Salesforce campaign.

## Scenario

You're a B2B marketer preparing a follow-up after a webinar. You want to review recently created prospects, understand page views and form submissions, and check your existing campaigns. Sometimes you export prospect data for analysis, import an approved prospect list, or connect an Account Engagement campaign to a Salesforce campaign. Instead of navigating several pages in a UI, you ask an AI client to summarize the data and explain proposed changes before you approve them.

## Requirements

- An Account Engagement business unit in an edition with API access.
- A signed-in Salesforce user mapped to an Account Engagement user with API access and the permissions required for each tool.
- A Salesforce External Client App configured for OAuth authorization code flow with Proof Key for Code Exchange (PKCE), plus the 18-character Account Engagement Business Unit ID. An admin can perform the initial setup.
- An AI agent, such as Claude Code, connected to the Account Engagement MCP Server.

## Suggested Technology and Experience

Recommended for B2B marketers who are comfortable asking questions in plain language. The initial setup requires an admin-configured External Client App. After connecting, you can interact with Account Engagement data by using natural-language prompts.

## Agentic Tips

- Start with read-only questions. Ask the AI client to explain which records, fields, filters, and date ranges it used.
- For large datasets, use a supported export instead of assuming a prospect query returns every matching record.
- Before you import prospects or connect campaigns, ask the AI client to explain the proposed action, show a preview, and wait for your approval.
- Results depend on the signed-in user's permissions and the selected Account Engagement business unit. Use the appropriate business unit connection for each task.
- Never paste passwords, OAuth tokens, or client secrets into a prompt. Follow your company's policies when sharing prospect data with an AI client.

## Suggested Prompts

Describe your task in your own words, or use these examples as a starting point. Test these prompts in a pre-production environment before you use them in production.

## Plan Campaigns

Use this prompt in the planning phase to understand your ongoing campaigns.

- Review existing campaigns
    
    `List the Account Engagement campaigns in this business unit. Show their names, IDs, and connected Salesforce campaign IDs, if available. Don't make changes.`

## Analyze and Manage Audiences

Use these prompts when planning a campaign to understand existing prospects and onboard new prospect data.

- Find newly created prospects
    
    `Show the 20 most recent prospects created in the last 7 days. Include their IDs, email addresses, and creation dates.`
- Explore available custom fields
    
    `List the available prospect custom fields and their API names so I can see which fields I can use in a query. Don't make changes.`
- Import approved prospect data
    
    `I have an approved CSV of prospect updates. Explain the import steps, show me how you'd match the fields, and wait for my approval before submitting records.`

## Configure Campaigns

Use this prompt to connect an Account Engagement campaign to a Salesforce campaign.

- Connect existing campaigns
    
    `Explain how you would connect Account Engagement campaign [MCAE_CAMPAIGN_ID] to Salesforce campaign [SALESFORCE_CAMPAIGN_ID]. Ask for confirmation before making the change.`

## Monitor Interactions and Measure Outcomes

Use these prompts to review engagement and interaction data.

- Review recent visitor engagement
    
    `Show the 50 most recent visitor activities from the past 7 days and summarize the activity types you find.`
- Understand a prospect's interactions
    
    `For prospect ID [PROSPECT_ID], list visitor activities from the past 30 days in date order and summarize the interactions.`

## Manage Data

Use this prompt to prepare an export of prospects in your account.

- Prepare a prospect export
    
    `I need to export prospects updated in the last 30 days. Show the fields and filters you would use, and ask me to confirm before you create the export.`