---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eee2e76ec066467fe353938e8efea582203510185a37f41a09167fee33429833
title: Set Up Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/assets_implement.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.assets_implement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc138cea09f1d607260e5fc01085a5c1ba29f4e7415b8d28676acef59bcfcee1
description: Use Field Service to track, maintain, and optimize assets. While products represent the items that your company sells, assets represent the specific products your customers have purchased.
products:
  - Field Service
release: "264"
---
# Set Up Assets

Use Field Service to track, maintain, and optimize assets. While products represent the items that your company sells, assets represent the specific products your customers have purchased.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

To start tracking the products you sell to customers, customize asset page layouts and permissions, create asset records, and establish relationships between assets and other records. You can also add warranty terms, define performance attributes, and integrate your asset tracking with MuleSoft.

Assets have a serial number, purchase date, and other information related to an individual sale. Depending on how your organization uses assets, they can represent competitor products that your customers have or versions of your products.

View and manage assets from the Assets tab. Depending on your page layout settings, you can also view lists of related assets on account, contact, product, and location page layouts.

You can create asset hierarchies to represent products with multiple components, and view a tree grid of an asset’s hierarchy on its detail page. On the support side, assets can be linked to cases, work orders, maintenance plans, entitlements, and contract line items, making it easy to see an asset’s history from production to retirement.

- **[Considerations for Using Assets](https://help.salesforce.com/s/articleView?id=service.assets_del.htm&release=264.0.0&type=5)**  
    If you’re working with assets, review these considerations to keep things running smoothly.
- **[Configure Asset Settings](https://help.salesforce.com/s/articleView?id=service.assets_edit.htm&release=264.0.0&type=5)**  
    Customize your page layouts and object permissions to control how your users work with assets.
- **[Create Assets](https://help.salesforce.com/s/articleView?id=service.assets_create.htm&release=264.0.0&type=5)**  
    Create assets to track products purchased by your customers.
- **[Create Asset Hierarchies](https://help.salesforce.com/s/articleView?id=service.assets_rel_hierarchical.htm&release=264.0.0&type=5)**  
    Establish parent-child relationships between assets to represent products with multiple components.
- **[Associate an Asset with Its Related Contacts](https://help.salesforce.com/s/articleView?id=service.fs_manage_asset_contact_participants.htm&release=264.0.0&type=5)**  
    Create Asset Contact Participant records to track all the contact associated with an asset in the asset’s lifecycle. For example, associate an asset with the technician who repaired it, with the finance manager who facilitated its sale, and with the sales executive who sold it. An asset can have multiple contact participants.
- **[Associate an Asset with Its Related Accounts](https://help.salesforce.com/s/articleView?id=service.fs_manage_asset_account_participants.htm&release=264.0.0&type=5)**  
    Create Asset Account Participant records to track all the accounts associated with an asset in the asset’s lifecycle. For example, an asset can be related with the supplier who supplied you the asset and the customer who bought the asset. An asset can have multiple account participants.
- **[Record Product Warranties in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_record_product_warranties.htm&release=264.0.0&type=5)**  
    Use Warranty Terms to record details of the labor, parts, expenses, and exchange options that you provide to rectify issues with products you sell or install.
- **[Manage Field Service Asset Attributes](https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib.htm&release=264.0.0&type=5)**  
    Improve asset management and help mobile workers efficiently repair and maintain assets by defining and monitoring asset attributes that represent asset health and performance. Then, define threshold monitoring based on recordset filter criteria and track threshold compliance for multiple asset attributes.
- **[Integrate Field Service Assets with MuleSoft](https://help.salesforce.com/s/articleView?id=service.fs_integrate_assets_with_mulesoft.htm&release=264.0.0&type=5)**  
    Connect, automate, and secure assets across any systems with MuleSoft.