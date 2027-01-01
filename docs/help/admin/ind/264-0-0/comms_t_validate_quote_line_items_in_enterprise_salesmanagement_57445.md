---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd0116b322e777dc7e191747984ca6b0cb79cdfd755dab43f625683d7562514a
title: Validate Quote Line Items or Order Line Items in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_validate_quote_line_items_in_enterprise_salesmanagement_57445.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_validate_quote_line_items_in_enterprise_salesmanagement_57445.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d84919499fa2363453572786adfd28f636ec8522591c443579b1f67f649888a6
description: Use the Validate button on the Summary page to check if any of the selected line items has a product for which the Location Dependent option is selected. If any of the selected line items are location dependent, the Validate button checks if a connection date is provided for those line items.
products:
  - Communications
release: "264"
---
# Validate Quote Line Items or Order Line Items in Enterprise Sales Management (Managed Package)

Use the **Validate** button on the Summary page to check if any of the selected line items has a product for which the **Location Dependent** option is selected. If any of the selected line items are location dependent, the **Validate** button checks if a connection date is provided for those line items.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Running validation is useful to ensure that all the required input is provided in the enterprise quote or enterprise order before proceeding to create final orders. You can extend the default validation functionality by creating custom Integration Procedures that are relevant to your product models and your business requirements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

The validation status of line items isn't a gating factor for order creation. You can create final orders even if the quote line items or order line items don't contain all the information required for validation to succeed.

The **Validate** button is enabled when you select one or more quote line items or order line items. After you validate the selected line items, select the **Status** option in **Displaying** to view the validation status of all the line items.

1. In the enterprise quote or enterprise order, go to the Summary page.
2. Select the line items that you want to update.
3. Click **Validate**.
4. When validation completes, in **Displaying**, select **Status** to view the validation status of each line item. If necessary, enter the connect date for line items where it’s missing, then run validation again.

- For line items where validation succeeded, the **Validated** column shows a check mark.
- For line items where validation failed, the **Validated** column shows a warning symbol.