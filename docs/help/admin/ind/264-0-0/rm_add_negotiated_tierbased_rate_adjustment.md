---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f26c4c62872acd7bda6add3ed1440c19ac86c3bbe98849bc0dd4cf5dfb4a2fa8
title: Add Negotiated Tier-Based Rate Adjustment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_add_negotiated_tierbased_rate_adjustment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_add_negotiated_tierbased_rate_adjustment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9d7be3f38a3974f58cea082de4f70494ff0c89f0796bcac796a26f00cfcf253
description: Here’s how you can add the Negotiated Tier-based Rate Adjustment element to your rating procedure.
products:
  - Revenue Cloud
release: "264"
---
# Add Negotiated Tier-Based Rate Adjustment

Here’s how you can add the Negotiated Tier-based Rate Adjustment element to your rating procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157106e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157106e63 ">To create, update, and delete rating procedures:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157106e63 ">Rate Management Design Time User</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Make sure that you complete these prerequisites before you calculate a usage resource’s volume discount.

- Add Rating Setting as the first element in the rating procedure.
- Add the Negotiated Rate Card Entries element before the Negotiated Tier-Based Adjustment element, as the Rate Card Entry ID output from the former is used as an input in the latter.

1. From the App Launcher, find and select **Rating Procedures**.
2. To open the rating procedure record, click the procedure name.
3. To open the rating procedure in the Rating Procedure builder, click the rating procedure version.
4. Define the Rating Setting element. See [Rating Element](https://help.salesforce.com/s/articleView?id=ind.rm_element_rating_setting.htm&release=264.0.0&type=5 "Use the Rating Setting element to map commonly used variables in a rating procedure to context tags.").
5. Click ![Add elements icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_add_elements.png), and then find and select the **Negotiated Tier-Based Rate Adjustment** element from the list.
6. In the Lookup Table Details field, search for and select the **Asset Tier-based Rate Adjustment** lookup table.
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