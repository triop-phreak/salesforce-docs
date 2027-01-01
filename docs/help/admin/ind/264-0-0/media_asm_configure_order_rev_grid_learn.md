---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d05cb8ae4116f7789b586313b934c105ec44105b75a2eefd2e90c6226b295904
title: Learn About Configuring Order Revision Grid for Media Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_configure_order_rev_grid_learn.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_order_rev_grid_learn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c67241d151bd9f83520e296b44ccabfe9ece4c8f5e744cb108c38cee7ed12f9
description: A decision matrix table, which determines read-only fields and actions based on input parameters, determines the nature of fields and actions on the order revision grid. The items on the grid are displayed based on the data added to ‌the decision matrix. Available custom actions on the grid are accessible to ‌users by default.
products:
  - Media
release: "264"
---
# Learn About Configuring Order Revision Grid for Media Plans

A decision matrix table, which determines read-only fields and actions based on input parameters, determines the nature of fields and actions on the order revision grid. The items on the grid are displayed based on the data added to ‌the decision matrix. Available custom actions on the grid are accessible to ‌users by default. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

The input parameters on the decision matrix are defined as follows: 

- Action: The action of the quote line item, for example, Change, or Existing. Change refers to ‌a field that you can update, and Existing refers to a field that you can’t edit.
- MediaType: The media type of the quote line item, for example, Digital, Print, or Radio.
- isPONR: Indicates whether the quote line item has reached the point of no return. This suggests that ‌you can’t edit the field.

The output fields are used to control the grid's behavior as follows:

- ReadOnlyFields: The fields that are read-only for a line item.
- ReadOnlyActions: The actions that are read-only.
- UnavailableActions: The actions that are hidden from the dropdown on the line item.

The grid configuration also includes updates to the relevant integration procedure to reflect the changes that are made to the decision matrix. When a field on the order grid is edited, its dependent fields are set to an editable state.