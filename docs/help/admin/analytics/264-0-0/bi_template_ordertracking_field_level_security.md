---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39a28588de81639a8bd7b41b7daf0f58be2a18f8e2b01f6dfbfc2930edef0d0b
title: Set Field-Level Security to Analytics Integration User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_ordertracking_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_ordertracking_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 894ba3669de08354112741e0de21a1c4cf95481b83c8d25e23d812651a58722e
description: Before you create the Analytics for Communications - Order Tracking app, make sure that the Analytics Cloud Integration User profile has access to all of the fields that the app uses.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Field-Level Security to Analytics Integration User

Before you create the Analytics for Communications - Order Tracking app, make sure that the Analytics Cloud Integration User profile has access to all of the fields that the app uses.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where B2B Communications Cloud is enabled</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter the name of the object whose field-level security you want to edit.
2. Select the object, and then select **Fields & Relationships**.
3. Select the field that you want to edit, and then select **Set Field-Level Security**.
4. For the Analytics Cloud Integration User profile, select **Visible**, and then save your changes.
5. Repeat these steps for all of the fields on all of the objects that the app uses.