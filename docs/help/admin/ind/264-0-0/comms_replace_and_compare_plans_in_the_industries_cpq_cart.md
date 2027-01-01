---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc468d26c3d373a6527de2af75969b50d84a5d5915a63ae2ce26dafb9fd118fb
title: Replace and Compare Plans in the Industries CPQ Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_replace_and_compare_plans_in_the_industries_cpq_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_replace_and_compare_plans_in_the_industries_cpq_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa4a8ed063da53f7b4e525665fcc1e1ef47cfb23e60c0655261679c6ee002f03
description: Replacing a product works with any eligibility rules that you have defined. You can only replace plans depending on your customer's eligibility to change plans. You can compare the Recurring Total of the old asset with the Recurring Total and One Time Total of the new asset. You can also compare the action and sub-actions of the old and new assets. You cannot view the attributes for each asset from this view.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Replace and Compare Plans in the Industries CPQ Cart

Replacing a product works with any eligibility rules that you have defined. You can only replace plans depending on your customer's eligibility to change plans. You can compare the Recurring Total of the old asset with the Recurring Total and One Time Total of the new asset. You can also compare the action and sub-actions of the old and new assets. You cannot view the attributes for each asset from this view.

For example, let's say you have a TV Elite product plan that you do not want to offer to east coast customers. You can define an eligibility rule that prevents all east coast customers from upgrading to the TV Elite product plan.

The rules API evaluates all the offer migration plans that have been defined for a product within Industries Cart. Next, it checks the valid product families and finds the matching offer migration plans to determine which products should be displayed. The eligibility rules determine if the plan is eligible or not. If the plan is not eligible, it is removed.

You can also set up rules to apply change fees during the replacement process. For more information about change fees, see [Set Up Change Fees in the Product Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_change_fees_in_the_product_catalog.htm&release=264.0.0&type=5 "Service providers often charge fees for making changes to existing plans to cover their costs. As a service provider, you can charge change fees.").

1. Select the product to which you want to apply the new plan.
2. Locate the root level asset that contains the plan you want to replace.
3. Click **Change to Order** or **Change to Quote** to launch the MACD order process.
4. In the Future Dated Orders window, specify the date and time and click **Next**.
    
    You will see the line item with an Action type of Existing.
5. In the Industries CPQ Cart, view the plans you want to replace.
6. From the list of qualified products in the selectables list, click **Replace**.
    
    ![Replace](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/replace__plans.png)
7. Select the plan you want to replace with the new one and click **Apply**.
    
    The existing asset status changes to "Disconnect" and the new product plan is added to the cart with a status of "Add".
8. Click **Create Order**.
9. To compare plans:.
    
    - Click the down arrow next to the Disconnected line item.
        
        You will only see the Compare option for new plans. You will not see this option for existing plans.
    - Click **Compare**.
        
        ![Compare Changes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/compare_plans.png)

## Asset Status After Submitting the Order in Industries CPQ

After you submit the order, the old asset is disconnected and replaced with the new asset. Items that are reassigned have a one-time charge of $0.

The following table provides a summary of the fields that are impacted in the old and new records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Asset Status Details">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d359549e229">
                  <p style="margin-bottom:0;">Asset Status</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d359549e235">
                  <p style="margin-bottom:0;">Provisioning Status</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d359549e241">
                  <p style="margin-bottom:0;">Action</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d359549e247">
                  <p style="margin-bottom:0;">Sub-Action</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Asset Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d359549e229 ">
                  <p style="margin-bottom:0;">Old Record</p>
                </td>

                <td data-label="Provisioning Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d359549e235 ">
                  <p style="margin-bottom:0;">Deleted</p>
                </td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d359549e241 ">
                  <p style="margin-bottom:0;">Disconnect</p>
                </td>

                <td data-label="Sub-Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d359549e247 ">
                  <p style="margin-bottom:0;">Replace/Reassign</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Asset Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d359549e229 ">
                  <p style="margin-bottom:0;">New Record</p>
                </td>

                <td data-label="Provisioning Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d359549e235 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d359549e241 ">
                  <p style="margin-bottom:0;">Add</p>
                </td>

                <td data-label="Sub-Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d359549e247 ">
                  <p style="margin-bottom:0;">Replace/Reassign</p>
                </td>

              </tr>
            </tbody>
          </table>