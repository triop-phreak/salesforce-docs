---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9943fac8128f28f37c5d3b564dae1e90e3a3dbf295f075074599321508375b81
title: Set Field-Level Security to Analytics Integration User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_revenuemanagement_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_revenuemanagement_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fc3752a142c5173caebbeb8c5603ecbd941b5519ec8edec9f55d7db8b68ae3b
description: Give the Analytics Integration users access to all the fields that are used in the app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Field-Level Security to Analytics Integration User

Give the Analytics Integration users access to all the fields that are used in the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition and for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Follow these steps to set up Salesforce field-level security and enable the Analytics Integration users to view all the fields used in the app.

1. From Setup, in the Quick Find box, enter the name of the object whose field-level security you want to edit.
2. Select the object, and then select **Fields & Relationships**.
3. Select the field that you want to edit, and then select **Set Field-Level Security**.
4. For the Analytics Cloud Integration User profile, select **Visible**, and then save your changes.
5. Repeat these steps for all of the fields on all of the objects that the app uses.