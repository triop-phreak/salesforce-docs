---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d30b8caa9f92f59c45f4fb8ab621f638f3226549b89a1120a873588a91177b5
title: Add the Rounding Values Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_add_rounding_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_add_rounding_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4e13fe619f952f120e3c28e3017cd4eb7d9a4457e0b654db4d18b6a9c33d296
description: Use the Rounding Values element to ensure that all rating elements added to the rating procedure work for different currencies in a single currency org.
products:
  - Revenue Cloud
release: "264"
---
# Add the Rounding Values Element

Use the Rounding Values element to ensure that all rating elements added to the rating procedure work for different currencies in a single currency org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63684e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63684e75 ">To create, update, and delete rating procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63684e75 ">Rate Management Design Time User</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Create a rating procedure to calculate the rate of a product by using the Manual Rate Discount or Volume-Based Rate Discount elements.

1. From the App Launcher, find and select **Rating Procedures**.
2. To open the rating procedure record, click the procedure name.
3. To open the rating procedure in the Rating Procedure builder, click the rating procedure version.
4. Define the Rating Setting element and the base rate of the usage resource.
    
    See [Rating Setting](https://help.salesforce.com/s/articleView?id=ind.rm_element_rating_setting.htm&release=264.0.0&type=5 "Use the Rating Setting element to map commonly used variables in a rating procedure to context tags.") and [Base Rate](https://help.salesforce.com/s/articleView?id=ind.rm_element_base_rate.htm&release=264.0.0&type=5 "To calculate the base rate of a usage resource based on the rate card type, use the Base Rate element.").
5. Click ![Add elements icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_add_elements.png), and then select the **Rounding Values** element from the list.
6. If you’re on a single currency org, specify a value for the Precision variable.
    
    If you don’t map the Precision variable to the correct context tag or constant resource, the rounding rule isn't applied to the resource’s final rate.
7. Assign an input variable, such as TotalAmount, to an output variable and select the rounding rule.
8. To add more rules and variables, select **Add more variables and rules**.
9. Save your procedure and then simulate it.
    
    The rate details in the Waterfall View show the rounded rate for the usage resource.