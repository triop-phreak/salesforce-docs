---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e975a3ecf77ee3827eb3d7bec025f60cb285a2e18b8640872fd826fec6cb5bbd
title: Track Asset Replacements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/assets_rel_equal.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.assets_rel_equal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab373d805ebd72d824106210c6912e25f43afcf9c28b634032826ec8f548e2da
description: When a customer’s asset needs to be replaced or upgraded, track the replacement in Salesforce on asset detail pages.
products:
  - Field Service
release: "264"
---
# Track Asset Replacements

When a customer’s asset needs to be replaced or upgraded, track the replacement in Salesforce on asset detail pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

You can view and manage asset replacements from two related lists on asset detail pages.

- The Primary Assets related list shows assets that replaced the current asset.
- The Related Assets related list shows assets that the current asset replaced.

For example, suppose an elevator’s door is tracked as an asset named Door Model 1. Your customer decides to install a newer door, and Door Model 1 is replaced with Door Model 2. To track this replacement:

1. Navigate to the Door Model 1 record.
2. In the Primary Assets related list, click **New Asset Relationship**.
3. In the Asset field, select **Door Model 2**. The Related Asset field auto-populates to list Door Model 1.
4. Select a relationship type. This field comes with three options—Replacement, Upgrade, and Crossgrade—but you can define more in Setup.
5. If Door Model 2 will only be installed for a certain amount of time—for example, if it’s being leased—enter a From and To date to indicate when it will be in use.
6. Save your changes.

This asset relationship now appears in the Primary Assets related list on the Door Model 1 record, and the Related Assets related list on the Door Model 2 record. (You can get the same results by creating the asset relationship record from the Related Assets related list on the Door Model 2 record.)

If Door Model 2 is replaced by Door Model 3 down the road, keep in mind that Door Model 3 won’t appear in either related list on the Door Model 1 asset record. Customize fields, page layouts, and more for asset relationships from the Asset Relationships page in Setup. To save your team time and ensure that asset replacements are adequately tracked, create a flow that automates asset replacements. For example, the flow could be launched in the Field Service mobile app by an on-site technician when an asset is being replaced.