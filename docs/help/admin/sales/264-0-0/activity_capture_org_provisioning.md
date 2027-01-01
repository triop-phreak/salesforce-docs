---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee65cc0dfeca4303b1be08fa6b5b0cfba7225785cd23d980d8da527cbcc29edf
title: Org Provisioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/activity_capture_org_provisioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.activity_capture_org_provisioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66e9bab6f1c94668b5c6c14f25a5d34b1b13d64a824314033bc84e13887de89d
description: When you turn on Einstein Activity Capture, Salesforce creates a corresponding Einstein Activity Capture service on the Activity Platform Hyperforce infrastructure.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Org Provisioning

When you turn on Einstein Activity Capture, Salesforce creates a corresponding Einstein Activity Capture service on the Activity Platform Hyperforce infrastructure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

Encrypted private keys authenticate the integration between Salesforce first-party servers, where your primary Salesforce data is stored, and Activity Platform Hyperforce infrastructure servers, where some of your Einstein Activity Capture data is stored. These keys are required when Einstein Activity Capture makes API calls to the infrastructure.

## Data Separation

Einstein Activity Capture data is logically separated. Even though it’s in the Salesforce main instance, your data is tagged to your org and isolated. Users in other orgs can’t access your captured emails. This separation is enforced by design in multitenant storage.

## Org Trust and Revocation

Admins can disconnect a user’s Einstein Activity Capture connection by removing the user from the Einstein Activity Capture configuration. Users can delete their accounts connected to Salesforce. From personal settings, in the Quick Find box, enter Connected Accounts, and then select **Email and Calendar Accounts**. Disconnecting an account revokes the token and stops data capture. Retention policies decide the retention period of the data captured.

If you suspect any compromise, such as a token leak, you can revoke the OAuth token from the email provider side, for example, through Microsoft’s admin portal or Google security settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Einstein Activity Capture automatically marks a connection as “Needs Attention” if the OAuth token is invalid or expired.