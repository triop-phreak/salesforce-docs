---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1171292200cd04949edffdb6eb10e03ff920bd6db31d352d3b0bc363535aac1
title: Connected Accounts for Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_system_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_system_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 419d195082bb7e65beb097bfd06af7beb5c07933711e35b0d2535d62508d3c2a
description: Before you set up Einstein Activity Capture, confirm that your Google or Microsoft® accounts are compatible.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Connected Accounts for Einstein Activity Capture

Before you set up Einstein Activity Capture, confirm that your Google or Microsoft® accounts are compatible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

All connection methods use the OAuth 2.0 protocol to authorize data retrieval from users' email service.

## Google

The user-level and Marketplace App connection methods are available for companies working from Google Workspace. Einstein Activity Capture supports the Basic, Business, and Enterprise editions of Google Workspace.

## Microsoft Office 365

Application-level, Role-based access control (RBAC) level, or user-level connection methods are available for companies working with Microsoft Office 365. Before you connect Microsoft Office 365 to Salesforce, work with your Azure admin to enable Microsoft Graph.

Microsoft is retiring Exchange Web Services (EWS) for Microsoft Office 365 in October 2026. Microsoft Graph API replaces EWS. Starting Spring ’26, Einstein Activity Capture configured to use Microsoft Office 365 is automatically authenticated by using Microsoft Graph. If you set up Einstein Activity Capture to use Microsoft Office 365 before Spring ’26, upgrade to Microsoft Graph by October 1, 2026 to avoid service disruption.

Einstein Activity Capture only supports Office 365 tenants hosted on Microsoft Azure global infrastructure clouds. Azure national and government clouds aren’t supported.

## Microsoft Exchange 2019, 2016, or 2013

User-level or service account connection methods are available for companies working from Microsoft Exchange 2019, 2016, or 2013.

Before you connect Exchange to Salesforce, work with your Exchange admin to enable Exchange Web Services (EWS) on an SSL connection and [allow the necessary network access](https://help.salesforce.com/s/articleView?id=sales.aac_setup_allow_access.htm&release=264.0.0&type=5 "When setting up Einstein Activity Capture with a Microsoft Exchange on-premises server (2019, 2016, or 2013) or Microsoft Office 365, make sure that you allow the necessary network access."). Make sure that your server supports Basic Authentication requests.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Hybrid deployments aren’t supported.

#### See Also

- [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&release=264.0.0&type=5 "Eliminate manual data entry and transform a list of engagements into action. Einstein Activity Capture syncs your Microsoft or Google account with Salesforce, linking email and calendar activities to the relevant contacts, leads, and opportunities. Einstein Activity Capture gives your team and AI agents the critical context needed to make their next move.")
- [Set Up Einstein Activity Capture for Your Team](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&release=264.0.0&type=5 "Get your sales reps up and running with Einstein Activity Capture. Give users access to Einstein Activity Capture. Connect your company’s email and calendar application to Salesforce, and create a configuration that controls how data moves between applications. Define settings such as which data to exclude and how activities are shared. When you’re done configuring Einstein Activity Capture, your users have some setup to do, too.")
- [Microsoft Graph Authentication in Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.eac_graph_migration.htm&release=264.0.0&type=5 "Starting Spring ’26, Einstein Activity Capture configured to use Microsoft Office 365 is automatically authenticated by using Microsoft Graph. If you set up Einstein Activity Capture to use Microsoft Office 365 before Spring ’26, upgrade to Microsoft Graph by October 1, 2026 to avoid service disruption.")
- [Connect Email and Calendar Accounts to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_connection_parent.htm&release=264.0.0&type=5 "Before Einstein Activity Capture can access users’ email and calendar data, connect Salesforce to your email account. The choices of how to connect and authenticate users depend on which email and calendar application you use.")