---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddd5c41de670108f2f8699a5b77939c2529e0ae7113dbe03cd423c55a6d754e0
title: View Shared Account Records in Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_view_account_relationship_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_view_account_relationship_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d413f140a3f633495ed590e4acab6c20a9b4c123a47160688dd2fb3ab572dc52
description: Once an account relationship data sharing rule is in effect, the shared information filters into the object list view of the account gaining access (Account From).
products:
  - Security
  - Salesforce Platform
release: "264"
---
# View Shared Account Records in Your Experience Cloud Site

Once an account relationship data sharing rule is in effect, the shared information filters into the object list view of the account gaining access (Account From).

### Required Editions

Partner Community or Customer Community Plus licenses are required to access Account Relationships and Account Relationship Data Sharing Rules.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To display this information on your partner site:

- Go to **Experience Builder** click **Navigation Menu** | **Edit Default Navigation**. Click **Add Menu Item** and enter the name of the object you are sharing, Object Type, and enter the list view you created as the default list view.

1. Create a list view for the shared object with the appropriate filters and give it a recognizable name, such as All Open Leads.
2. Go to **Experience Builder** click **Navigation Menu** | **Edit Default Navigation**. Click **Add Menu Item**.
3. Enter the name of the object you are sharing, Object Type, and enter the list view you created as the default list view.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example Before a partner account relationship was created, Cloud Kicks didn’t have access to Northern Trail Outfitters leads.

![All Open Leads list view before account relationship data sharing rule is in affect](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/ardsr_leads_before_rule.png)

Once the rule is applied, the leads that Northern Trail Outfitters shares with Cloud Kicks appear under Cloud Kicks All Leads list view.

![Leads after account relationship sharing rule is applied](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/ardsr_leads_after_rule.png)