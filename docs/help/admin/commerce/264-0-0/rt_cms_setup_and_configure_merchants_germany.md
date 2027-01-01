---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 842415cc73030e515cb46cbba4cc0cee87e19edb58986bb636c66a48d50e3a2a
title: Set Up and Configure Merchants - Germany
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_setup_and_configure_merchants_germany.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_setup_and_configure_merchants_germany.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec8e8f73405f8dabfd1382f30dbc66ea2648e56c49bf842b3d8b248b5941308e
description: Merchants in Germany can configure fiscal settings in Point of Sale CMS to turn on fiscalization.
products:
  - Commerce
release: "264"
---
# Set Up and Configure Merchants - Germany

Merchants in Germany can configure fiscal settings in Point of Sale CMS to turn on fiscalization.

Initial merchant setup on EFSTA will be performed by the Point of Sale team, and merchant users will be able to log in to the EFSTA portal. Merchants will be able to access their reports on the portal.

## Configuration Process - Point of Sale CMS Settings

Point of Sale CMS groups fiscalization settings in one place. The navigation path you use depends on whether you’re setting up fiscalization for the first time.

1. For new merchants, go to **Integrations > Fiscalization** and create a configuration. If you can’t create a configuration, switch to a merchant region that supports fiscalization. For example, a U.S. merchant region that doesn’t support fiscalization won’t allow you to create one.
2. For legacy merchants, go to **Store Management > Store Settings > Fiscal.**
    1. Expand All and enable/configure these settings:
        
        Enabling Fiscalization
        
        Tax Identifier (merchant tax ID).

## Print Receipt Configuration

For printing the Fiscal QR code on printed receipts, add specific fiscal tags to the receipt template.

More details on the printed receipt template can be found [here](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_config.htm&release=264.0.0&type=5 "Customize Point of Sale receipt appearance to match your branding and create a consistent customer experience. Control email receipt-sharing options so that you can ensure secure and efficient delivery. Format receipt content to highlight important information and improve readability.").

- :ps\\\_fiscal\\\_label
- :ps\\\_fiscal\\\_value

![Print Receipt Confirmation Fiscal Tags](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_germany_receipt_tag_example.png)

## Email Receipt Configuration

If a merchant intends to use Point of Sale's email receipt template for printing Fiscal data on the email receipts, add specific fiscal tags to the Email receipt template.

more information on the Email receipt templates can be found [here](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_by_component.htm&release=264.0.0&type=5 "Understand the print and email tags for the content components of Point of Sale receipts and see the templates they are included in.")

- {fiscal\\\_print\\\_placeholder\\\_start}
- {fiscal\\\_print\\\_label}
- {fiscal\\\_print\\\_value}
- {fiscal\\\_print\\\_placeholder\\\_end}

![Email Receipt Configuration Tags for Germany](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_email_receipt_germany.png)