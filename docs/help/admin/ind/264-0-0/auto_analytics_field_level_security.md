---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 602b51d74c6a146aad8d66b258255808ddb5ee2370d0cb9e99b6fcbb61e375f0
title: Set Field-Level Security for the Analytics Integration User in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_analytics_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_analytics_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbaba084478076dda10143a2fa97e6b0ef430487b68c925e20e9bdf384d47fee
description: Before you create the Analytics for Automotive app, make sure that the Analytics Cloud Integration User profile has access to all fields in the app.
products:
  - Automotive
release: "264"
---
# Set Field-Level Security for the Analytics Integration User in Automotive Cloud

Before you create the Analytics for Automotive app, make sure that the Analytics Cloud Integration User profile has access to all fields in the app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions where Automotive Cloud is enabled</td></tr></tbody></table>

To set [field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US) for a field:

1. From Setup, in the Quick Find box, enter the name of the object whose field-level security you want to edit.
2. Select the object, and then select **Fields & Relationships**.
3. Select the field that you want to edit, and then select **Set Field-Level Security**.
4. For the Analytics Cloud Integration User profile, select **Visible**, and then save your changes.