---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7667f070981c8167e2c53e9a4683a4e66754ec5cb95cf4e0773450535d1c7d32
title: Set Field-Level Security to Analytics Integration User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_analytics_advanced_data_model_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_analytics_advanced_data_model_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f47390af582ca2c1eacc97db6285e98fc86de8cea6f8782e93a8f8eb03755e05
description: Give the Analytics Integration users access to all the fields that are used in the app.
products:
  - Consumer Goods
release: "264"
---
# Set Field-Level Security to Analytics Integration User

Give the Analytics Integration users access to all the fields that are used in the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

Follow the steps to set up [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US) to enable the Analytics Integration users to view all the fields used in the app.

1. From Setup, in the Quick Find box, enter the name of the object whose field-level security you want to edit.
2. Select the object, and then select **Fields & Relationships**.
3. Select the field that you want to edit, and then select **Set Field-Level Security**.
4. For the Analytics Cloud Integration User profile, select **Visible**, and then save your changes.
5. Repeat these steps for all of the fields on all of the objects that the app uses.