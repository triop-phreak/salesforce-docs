---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d35f4bbf9fd8fc26aedc67b59e3351df45d630f78dd215b2d3f64294acbb3ea
title: Split Line Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_split_line_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_split_line_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a06d5b3d5c210a85d1abfb196da4f897754f66c7ab494d44d8cf9ced263c5ff
description: Power Update also includes the ability to split one line item with a quantity greater than one into multiple line items. The StrictSplitModeEnabled custom setting controls how items can be split.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Split Line Items

Power Update also includes the ability to split one line item with a quantity greater than one into multiple line items. The StrictSplitModeEnabled custom setting controls how items can be split.

To split a line item into multiple line items:

1. Go to the review cart for an opportunity, order, or quote.
2. In the Records panel, select the line item to split.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    The line item quantity must be greater than one.
3. In the Edit panel, click the Split tab.
    
    ![On the Split tab, 'No. of Records to Split into' is set to 2.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_powerupdate_editpanel_split.jpg)
4. Enter the number of records to split the line item into.
5. Click **Split**.
6. Click one of the following buttons:
    
    - Click the **Exit** button to close the Power Update page. If any values were changed, they remain changed, but Power Update does not recalculate prices.
    - Click the **Exit & Validate** button to close the power Update page and update the prices based on the changes.