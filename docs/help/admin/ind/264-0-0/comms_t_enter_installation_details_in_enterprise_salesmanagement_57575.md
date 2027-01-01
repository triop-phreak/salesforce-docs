---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cf6ec47dc3aa7aa6b9ac8bbc96551d8bfa9628a36a4359f46bb374fa7035805
title: Enter Installation Details in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_enter_installation_details_in_enterprise_salesmanagement_57575.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_enter_installation_details_in_enterprise_salesmanagement_57575.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d310ab6f37127f542f59f6d3d9e8a223aae04d37560c3151a8e9ba278dcb41b
description: The Installation option in the Displaying list on the Summary page allows you to update the Connect Date for products that require a connection date.
products:
  - Communications
release: "264"
---
# Enter Installation Details in Enterprise Sales Management (Managed Package)

The **Installation** option in the **Displaying** list on the Summary page allows you to update the **Connect Date** for products that require a connection date.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Update a single quote line item or order line item by clicking directly in the field to edit it. Alternatively, you can select multiple quote line items or order line items and enter the date for all of the quote line items or order line items, including child items, if any, by clicking **Enrich Quote** or **Enrich Order**.

By default, the **Connect Date** column is shown on the Summary page when **Displaying** is set to **All** or when **Displaying** is set to **Installation**. To customize which display option shows this column, see [Customize the Fields Associated with a Display Option](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_enrich_quote_options_57749.htm&release=264.0.0&type=5 "Customize the enterprise quote and enterprise order enrichment options to suit your business needs. .").

To enter a date in the **Connect Date** column:

1. For an enterprise quote or enterprise order, go to the Summary page.
2. In Displaying, select **Installation** or **All**.
3. To perform an inline edit of a single line item:
    1. Go to the line item that you want to update. In **Connect Date**, click the edit icon.
    2. Select the date that you want.
    3. Click outside the field to save your change.
4. To update multiple line items with the same date:
    1. Select the line items that you want to update.
    2. In **Displaying**, select **Installation**.
    3. Click **Enrich Quote** or **Enrich Order.**
    4. In **Connect Date**, select the date that you want.
    5. Click **Save**.
    6. Click **Close** or **Close & Refresh**.