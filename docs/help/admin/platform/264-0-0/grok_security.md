---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 945904ba9fef252c2a5b9a2fe04038046d8582175a2c566bf863e1b46305a6d7
title: Security and Data Handling for Salesforce in Grok Bot (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/grok_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.grok_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eba23f9238753ca4169222dc91d787d9224da0c675a94b69ca195150cecc2959
description: Salesforce in Grok Bot (Beta) uses the same permission model as the rest of Salesforce. Grok Bot sees only the data that your users can access, and your company's agreement with SpaceXSI governs how the data is handled after it leaves Salesforce. Keep these security and data handling considerations in mind when you set up Salesforce in Grok Bot (Beta).
products:
  - Platform
release: "264"
---
# Security and Data Handling for Salesforce in Grok Bot (Beta)

Salesforce in Grok Bot (Beta) uses the same permission model as the rest of Salesforce. Grok Bot sees only the data that your users can access, and your company's agreement with SpaceXSI governs how the data is handled after it leaves Salesforce. Keep these security and data handling considerations in mind when you set up Salesforce in Grok Bot (Beta).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Grok Bot license from SpaceXSI</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Grok Bot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Permissions and Access

- Your users log in with their own Salesforce credentials. Their profile, permission sets, sharing rules, and field-level security apply to every request.
- In Grok Bot, users choose whether each Salesforce tool is always allowed or needs their approval before it runs. To limit which tools your team can use, or to require approval before Grok Bot runs them, [set tool restrictions for your team](https://help.salesforce.com/s/articleView?id=platform.grok_connect.htm&release=264.0.0&type=5 "If you want more control, you can choose which Salesforce tools your team can use in Grok Bot and require approval before Grok Bot runs them."). Validation rules and each user's Salesforce permissions also apply.
- Skills can't delete records. To delete records, do it in Salesforce.
- Only users with the Salesforce in Grok Bot User permission set can connect.
- To remove a user's access, remove them from the Salesforce in Grok Bot User permission set. To remove everyone's access, turn off Salesforce in Grok Bot (Beta) in Salesforce Go, or remove the Salesforce connector values in Grok Bot.

## Connection and Credentials

- The SpaceXSI Grok Bot Integration external client app is in your org, so you control its policies, such as session and refresh token policies and IP restrictions.
- Keep the consumer secret private. Share it only with the person who connects Grok Bot, and only through a secure channel.
- After your data reaches SpaceXSI through the MCP connection, your company's agreement with SpaceXSI governs how SpaceXSI handles the data. Confirm data-handling terms directly with SpaceXSI.