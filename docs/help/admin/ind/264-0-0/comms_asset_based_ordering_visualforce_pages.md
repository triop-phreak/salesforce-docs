---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16c0231343da508fd9df104ee967f52f8b0c92ab23000cea686460393cd5700e
title: Asset-Based Ordering Visualforce Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_asset_based_ordering_visualforce_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_asset_based_ordering_visualforce_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b294c7d5b80ef3ddbb23780940cec9750a28a13ae0da8b9c53af66fd0f1c760
description: There are three standard Visualforce pages and six Visualforce pages based on the Vlocity Cards framework.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Asset-Based Ordering Visualforce Pages

There are three standard Visualforce pages and six Visualforce pages based on the Vlocity Cards framework.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)

Tip

Salesforce recommends using the cards-based Visualforce pages. The standard Visualforce pages only list an account's assets, individually, without any indication of product hierarchy. The cards-based Visualforce pages include product hierarchy.

Asset-based ordering uses three Visualforce pages, which appear on the Account object:

- AllAssets includes all assets for this account.
- BillingAssets includes only the assets where the billing account is the same as the parent account. That is, BillingAssets displays assets where the Asset.Billing Account = Account, where Account is the current account you are viewing.
- AssetConfiguration includes only the assets in this service location for this account.

The following cards-based Visualforce pages appear on the Account, Opportunity, Order, or Quote objects:

- All Assets (CardFramework) includes all assets for this account.
- Billed Assets (CardFramework) includes only the assets where the billing account is the same as the parent account.
- Service Assets (CardFramework) includes only the assets in this service location for this account.
- Review Order Cart readonly (CardFramework) includes all assets in this order.
- Review Opportunity Cart readonly (CardFramework) includes all assets in this opportunity.
- Review Quote Cart readonly (CardFramework) includes all assets in this quote.

To see the entire page name, you may need to hover over the page name in the object palette.

![Visualforce Pages is selected in the object palette, and the mouse-over text for the All Assets page is displayed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_objectpalette_assetcardsvfname.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

As the names imply, the Review Order Cart readonly, Review Opportunity Cart readonly, and Review Quote Cart readonly pages are read only. You cannot change the assets from these Visualforce pages.

Assets with the provisioning status deleted are not displayed on the Asset Visualforce pages.

**Service Assets Visualforce Page**

![This page has an Asset Management header and the following table columns: Asset Name, Serial Number, Quantity, Status, Provisioning Status, Recurring Total, and One Time Total.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_assetmanagementvf.jpg)

**Billing Assets Visualforce Page**

![This page has a Billing Assets header and the following table columns: Asset Name, Serial Number, Quantity, Status, Provisioning Status, Recurring Total, and One Time Total.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_billingassetsvfpage.jpg)

**All Assets Visualforce Page**

![This page has an All Assets header and the following table columns: Asset Name, Serial Number, Quantity, Status, Provisioning Status, Recurring Total, and One Time Total.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_allassetsvfpage.jpg)

**All Assets Cards-Based Visualforce Page**

![The All Assets page has a slightly different appearance in the cart, but it still has the following table columns: Asset Name, Serial Number, Quantity, Status, Provisioning Status, Recurring Total, and One Time Total. Child assets are indented and hidden unless the parent is expanded.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_allassetscardsbasedvfpage.jpg)

**Review Order Cart (Read Only) Visualforce Page**

![The Review Order Cart page a Review Assets header and the following table columns: Asset Name, Serial Number, Quantity, Status, Provisioning Status, Recurring Total, and One Time Total. Child assets are indented and hidden unless the parent is expanded.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_reviewordercartreadonlyvfpage.jpg)

By default, the service account and billing account are the same as the asset's account. However, accounts can be related to one another, so the billing account and service account may be different from one another.

Multiple assets may have the same billing account, but different service accounts.