---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5118072fb5e6a8c964cfebb9bb9da16d68c97555ccbd97cde08cebd508469d0
title: Configure Custom Product Attributes on Point of Sale Receipts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_product_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_product_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea89d51d5d4ebb054761f873f4d6520d94c452f7d3e2c1133d4bfaf7127bf86d
description: Print custom product attributes, such as tax codes or brand names, on Point of Sale receipts.
products:
  - Commerce
release: "264"
---
# Configure Custom Product Attributes on Point of Sale Receipts

Print custom product attributes, such as tax codes or brand names, on Point of Sale receipts.

Map any product attribute, including custom fields like CustomString0, to a label that prints on customer receipts. The label prints as entered, and the app automatically replaces the attribute name with its value for each transaction.

1. In CMS, go to **Store Management** | **Store Settings**, and under Modules, select **Product**.
2. In the **Product Attributes to Include on Receipts** field, enter a comma-separated list of label:attribute name pairs, where label is the text you want printed on the receipt, and attribute name is the attribute name as it appears in your product feed.
    
    For example, enter Tax Code:CustomString0,Brand:BrandName. The receipt prints the labels Tax Code and Brand as entered. The app replaces CustomString0 and BrandName with the matching values from the product feed.
    
    ![The Product Attributes to Include on Receipts field with a sample mapping entered.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_receipts_product_attributes_field.png)
3. Save your changes.
4. To print the mapped attributes on e-receipts, go to **Layouts** | **Layout Templates** | **Email & Print Templates**, and edit a receipt template.
5. In the product section of the template, add the {ProducReceiptAttributes} tag.
6. To print the mapped attributes on printed receipts, go to **Layouts** | **Layout Templates** | **Print Receipts**, and open edit a receipt template.
7. In the product section of the template, add the :ps\_p\_receipt\_attributes tag.
8. Save your changes.

Place a test order and trigger both an e-receipt and a printed receipt. Confirm that each mapped attribute prints with its label and the correct value. For the full list of Point of Sale receipt tags, see [Comprehensive Print Tags List](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_list.htm&release=264.0.0&type=5 "Show dynamic data in your layouts by using Point of Sale print tags as placeholders. Each tag includes its description, location, receipt components, group list, and data mapping. Grouped lists output multiple data points for each tag.").

![A receipt showing custom product attributes printed with their mapped labels.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_receipts_product_attributes_result.png)

#### See Also

- [_Salesforce Help:_ Configure Receipts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts.htm&release=264.0.0&type=5 "Customize your customer's checkout experience by setting up various receipt layouts, including alterations and SKU-level gift receipts in Point of Sale. Efficiently manage invoice documents and meet specific Mexico requirements for order receipts. This flexible configuration process allows you to present essential transaction details clearly and even brand your receipts with a logo image, enhancing customer satisfaction and streamlining record-keeping.")