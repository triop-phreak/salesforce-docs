---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc08208996f1a16f462d79fadb96aa0667217146f7cc61c5c0167a5ca7e3ffc2
title: Assign Analytics for Consumer Goods User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_analytics_assignuser.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_assignuser.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8e0e1822158a2ba22e76b6a0fd84ebdebc64f0780cecf0c447e4900ec10a182
description: Enable users to view the Analytics for Consumer Goods app by assigning the relevant permissions.
products:
  - Consumer Goods
release: "264"
---
# Assign Analytics for Consumer Goods User Permissions

Enable users to view the Analytics for Consumer Goods app by assigning the relevant permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

1. From Setup, enter Users in the Quick Find box, and then select **Users**.
2. Click the name of a user who requires access to Consumer Goods Analytics.
3. Click **Permission Set Assignments**, and then click **Edit Assignments**.
4. Assign the user necessary user permissions.
    
    - Select the **RI for CG User** permission set, if you’re using Consumer Goods Cloud Intelligence add-on.
    
    - Select the **CG Analytics User** and **CRM Analytics Plus User** permission sets, if you’re using CRM Analytics for Consumer Goods Cloud add-on.
5. Click **Add**, and then click **Save**.
6. Repeat Steps 2–5 for all users who view the Analytics for Consumer Goods app.