---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17bbbc582b8c56d4595e4743a8d368413cf1ef173467a54511209f0074ff0268
title: Add the Base Rate Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_add_base_rate_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_add_base_rate_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 079c9d8eef3c329b5f1e7e356fc6ff5f423f53fb3381499c594d99b6592ddd04
description: Here’s how you can add the Base Rate element to your rating procedure.
products:
  - Revenue Cloud
release: "264"
---
# Add the Base Rate Element

Here’s how you can add the Base Rate element to your rating procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193761e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193761e75 ">To create, update, and delete rating procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193761e75 ">Rate Management Design Time User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rating Procedures**.
2. To open the rating procedure record, click the procedure name.
3. To open the rating procedure in the Rating Procedure builder, click the rating procedure version.
4. Define the Rating Setting element. See [Rating Element](https://help.salesforce.com/s/articleView?id=ind.rm_element_rating_setting.htm&release=264.0.0&type=5 "Use the Rating Setting element to map commonly used variables in a rating procedure to context tags.").
5. Click ![Add elements icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_add_elements.png), and then find and select the **Base Rate** element from the list.
6. In the Lookup Table Details field, search for and select the **Rate Card Entries 2** lookup table.
7. Map your variables to the appropriate context tags.
8. Click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_rating_procedure_settings.png), and enter 1 as the rank number.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note When more than one enabled version matches a rating procedure, choose the version with the highest rank. For example, if two enabled versions have rank values set to 1 and 2, choose the version with rank 2.
9. Click ![Element Details icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_element_details.png), select **Include in Output**, and save your rating procedure.
10. Click **Simulate**.
11. On the Input tab, enter variable values.
    
    You can enter the values either in JSON format (Advanced) or in the fields (Simplified).
12. In the Input tab, click **Simulate**.
    
    Verify that the calculations are as per your rating settings.
    
    The Waterfall View shows every step of the rating calculation.
13. When you’re happy with the simulation result, click **Activate**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Sample JSON input values:

`{   "UsageRatableSummary": [     {       "RatingDecisionDateTime": "2024-08-07T12:59:47.403Z",       "OverageQuantity": "5",       "NetUnitRateUom": "0hEDU00000000Vf2AI",       "ProductSellingModel": "",       "UsageResource": "1BRDU00000000UP4AY",       "SellableProduct": "",       "BaseRateCard": "1CIDU00000000SJ4AY",       "UsageRatableSummaryId": "1GuDU00000000My4AI"     }   ] }`