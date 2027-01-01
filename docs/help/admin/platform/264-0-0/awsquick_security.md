---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4790616966597c4081ad9a5c583274b78db7b8845172a1307fb9325772a45282
title: Security and Data Handling for Salesforce in AWS Quick (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/awsquick_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.awsquick_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7cc9103e92d9cdc7651f52ccbf5f03fa34fcc91e5057d0202925e0ac79d395d
description: Salesforce in AWS Quick (Beta) uses the same permission model as the rest of Salesforce. AWS Quick sees only the data that your users can access, and your company's agreement with AWS governs how the data is handled after it leaves Salesforce. Keep these security and data handling considerations in mind when you set up Salesforce in AWS Quick (Beta).
products:
  - Platform
release: "264"
---
# Security and Data Handling for Salesforce in AWS Quick (Beta)

Salesforce in AWS Quick (Beta) uses the same permission model as the rest of Salesforce. AWS Quick sees only the data that your users can access, and your company's agreement with AWS governs how the data is handled after it leaves Salesforce. Keep these security and data handling considerations in mind when you set up Salesforce in AWS Quick (Beta).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires an AWS Quick Enterprise subscription</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in AWS Quick is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Permissions and Access

- Your users log in with their own Salesforce credentials. Their profile, permission sets, sharing rules, and field-level security apply to every request.
- You choose whether AWS Quick asks users to approve changes when you [set tool restrictions](https://help.salesforce.com/s/articleView?id=platform.awsquick_connect.htm&release=264.0.0&type=5 "Choose how AWS Quick handles the Salesforce tools that read and change data, including whether users approve changes."). With **Always ask**, users approve every change before it runs. With **Let users choose**, each user decides how AWS Quick handles approvals for them. To require approval of every change, choose **Always ask**. Validation rules and your users' Salesforce permissions apply either way.
- Skills can't delete records. To delete records, do it in Salesforce.
- Only users with the Salesforce in AWS Quick User permission set can connect.
- To remove a user's access, remove them from the Salesforce in AWS Quick User permission set. To remove everyone's access, turn off Salesforce in AWS Quick (Beta) in Salesforce Go or delete the connector in AWS Quick.

## Connection and Credentials

- The AWS Quick Integration external client app is in your org, so you control its policies, such as session and refresh token policies and IP restrictions.
- Keep the consumer secret private. Share it only with the person who creates the connector, and only through a secure channel.
- After your data reaches AWS through the connection, your company's agreement with AWS, not Salesforce, governs how it's handled. Confirm data-handling terms directly with AWS.