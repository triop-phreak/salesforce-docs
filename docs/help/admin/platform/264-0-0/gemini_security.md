---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9814377209f1e52810f69b2751799992bd1bb70f03a38ab5542b940272ee8afe
title: Security, Permissions, and Data Handling for Salesforce in Google Gemini (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/gemini_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.gemini_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf14b2abcfe45378b0cd8c0926eabd194a6e490cebee1448821af36f2ce20b3e
description: Salesforce in Google Gemini (Beta) uses the same permission model as the rest of Salesforce. The Gemini agent sees only the data that each user can access, and your company's agreement with Google governs how the data is handled after it leaves Salesforce. Keep these security and data handling considerations in mind when you set up Salesforce in Google Gemini (Beta).
products:
  - Platform
release: "264"
---
# Security, Permissions, and Data Handling for Salesforce in Google Gemini (Beta)

Salesforce in Google Gemini (Beta) uses the same permission model as the rest of Salesforce. The Gemini agent sees only the data that each user can access, and your company's agreement with Google governs how the data is handled after it leaves Salesforce. Keep these security and data handling considerations in mind when you set up Salesforce in Google Gemini (Beta).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Gemini Agent edition</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Google Gemini is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Permissions and Access

- Your users log in with their own Salesforce credentials. Their profile, permission sets, sharing rules, and field-level security apply to every request.
- The Gemini agent asks users to confirm before it creates or updates a record. To limit which tools your team can use, set tool restrictions in the **Actions** tab on the connector. Validation rules and each user's Salesforce permissions also apply.
- Skills can't delete records. To delete records, do it in Salesforce.
- Only users with the Salesforce in Gemini User permission set can connect.
- To remove a user's access, remove them from the Salesforce in Gemini User permission set. To remove everyone's access, turn off Salesforce in Google Gemini (Beta) in Salesforce Go, or remove the Salesforce Headless 360 connector in Gemini.

## Connection and Credentials

- The Google Gemini Integration external client app is in your org, so you control its policies, such as session and refresh token policies and IP restrictions.
- Keep the consumer secret private. Share it only with the person who connects the Gemini agent, and only through a secure channel.
- After your data reaches Google through the MCP connection, your company's agreement with Google governs how Google handles the data. Confirm data-handling terms directly with Google.