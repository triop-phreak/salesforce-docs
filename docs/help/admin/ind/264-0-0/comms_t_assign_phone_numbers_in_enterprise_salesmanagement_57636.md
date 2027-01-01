---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ca87ef1fe3122a2a06e2ad8761b2332e264cb145a1bae45b3348f7fc9f0ec52
title: Assign Phone Numbers in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_assign_phone_numbers_in_enterprise_salesmanagement_57636.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_assign_phone_numbers_in_enterprise_salesmanagement_57636.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 544f75a73794567efe90dbe13cde36a76e0798be38fada90f4d8b062e69aa9a3
description: The Number Assignment option in Displaying on the Summary page is provided as a sample implementation. This option allows you to associate a phone number in the Service Identifier column with each quote line item or order line item.
products:
  - Communications
release: "264"
---
# Assign Phone Numbers in Enterprise Sales Management (Managed Package)

The **Number Assignment** option in **Displaying** on the Summary page is provided as a sample implementation. This option allows you to associate a phone number in the **Service Identifier** column with each quote line item or order line item.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Make edits in this column to assign unique values to each line item. If you use the **Enrich Quote** or **Enrich Order** option to assign phone numbers, the same value is assigned to all the selected line items, which might not be useful for the **Service Identifier** column. However, you can customize this option to work with other fields where you want to associate the same value with multiple line items.

By default, the **Service Identifier** column is shown on the Summary page when **Displaying** is set to **All** or when **Displaying** is set to **Number Assignment**. To customize which display option shows this column, see [Customize the Fields Associated with a Display Option](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_enrich_quote_options_57749.htm&release=264.0.0&type=5 "Customize the enterprise quote and enterprise order enrichment options to suit your business needs. .").

1. In the enterprise quote or enterprise order, go to the Summary page.
2. In Displaying, select **Number Assignment** or **All**.
3. To perform an inline edit of a single line item:
    1. Go to the line item that you want to update. In **Service Identifier**, click the edit icon.
    2. Enter the phone number that you want to assign to this line item.
    3. Click outside the field to save your change.
4. To update multiple line items with the same phone number:
    1. Select the line items that you want to update.
    2. In **Displaying**, select **Number Assignment**.
    3. Click **Enrich Quote** or **Enrich Order**.
    4. In **Service Identifier**, enter the required phone number.
    5. Click **Save**.
    6. Click **Close** or **Close & Refresh**.