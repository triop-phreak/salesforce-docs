---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2b5723b6955b05b14bc7cd4cdf1a13fabc3ecbb210adb6603b3da80f23d8623
title: Set Up Product Discovery in Revenue Cloud for Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_product_discovery_in_communications_cloud_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_product_discovery_in_communications_cloud_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 259a73bef09c6ddc8402255c395628ed5ce4460bfc1b5d2948b54dfbaa65b5ba
description: To use product discovery in Revenue Cloud for Communications, configure the product discovery settings. Sales reps can then select a catalog and browse its products for assignment to specific locations.
products:
  - Communications
release: "264"
---
# Set Up Product Discovery in Revenue Cloud for Communications

To use product discovery in Revenue Cloud for Communications, configure the product discovery settings. Sales reps can then select a catalog and browse its products for assignment to specific locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111468e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111468e67 ">To set up Product Discovery:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111468e67 ">Product Discovery Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111468e67 ">To update custom flow for browsing and adding products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111468e67 ">
              <p>Revenue Cloud for Communications Features</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CME Sales
                Features</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_important.png)

Important If you've implemented the product discovery configuration before Spring \`26, we recommend that use the new product discovery flow and context definitions, the **Multi-Recipient: Discover Products** flow and **MultiRecipientProductDiscovery** context definitions. The **Comms Product Discovery** flow and **CommsProductDiscoveryContext** are scheduled for depreciation in Spring \`27.

Here are some of the considerations for product discovery:

- While the Let users configure products property in the [Product Discovery component properties](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_discovery_component_properties.htm&language=en_US) is set to **Yes** by default, this setting is not supported for recipients.
- To configure Context Product Discovery Setting, use the same context definition in Product Discovery Setting, Pricing Procedure, and Qualification Procedure.

1. From Setup, in the Quick Find box, enter **Product Discovery Settings** and select it.
2. Update the context definition to **MultiRecipientProductDiscovery**. If you have extended the default context definition, choose the extended context definition.
3. Update the pricing procedure to the extended product discovery pricing procedure.
4. Update the custom flow for browsing and adding products in Revenue Cloud to **Multi-Recipient: Discover Products**.
5. [Set up qualification rules for SMB Fiber products](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_qualification_rules_for_smb_fiber_products.htm&release=264.0.0&type=5 "Configure multirecipient qualification rules to define the availability of fiber products for customers based on the serviceability results for their locations. You can select any field from Quote Line Item Recipient or Order Product Recipient for the qualification criteria.").

#### See Also

- [Product Discovery](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_discovery.htm&language=en_US)
- [Product Discovery Component Properties](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_discovery_component_properties.htm&language=en_US)