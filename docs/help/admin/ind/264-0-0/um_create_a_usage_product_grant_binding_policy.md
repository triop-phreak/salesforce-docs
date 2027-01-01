---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8df7456a0b67c3baf750d6d8a5182cbc244bc361391590eab8116dc45f86090d
title: Create Usage Product Grant Binding Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_a_usage_product_grant_binding_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_a_usage_product_grant_binding_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d9e39019620904b031108e7ae087a233093e7a8bb1b6c8114321771112e099b
description: Define the association between a usage resource’s grant with a sellable product.
products:
  - Revenue Cloud
release: "264"
---
# Create Usage Product Grant Binding Policy

Define the association between a usage resource’s grant with a sellable product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d198749e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d198749e69 ">To create usage product grant binding policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d198749e69 ">Usage Management Designer</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important The binding target can't be changed after the order is activated and assetized. If you configure the wrong binding target for your policy, you must redesign the product from scratch. Verify your choice before activating any orders that use this policy. For guidance on selecting a binding target and understanding how consumption is aggregated across shared grants, see [Grant Binding](https://help.salesforce.com/s/articleView?id=ind.qocal_grant_binding.htm&release=264.0.0&type=5 "Grant binding determines how the grants of resources contained in an asset are pooled and consumed. In simpler terms, the binding decides whether a purchased service (like 1,000 text messages) is related to a single asset or shared across a wider group, such as an organization or a specific contract.").

1. From the App Launcher, find and select **Usage Product Grant Binding Policies**.
2. Click **New**.
3. Enter a name.
4. Select a sellable product.
5. Select a grant binding type.
    
    |  |  |
    | --- | --- |
    | Self | Apply the product's usage grant to a single asset so that each purchased product tracks its consumption independently. This is the default for anchor and pack product configurations. |
    | Target | Share usage grants across multiple assets, such as an account, contract, or custom object. This binding type requires an associated grant binding target. |
6. Select a grant binding target if the grant binding type is Target.
    
    |  |  |
    | --- | --- |
    | Product | A sellable product within the Revenue Cloud to which the grant is to be associated. |
    | Custom | An external product outside the Revenue Cloud to which the grant is to be associated. |
    | Contract | A specific agreement or service contract within Revenue Cloud to which the usage grant is to be associated. |
    | Account | A customer or organization within Revenue Cloud to which the usage grant is to be associated. |
7. Save your changes.