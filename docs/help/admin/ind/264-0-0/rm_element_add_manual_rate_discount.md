---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c152275140981bc9f3c7a07ac7303fe5c21f5fc935361be52901902738f2f6a
title: Add the Manual Rate Discount Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_add_manual_rate_discount.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_add_manual_rate_discount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bce4be00285515b391a19b1a5e22f1dd3f3cf985e00a539321c24da69b14845b
description: Here’s how you can add the Manual Rate Discount element to your rating procedure.
products:
  - Revenue Cloud
release: "264"
---
# Add the Manual Rate Discount Element

Here’s how you can add the Manual Rate Discount element to your rating procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109290e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109290e75 ">To create, update, and delete rating procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109290e75 ">Rate Management Design Time User</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Ensure that you complete these prerequisites before you calculate a usage resource’s volume discount.

- Add Rating Setting as the first element in the rating procedure.
- To set rates for your usage resource, use the Base Rate element or set the adjustment type for the rate card entries to Override.

1. From the App Launcher, find and select **Rating Procedures**.
2. To open the rating procedure record, click the procedure name.
3. To open the rating procedure in the Rating Procedure builder, click the rating procedure version.
4. Define the Rating Setting element and the base rate of the usage resource.
    
    See [Rating Setting](https://help.salesforce.com/s/articleView?id=ind.rm_element_rating_setting.htm&release=264.0.0&type=5 "Use the Rating Setting element to map commonly used variables in a rating procedure to context tags.") and [Base Rate](https://help.salesforce.com/s/articleView?id=ind.rm_element_base_rate.htm&release=264.0.0&type=5 "To calculate the base rate of a usage resource based on the rate card type, use the Base Rate element.").
5. Click ![Add elements icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_add_elements.png), and then select the **Manual Rate Discount** element from the list.
6. Map your variables to the appropriate context tags.
7. Click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_rating_procedure_settings.png), and enter 1 as the rank number.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note When more than one enabled version matches a rating procedure, choose the version with the highest rank. For example, if two enabled versions have rank values set to 1 and 2, choose the version with rank 2.
8. Click ![Element Details icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_element_details.png), select **Include in Output**, and save your rating procedure.
9. Click **Simulate**.
    
    Salesforce shows the Simulation Details with the input mode selected as Simplified by default.
10. In the Input tab, enter variable values.
    
    You can enter the values either in JSON format (Advanced) or in the fields (Simplified).
11. In the Input tab, click **Simulate**.
    
    Verify that the calculations are as per your rating settings.
    
    The Waterfall View shows every step of the rating calculation.
12. When you’re happy with the simulation result, click **Activate**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Sample JSON input values:

`{   "UsageRatableSummary": [     {       "RatingDecisionDateTime": "2024-08-07T12:59:47.403Z",       "OverageQuantity": "5",       "NetUnitRateUom": "0hEDU00000000Vf2AI",       "ProductSellingModel": "",       "UsageResource": "1BRDU00000000UP4AY",       "SellableProduct": "",       "BaseRateCard": "1CIDU00000000SJ4AY",       "UsageRatableSummaryId": "1GuDU00000000My4AI"     }   ] }`