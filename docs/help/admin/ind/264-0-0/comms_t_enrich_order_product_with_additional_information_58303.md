---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a72fecf723a0224fc9a27632832c7be3e74ea3c7431fb77de16af0f4af0b3500
title: Enrich Order Product with Additional Information (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_enrich_order_product_with_additional_information_58303.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_enrich_order_product_with_additional_information_58303.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 337b497171b5ae6d3e97af764a692c5a40916dc08e44df70595fcd0e0d488d7d
description: In Enterprise Sales Management, any fields on the Quote Member object can be associated with corresponding fields on the Order Products object. When you provide specific values for these fields in an enterprise quote, those values are carried forward to the Order Product object. You can also update the Sub Orders page layout to display each field as a column on the Order Products page.
products:
  - Communications
release: "264"
---
# Enrich Order Product with Additional Information (Managed Package)

In Enterprise Sales Management, any fields on the Quote Member object can be associated with corresponding fields on the Order Products object. When you provide specific values for these fields in an enterprise quote, those values are carried forward to the Order Product object. You can also update the Sub Orders page layout to display each field as a column on the Order Products page.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note Enterprise Sales Management does not currently support mapping between Order Members and Order Products.

To map fields from the Quote Member object to the Order Product object and display these fields on the Order Products page:

1. Map fields from the Quote Member object to the Order Product object using Field Mapper.
    1. In the App Launcher, go to All Items and click Field Mapper.
    2. In **Source Object**, select **Quote Member <vlocity\_cmt\_\_QuoteMember\_\_c>**.
    3. In **Destination Object**, select **Order Product<OrderItem>**.
    4. Click **Load Settings**.
    5. To add a field mapping, in **Fields Map**, click **Add**.
    6. Click **Select**.
    7. From the list of fields for the source object, select the field that you want to map and click **Save**.
    8. From the list of fields for the destination object, select the field that you want to map to.
    9. Click **Save**.
2. Update the Sub Order page layout to display the required fields.
    1. Go to **Setup**.
    2. Click **Object Manager**.
    3. In **Quick Find**, enter Order and then click **Order**.
    4. Click **Page Layouts**.
    5. Click **Sub Order (Enterprise Sales Management) Layout**.
    6. In the **Order Products** related list, click the **Properties** icon.
    7. Under **Available Fields**, select the field that you mapped in the previous step and move it to the **Selected Fields** list. Move the newly added field up or down the list to control the display sequence on the Order Products page.
    8. Click **OK**.
    9. On the Page Layout page, click **Save**.
3. Verify that the Order Products page now displays the additional field that you mapped from the Quote Member object:
    1. Go to an enterprise quote and click **Create Order** or go to an existing order that was created from an enterprise quote.
    2. Click **Order Products** in the page header.