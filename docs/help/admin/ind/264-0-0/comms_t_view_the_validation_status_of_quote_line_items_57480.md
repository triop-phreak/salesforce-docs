---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d07b67b6be89485c9e6b80270a1110d360a792ac0c5bd8c99d476d5a76b58f9
title: View the Validation Status of Quote Line Items or Order Line Items (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_view_the_validation_status_of_quote_line_items_57480.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_view_the_validation_status_of_quote_line_items_57480.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b35a9e964a36232af9bf2896781b67c864057fa452037cb569b3ac05ab72c4d
description: The Status option in the Displaying list on the Summary page allows you to view the validation status of each quote line item or order line item.
products:
  - Communications
release: "264"
---
# View the Validation Status of Quote Line Items or Order Line Items (Managed Package)

The **Status** option in the **Displaying** list on the Summary page allows you to view the validation status of each quote line item or order line item.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Two columns are associated with the **Status** display option: **Validation Date** and **Validated**. These columns are associated only with the **Status** display option by default and they aren't shown in any other display option. To customize which display option shows these columns, see [Customize the Fields Associated with a Display Option](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_enrich_quote_options_57749.htm&release=264.0.0&type=5 "Customize the enterprise quote and enterprise order enrichment options to suit your business needs. .").

The values in the **Validation Date** and **Validated** columns can't be entered or updated directly during enterprise quote or enterprise order enrichment. You can update the **Validation Date** and **Validated** columns only by using the **Validate** button. See [Validate Quote Line Items in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_validate_quote_line_items_in_enterprise_salesmanagement_57445.htm&release=264.0.0&type=5 "Use the Validate button on the Summary page to check if any of the selected line items has a product for which the Location Dependent option is selected. If any of the selected line items are location dependent, the Validate button checks if a connection date is provided for those line items.").

The **Quote Enrich** or **Order Enrich** button doesn't provide any functionality when the **Status** display option is selected because this option is intended to just show you the validation status of the quote line items or order line items. See [Modify the OmniScript Associated with a Display Option](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_enrich_quote_options_57749.htm&release=264.0.0&type=5 "Customize the enterprise quote and enterprise order enrichment options to suit your business needs. .").

To view the validation status:

1. For an enterprise quote or enterprise order, go to the Summary page.
2. Select the line items for which you want to view validation status.
3. In **Displaying**, select **Status**.
4. If necessary, update the connection date for any line items where validation fails. See [Enter Installation Details in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_enter_installation_details_in_enterprise_salesmanagement_57575.htm&release=264.0.0&type=5 "The Installation option in the Displaying list on the Summary page allows you to update the Connect Date for products that require a connection date.").
5. Select the updated line items and click **Validate** to validate the line items.
6. When the validation completes, on the Summary page, in **Displaying**, select **Status** to view the updated validation status.