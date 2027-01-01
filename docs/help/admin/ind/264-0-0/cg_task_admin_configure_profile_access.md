---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39003e4f3f3693e66e14e93d4dd6e25164c5f59a09ab81ebdb118da257aab4e9
title: Configure Profile Access for Users in Summer’23 and Winter’24 Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_configure_profile_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_configure_profile_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7226070437d9ad074321560e23bf19ab12a95b01578fccdd4cf0d133b0db63f
description: To access the Lighting Web Components and for product pre-population, while upgrading to the Summer ‘23 package, Summer’23 patch or Winter’24 package, manually update the profile access for various user profiles.
products:
  - Consumer Goods
release: "264"
---
# Configure Profile Access for Users in Summer’23 and Winter’24 Package

To access the Lighting Web Components and for product pre-population, while upgrading to the Summer ‘23 package, Summer’23 patch or Winter’24 package, manually update the profile access for various user profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

- ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note The Apex class and page names are prefixed with the namespace in the org.
    
    Configure the class access and the page access as shown in the table while upgrading to the Summer’23 package or the Summer’23 patches:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:22.421524663677133%">
              <col style="width:48.4304932735426%">
              <col style="width:29.14798206278027%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90751e78">User Profile</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90751e81">Class Access</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90751e84">Page Access</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e78 ">System Administrator</td>

                <td data-label="Class Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e81 ">
                  <ul>
                    <li>NewOrderWizardRedirectController</li>

                    <li>NewOrderWizardRedirectCntrlr_Test</li>

                    <li>CreateEditOrderLWCCon</li>

                    <li>SelectOrderTemplateLwcCon</li>

                    <li>OrderAddProductLWCController</li>

                    <li>CreatePricingContextLWC</li>

                    <li>NewOrderRedirectVisitController</li>

                    <li>NewOrderRedirectVisitController_Test</li>

                    <li>ProposalList</li>

                    <li>CreateProductProposalList</li>

                  </ul>
                </td>

                <td data-label="Page Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e84 ">
                  <ul>
                    <li>NewOrderWizardRedirect</li>

                    <li>CallSelectLWCOrderTemplate</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e78 ">CGCloud_User_Profile</td>

                <td data-label="Class Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e81 ">
                  <ul>
                    <li>NewOrderWizardRedirectController</li>

                    <li>CreateEditOrderLWCCon</li>

                    <li>SelectOrderTemplateLwcCon</li>

                    <li>OrderAddProductLWCController</li>

                    <li>CreatePricingContextLWC</li>

                    <li>NewOrderRedirectVisitController</li>

                    <li>NewOrderRedirectVisitController_Test</li>

                    <li>ProposalList</li>

                    <li>CreateProductProposalList</li>

                  </ul>
                </td>

                <td data-label="Page Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e84 ">
                  <ul>
                    <li>NewOrderWizardRedirect</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e78 ">CGCloud_User_Profile_Non_Sales</td>

                <td data-label="Class Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e81 ">
                  <ul>
                    <li>NewOrderWizardRedirectController</li>

                    <li>CreateEditOrderLWCCon</li>

                    <li>SelectOrderTemplateLwcCon</li>

                    <li>OrderAddProductLWCController</li>

                    <li>CreatePricingContextLWC</li>

                    <li>NewOrderRedirectVisitController</li>

                    <li>NewOrderRedirectVisitController_Test</li>

                    <li>ProposalList</li>

                    <li>CreateProductProposalList</li>

                  </ul>
                </td>

                <td data-label="Page Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e84 ">
                  <ul>
                    <li>NewOrderWizardRedirect</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
- Configure the class access and the page access as shown in the table while upgrading to the Winter’24 package:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90751e268">User Profile</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90751e271">Class Access</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e268 ">System Administrator</td>

                <td data-label="Class Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e271 ">
                  <ul>
                    <li>AdvancedOrderUtils</li>

                    <li>ContextDefinitionHelper</li>

                    <li>CreateProductProposalList</li>

                    <li>ProposalList</li>

                    <li>InvalidOrderItemManager</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e268 ">CGCloud_User_Profile</td>

                <td data-label="Class Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e271 ">
                  <ul>
                    <li>AdvancedOrderUtils</li>

                    <li>ContextDefinitionHelper</li>

                    <li>CreateProductProposalList</li>

                    <li>ProposalList</li>

                    <li>InvalidOrderItemManager</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e268 ">CGCloud_User_Profile_Non_Sales</td>

                <td data-label="Class Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d90751e271 ">
                  <ul>
                    <li>AdvancedOrderUtils</li>

                    <li>ContextDefinitionHelper</li>

                    <li>CreateProductProposalList</li>

                    <li>ProposalList</li>

                    <li>InvalidOrderItemManager</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

#### See Also

- [Configure Apex Class Access](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_apex_class_access.htm&type=5&language=en_US)
- [Add New Advanced Order Button to Advanced Order Layout](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_configure_advanced_order_list_view.htm&type=5&language=en_US)