---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88ecdda8b4e155341a24cf7d10ec9517d58685d65832a769af42402834b82dfa
title: Salesforce AI Skill for Data Detect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c79bab2a997bf2fcd5a303a0c98f77098c43a7b083153ba11628c8221280aeb
description: Use the data-detect-connect-api skill to find sensitive data in your org. Create one-time or scheduled scan policies for CRM and Data 360 objects. Choose the sensitive categories to look for, such as email addresses, credit card numbers, and Social Security numbers, and add custom patterns for company-specific data. Then run a scan, track its progress, and see which objects and fields contain sensitive data, with counts by category. You can also export the results as a CSV report.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Salesforce AI Skill for Data Detect

Use the data-detect-connect-api skill to find sensitive data in your org. Create one-time or scheduled scan policies for CRM and Data 360 objects. Choose the sensitive categories to look for, such as email addresses, credit card numbers, and Social Security numbers, and add custom patterns for company-specific data. Then run a scan, track its progress, and see which objects and fields contain sensitive data, with counts by category. You can also export the results as a CSV report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

The data-detect-connect-api skill is accessed through the Headless 360 MCP Server — it isn’t a separately hosted MCP server. This recipe exposes Data Detect policy management capabilities to AI agents: create a one-time or recurring scan policy, update the scanned objects, and update the patterns or categories to scan for.

Sample Prompts:

- "Scan my Accounts and Contacts for credit card numbers and Social Security numbers."
- "Set up a monthly scan of my Leads for email addresses and phone numbers."
- "Add a pattern to my scan policy that detects our employee IDs, which look like EMP-123456."
- "Is my Data Detect scan done yet?"
- "Which fields in Contact contain sensitive data, and what kinds?"
- "Download the results of my last scan as a CSV."

## Prerequisites

- **API version**: v68.0 and later
- **Salesforce Shield** or **Data Detect** license enabled in your org
- Permissions:
    - **Manage user access to Data Detect feature** permission enabled
    - Object-level and field-level security applies to all operations

For setup instructions, see [Set Up Your Org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html).

## Server URL

The Data Detect skill is accessed through the Headless 360 MCP Server.

- **Production:** `https://api.salesforce.com/platform/mcp/v1/platform/headless-360`
- **Sandbox/Scratch:** `https://api.salesforce.com/platform/mcp/v1/sandbox/platform/headless-360`

Use the Headless 360 server's **Discover** tool to find Data Detect operations at runtime.

## Activate the Headless 360 Server

- From Setup, in the Quick Find box, enter `MCP Servers`, and then select **MCP Servers**.
- Find **headless-360** in the list of servers.
- Click **Activate**.

Once activated, user the server's **Discover** tool to find Data Detect operations

.

## What the Skill Can Do

View or Create Scan Policies

- List all Data Detect policies in the org.
- View a policy's full setup: its objects and fields, sensitive categories, custom patterns, scan window, and schedule.
- Create a one-time policy, either:
    - An org scan, with a start and end date. It only scans records last modified in that window.
    - a Data 360 scan, with no window.
- Create a scheduled policy: an org scan that runs weekly, monthly, or yearly on a day you choose.

Update a Scan Policy

- List the objects you can add, limited to objects you have access to.
- Add objects. Each one is scanned on all of its eligible fields.
- List every sensitive category the org recognizes, such as Email Address, Phone Number, Social Security Number, Credit Card, IP Address, URL, US, Address, and IBAN Number.
- Add, remove, or replace a policy's sensitive categories.
- Add or update custom regex patterns for company-specific data, like employee IDs or account numbers.

Run a Scan Policy

- Run a policy's scan.
- Track it to completion: overall status and progress for each object.
- List all past and current scans in the org.

View and Download Results

- Review totals: records scanned, records with sensitive data, and findings broken down by category and by object.
- Which objects and fields have sensitive data findings.
- Sensitive data finding counts for one object, or one field, broken down by category.
- Generate a CSV report of the results, delivered as a download link.