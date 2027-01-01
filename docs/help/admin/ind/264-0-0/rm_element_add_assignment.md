---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f9c64f0204670a1138491afb0032126f035fda68f6dc98aadda4deca1267e88
title: Assignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_add_assignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_add_assignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 965336d8c2220d79a7ec9d38ffa43f71e034834d5a7d9ea1a7f6c28a27e7f7c6
description: Use the Assignment element to set and change the context tag values of variables.
products:
  - Revenue Cloud
release: "264"
---
# Assignment

Use the Assignment element to set and change the context tag values of variables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54401e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54401e75 ">To create, update, and delete rating procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54401e75 ">Rate Management Design Time</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important The Assignment element needs the outputs of the preceding rating elements. This requirement doesn’t apply to the Rating Setting, Rounding Values, and Stop Rating elements.

Input variable provides data to your Assignment element. Identify which variables you want to use as inputs. Similarly, identify output elements that form the results.

1. From the App Launcher, find and select **Rating Procedures**.
2. To open the rating procedure record, click the procedure name.
3. To open the rating procedure in the Rating Procedure builder, click the rating procedure version.
4. Define the Rating Setting element.
5. Add an element whose output value you want to assign to another variable by using the Assignment element.
6. Click ![Add elements icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_icon_add_elements.png) and add the **Assignment** element.
7. Modify the tag values of the input and output variables based on how you want the variable values to be consumed.
8. Save, simulate, and activate your rating procedure.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Override the calculated net unit rate when the quantity consumed is over a specific limit. Let’s assume the customer was granted 100 SMS with the mobile plan. By the end of the month, the user consumed 250 SMS. In this scenario, you want to override the net unit rate for the SMS consumed beyond 100 SMS.

To override the net unit rate, use the List Operation element and create a condition to verify whether the value in the OverageQuantity context tag is greater than 100. When the condition is met, the assignment element copies the OVERRIDE\_NET\_RATE constant value and assigns it to the NetUnitRate variable.

![An example of assignment element where you're overriding the net unit rate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_element_assignment_example.png)