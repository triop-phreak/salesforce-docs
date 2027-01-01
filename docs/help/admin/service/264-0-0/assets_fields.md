---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88197d13b3533e2ab59af9baef2f47269c6391d37f37c1c03732562204f9f849
title: Asset Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/assets_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.assets_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcb6b0cef70e1b67c6b7f02a8604c043de78f22067f277df9cdf408e82cf216e
description: Assets and asset relationships have the following fields. Depending on your page layout and field security settings, some fields may not be visible or editable.
products:
  - Field Service
release: "264"
---
# Asset Fields

Assets and asset relationships have the following fields. Depending on your page layout and field security settings, some fields may not be visible or editable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Asset

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93902e75">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93902e78">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">Account associated with the asset. Each asset must be associated with an account or
              contact.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Asset Division</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">Division to which the asset belongs. This value is automatically inherited from the
              related account if any. Otherwise the value is inherited from the related contact. Available
              only in organizations that use divisions to segment their data.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Asset Level</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">
              <p>(Read Only) The asset’s position in an asset hierarchy. If the asset has no parent or
                child assets, its level is 1. Assets that belong to a hierarchy have a level of 1 for the
                root asset, 2 for the child assets of the root asset, 3 for their children, and so
                forth.</p>
              <p style="margin-bottom:0;">On assets created before Summer ’17 that are part of an asset hierarchy, the asset
                level defaults to –1. Once the asset record is updated, the asset level is
                calculated and automatically updated.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Asset Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">
              <p>Identifying name for the asset. </p>
              <p style="margin-bottom:0;">In Salesforce Classic, if you select a product from
                the product lookup and leave the asset name blank, the name auto-populates to reflect the
                product name when the record is saved.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Asset Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">Individual user to which the asset is assigned. By default, the asset owner is the
              user who created the asset record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Asset Provided By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">The account that provided the asset, typically a manufacturer.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Asset Serviced By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">The account in charge of servicing the asset.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Competitor Asset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">Indicates whether the asset represents a competitor’s product. This checkbox
              helps you track which customers are using your competitor’s products.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Contact</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">
              <p>Contact associated with the asset. Each asset must be associated with an account or
                contact. If you choose both an account and contact, they don’t need to be related to each
                other. Contacts that are not associated with an account cannot be linked to assets.</p>
              <p style="margin-bottom:0;">If the
                Contact field lists a person account, the asset doesn’t appear in the account’s Assets
                related list.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">Description of the asset.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Install Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">Date the asset was installed.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Internal Asset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">Indicates that the asset is produced or used internally.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">The asset’s location. Typically, this is the place where the asset is stored, such as
              a warehouse or van.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Parent Asset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">
              <p>The asset’s parent asset. </p>
              <p style="margin-bottom:0;">View, create, and delete an asset’s child assets in the
                Child Assets related list. To view a tree grid of an asset hierarchy in Lightning
                Experience, click <strong class="uicontrol">View Asset Hierarchy</strong> from the action drop-down
                menu on an asset detail page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">Amount the customer paid for the asset.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">The product on which the asset is based.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Product Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">The internal code or product number used to identify the related product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Product Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">The description of the related product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Product Family</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">The related product’s category.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Product SKU</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">The SKU of the related product.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Purchase Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">Date the customer bought the asset.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Quantity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">The number of assets purchased.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Root Asset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">(Read Only) The top-level asset in an asset hierarchy. Depending on where an asset
              lies in the hierarchy, its root might be the same as its parent.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Serial Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">The model number on the asset.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">
              <p>The asset’s status. This picklist contains the following values, which can be
                customized: </p>
              <ul>
                <li>Purchased</li>
                <li>Shipped</li>
                <li>Installed</li>
                <li>Registered</li>
                <li>Obsolete</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e75 ">Usage End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93902e78 ">The date the asset expires or the last date it is under warranty. Use this field to
              store whatever date is appropriate for your business.</td>

          </tr>
        </tbody>
      </table>

## Asset Relationship

Asset relationships represent non-hierarchical relationships between assets due to replacements, upgrades, or other circumstances. Relationships appear in the Primary Assets and Related Assets related lists on asset records.

 
| Field Name | Description |
| --- | --- |
| Asset | The replacement asset. |
| Asset Relationship Number | An autogenerated number identifying the asset relationship. |
| From Date | The day the replacement asset is installed. |
| Related Asset | The asset being replaced. |
| Relationship Type | The type of relationship between the assets. This field comes with three options—Replacement, Upgrade, and Crossgrade—but you can create more in Setup. |
| To Date | The day the replacement asset is uninstalled. |