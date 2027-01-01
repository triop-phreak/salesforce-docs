---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3f890301e1be20f58cd8978e498719bb907cb7578bc8ee2894684f32e6fd915
title: Build Sales Engagement Cadences Conversationally with Salesforce in Claude
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_hvs_cadences_in_claude.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_hvs_cadences_in_claude.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 724caed8051b222a9b2da40ba2ead67186caf19074579134edc394b6db1649db
description: Create and manage Sales Engagement cadences by describing them in plain language in Claude. Claude drafts the full cadence, including steps, timing, templates, and exit rules, and saves it to Salesforce only after you approve it.
products:
  - Cross Cloud
release: "264"
---
# Build Sales Engagement Cadences Conversationally with Salesforce in Claude

Create and manage Sales Engagement cadences by describing them in plain language in Claude. Claude drafts the full cadence, including steps, timing, templates, and exit rules, and saves it to Salesforce only after you approve it.

**Where:** This change is available with Salesforce in Claude and Sales Engagement in Enterprise, Performance, and Unlimited editions.

**When:** This change is available starting December 15, 2026.

**Why:** Instead of arranging steps in Cadence Builder, describe the cadence you need, such as Build me a win-back cadence for leads who’ve gone quiet. Before building, Claude checks for an existing cadence that does the same job. New cadences are modeled on your existing cadences that already have prospects enrolled. Claude reuses your email templates and call scripts when they’re a good match. You can also use Claude to activate, pause, or resume cadences, enroll or remove prospects, and set up automatic enrollment with a record-triggered flow.

**How:** In Claude, describe the cadence that you want. Review the proposed cadence in the Sales Engagement Library, which shows each step, the template copy, and the branch logic. Approve the cadence or ask for changes. Claude saves new cadences in Draft status, so nothing is sent to prospects until you activate the cadence. Every change to Salesforce requires your approval.

These limitations apply.

- Wait steps aren’t supported. To edit a cadence that contains a Wait step, use Cadence Builder.
- Only Lightning email templates can be attached to cadence steps.
- Branches and exit rules based on call outcomes require call disposition categories. LinkedIn steps require the LinkedIn Sales Navigator integration. A/B tests require Template Testing. Auto-send emails require auto-send to be turned on and an active Lightning template in a shared folder.