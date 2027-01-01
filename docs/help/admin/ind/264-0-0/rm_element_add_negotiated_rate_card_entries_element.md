---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55fb4540bf8675a8daacc7332b1ab8d3addf4222e163e6b959e153960a97dbcc
title: Add the Negotiated Rate Card Entries Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_add_negotiated_rate_card_entries_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_add_negotiated_rate_card_entries_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdd339031555d454a04a2f9b03cfa1caa3160abd0e175e406feba0a60a385517
description: Here’s how you can add the Negotiated Rate Card Entries element to your rating procedure.
products:
  - Revenue Cloud
release: "264"
---
# Add the Negotiated Rate Card Entries Element

Here’s how you can add the Negotiated Rate Card Entries element to your rating procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156534e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156534e63 ">To create, update, and delete rating procedures:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156534e63 ">Rate Management Design Time User</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rating Procedures**.
2. To open the rating procedure record, click the procedure name.
3. To open the rating procedure in the Rating Procedure builder, click the rating procedure version.
4. Define the Rating Setting element. See [Rating Element](https://help.salesforce.com/s/articleView?id=ind.rm_element_rating_setting.htm&release=264.0.0&type=5 "Use the Rating Setting element to map commonly used variables in a rating procedure to context tags.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note To access and view asset-based lookup tables, make sure that Transaction Management is enabled. Alternatively, create and use custom lookup tables.
5. Click ![Add elements icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_add_elements.png), and then find and select the **Negotiated Rate Card Entries** element from the list.
6. In the Lookup Table Details field, search for and select the **Asset Rate Card Entry** lookup table.
7. Map your variables to the appropriate context tags.
8. Click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_rating_procedure_settings.png), and enter 1 as the rank number.
9. Click ![Element Details icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_element_details.png), select **Include in Output**, and save your rating procedure.
10. Click **Simulate**.
11. On the Input tab, enter the variables to simulate and verify your calculations,
    1. Enter variable values either in JSON format (Advanced) or in the fields (Simplified).
    2. Click **Simulate** and verify that the calculations are per your rating settings.
        
        The Waterfall View shows every step of the rating calculation.
12. When you’re happy with the simulation result, click **Activate**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example JSON input values:

`{   "UsageRatableSummary": [     {       "ProductSellingModel": "",       "UsageRatableSummaryId": "1Guxx0000004CIiCAM",       "TierRateCardEntry": "",       "OverageQuantity": "1",       "UsageResource": "1BRDU0000000UjC4AU",       "NetUnitRateUom": "0hEDU0000000UlK2AU",       "Asset": "02iDU0000005hosYAA",       "RatingDecisionDateTime": "2024-12-19T00:00:00.000Z",       "TierRateCard": "",       "IsTierNegotiated": "",       "BaseRateCard": "",       "SellableProduct": ""     }   ] }`