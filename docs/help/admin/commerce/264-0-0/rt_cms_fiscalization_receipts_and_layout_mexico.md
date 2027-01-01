---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4de025c01dc60eff835d46363fc52260b96a452a83a5ae75d214a125f317f632
title: Configure Receipts and Layout - Mexico
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_receipts_and_layout_mexico.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_receipts_and_layout_mexico.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e736518546acfeb8862e5d0ed82f1248e2601dd707638cd00dd2af175317116
description: Add fiscal tags to your printed and email receipt templates so that receipts show fiscal data for Mexico. Then configure a layout that captures customer information at checkout.
products:
  - Commerce
release: "264"
---
# Configure Receipts and Layout - Mexico

Add fiscal tags to your printed and email receipt templates so that receipts show fiscal data for Mexico. Then configure a layout that captures customer information at checkout.

## Printed Receipts

To print the fiscal QR code on printed receipts, add fiscal tags to the printed receipt template. See [Receipt Layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt.htm&release=264.0.0&type=5 "Customize Point of Sale receipts to enhance customer experiences. Configure store-level print receipts and use templates for order returns. The Receipt Layout editor allows you to tailor headers, footers, and item details. Understand common challenges and best practices for clear and readable receipts, including managing returns and exchanges.").

![Fiscal tags in a printed receipt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_germany_receipt_tag_example.png)

## Email Receipts

To show fiscal data on email receipts, add these fiscal tags to the email receipt template. See [Email & Print Templates](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_email.htm&release=264.0.0&type=5 "Explore the diverse range of Point of Sale email templates designed to enhance communication efficiency. Retail professionals can quickly generate consistent and effective messages, improving customer engagement and satisfaction.").

- `{fiscal_print_placeholder_start}`
- `{fiscal_print_label}`
- `{fiscal_print_value}`
- `{fiscal_print_placeholder_end}`

![Fiscal tags in an email receipt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_email_receipt_germany.png)

## Layout

Configure a layout in CMS that captures customer information, and make it available as a cart option at checkout in the POS app.

![Cart option layout in the POS app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_cart_option_mexico.png)