---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d84e2886f60233e28eaee0a9ea755a711de0998531a9fdc7f4f6dd0b526ff08
title: Enable Rapid Attribute Configuration (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_esm_enable_rapid_attribute_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_esm_enable_rapid_attribute_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3efa673dd8386bccb75eefc924f2c2a787d8dc46f071a936a47b7ce8c2e27555
description: Use rapid attribute configuration to quickly assign multiple attributes to the products in the cart without evaluating rules and pricing with each change.
products:
  - Communications
release: "264"
---
# Enable Rapid Attribute Configuration (Managed Package)

Use rapid attribute configuration to quickly assign multiple attributes to the products in the cart without evaluating rules and pricing with each change.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Standard user permissions that grant the ability to manage Vlocity Cards and customize application settings are required. No new or feature-specific user permissions are needed to enable this configuration.

For attributes without "has rules" set to true, the Update button isn't shown because such updates don't need rule verification, and for attributes with "has rules" set to true, the Update button is enabled. Sales reps can then click Sync to refresh and reflect an updated cart.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

The default configuration of the cart in Classic journey shows a Sync button. To hide the Sync button, set the value of the `isShowSyncWorkingCartButton` layout session variable to false in the b2bSampleApp card. The default configuration of the cart in Guided journey doesn't show the Sync button. To show the Sync button, set the value of the `isShowSyncWorkingCartButton` layout session variable to true in the ESM\_GuidedGetConfigData integration procedure.

1. From the App Launcher, find and select **Vlocity Cards**.
2. In the Layouts and Cards section, click **b2bSampleAppCard**.
3. For the isRapidAttributUpdateEnabled session variable, enter true as the value.
    
    When attributes don't have `hasRule` set to true, these are the APIs called.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62798e146">
                    <p style="margin-bottom:0;">
                      <strong>User Action</strong>
                    </p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62798e155">
                    <p style="margin-bottom:0;">
                      <strong>API Called</strong>
                    </p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d62798e146 ">User updates the attribute</td>

                  <td data-label="API Called" class="slds-cell-wrap" style="vertical-align:top;" headers="d62798e155 ">putCartItems</td>

                </tr>
                <tr class="">
                  <td data-label="User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d62798e146 ">User clicks Sync</td>

                  <td data-label="API Called" class="slds-cell-wrap" style="vertical-align:top;" headers="d62798e155 ">getCartLineItemPrices, then getCarts</td>

                </tr>
              </tbody>
            </table>
    
    When attributes have `hasRule` set to true, these are the APIs called.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62798e207">User Action</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62798e210">API Called</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d62798e207 ">User updates the attribute</td>

                  <td data-label="API Called" class="slds-cell-wrap" style="vertical-align:top;" headers="d62798e210 ">putItemsAttribute</td>

                </tr>
                <tr class="">
                  <td data-label="User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d62798e207 ">User clicks Update</td>

                  <td data-label="API Called" class="slds-cell-wrap" style="vertical-align:top;" headers="d62798e210 ">putCartItems</td>

                </tr>
                <tr class="">
                  <td data-label="User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d62798e207 ">User clicks Sync</td>

                  <td data-label="API Called" class="slds-cell-wrap" style="vertical-align:top;" headers="d62798e210 ">
                    <p>In this order:</p>
                    <ul>
                      <li>
                        <p>getCartProductRelationship</p>
                      </li>

                      <li>
                        <p>getCartItems</p>
                      </li>

                      <li>
                        <p>getCarts</p>
                      </li>

                      <li>
                        <p>getIndividualMembersEligibilityResult</p>
                      </li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>
    
    `getCarts` also runs outside Sync.
    
    - Add Product To Quote - Always runs for validation so blocking errors surface before the line is committed.
    - Any attribute change - Runs only if the cart already had an error, so that error can clear or update after the edit.
4. Configure the appropriate attribute rules for your products.
    
    For more information about configuring a specific type of rule, such as context rules, see [Create and Enable Context Rules for Products on Quote Members in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_create_and_enable_context_rules_for_products_on_quote_members_in_enterprise_sales_management.htm&type=5&language=en_US).

- **[How Sync Cart Works](https://help.salesforce.com/s/articleView?id=ind.comms_esm_enable_rapid_attribute_configuration.htm&release=264.0.0&type=5)**  
    Most product attribute changes in the working cart refresh pricing and rules automatically. When automatic refresh doesn't run, Sync Cart recalculates prices, applies product rules, and checks for errors. Use Sync Cart only when you need it, especially on large carts with many bundles or attributes.

## How Sync Cart Works

Most product attribute changes in the working cart refresh pricing and rules automatically. When automatic refresh doesn't run, Sync Cart recalculates prices, applies product rules, and checks for errors. Use Sync Cart only when you need it, especially on large carts with many bundles or attributes.

When you click **Sync Cart**, a full cart refresh updates the working cart.

- Recalculates prices based on recent attribute changes.
- Applies product rules and adds or removes cart items as needed.
- Checks for configuration and pricing errors.

If errors remain, updated error messages appear. You can't add the cart to a quote or location until you fix the errors.