---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 552ab2666a8b9993212236918e92c41ceccd6e061ed1d76138ca1893d5030176
title: Initiate and Monitor Dunning Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_initiate_dunning_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_initiate_dunning_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f85305f543ce8473289472051141af6d0a58cddabf072001da3a239154e60323
description: With the dunning orchestration solution set up and enabled on the Billing Settings page, you can initiate automated dunning on your collection plans.
products:
  - Revenue Cloud
release: "264"
---
# Initiate and Monitor Dunning Orchestration

With the dunning orchestration solution set up and enabled on the Billing Settings page, you can initiate automated dunning on your collection plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

1. Create a collection plan and add the required collection plan items.
2. Make sure that the collection plan has the due date, risk profile, accurate contact information, and includes at least one fulfillment workspace with usage type as Billing.
3. On the collection plan record, click **Initiate Dunning Orchestration**.
    
    This action creates an orchestration plan with an In Progress status and triggers an automated task. The customer receives an email notification detailing their upcoming invoices.

When you initiate dunning orchestration, the orchestration plan shows the status of each step based on the collection plan’s milestones. You can check which steps are in waiting status before the due date or when the next milestone is reached. You can also check whether reminder emails have been sent to the customers, and if any manual escalation task has been assigned.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If the Initiate Dunning Orchestration quick action button isn’t available, add it by editing the Collection Plan object’s page layout.