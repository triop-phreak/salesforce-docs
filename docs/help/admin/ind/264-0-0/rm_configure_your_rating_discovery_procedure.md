---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b91ac6ee4ce2ff6747682288842f85e56cfe4477b5658a566d5f94d72033e6c
title: Configure Your Rating Discovery Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_configure_your_rating_discovery_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_configure_your_rating_discovery_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a25e2ac106098b9ef0ac6d4c94400b89867f40a9558b58685de055f0554ad87
description: To retrieve rate cards, rate card entries, and related adjustments based on the filter criteria for the context input, use Rating discovery procedures.
products:
  - Revenue Cloud
release: "264"
---
# Configure Your Rating Discovery Procedure

To retrieve rate cards, rate card entries, and related adjustments based on the filter criteria for the context input, use Rating discovery procedures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197656e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197656e75 ">To create, update, and delete rating procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197656e75 ">Rate Management Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197656e75 ">To use rating procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197656e75 ">Rate Management Run Time User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rating Discovery Procedures**.
2. Click **New**.
3. Specify these details.
    1. Enter a name and then press Tab to autopopulate the API Name.
    2. Select **Rating Discovery** as the usage type.
    3. Select a context definition.
4. Save your changes.
    
    Salesforce shows the record page of the new rating discovery procedure.
5. On the Details tab, in the Rating Discovery Procedure Versions section, click the rating discovery procedure version that you want to work on.
    
    Salesforce opens the Rating Discovery Procedure builder in a new tab.
6. Click ![Add Pricing element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_add_elements.png), and select a rating discovery element from the list in this order.
    
    - Get Rate Cards
    - Get Rate Card Entries
    - Get Tier-Based Rate Adjustments or Get Attribute-Based Rate Adjustments
    
    Alternatively, you can also drag the rating element from the Elements panel to the builder canvas. To open the Elements panel, click ![Elements tab icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_elements_tab.jpg).
7. In the Lookup Table Details field, select the lookup table.
8. Enter the values for input and output variables.
9. Save your procedure.