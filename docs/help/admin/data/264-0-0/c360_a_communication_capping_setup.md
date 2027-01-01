---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7542efb59b22aa23ebcf3128b6775388b96f81d7ac44f96e6be6bbbf2664bf6c
title: Configure Communication Capping Parameters and Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_communication_capping_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_communication_capping_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c849678ea0443da261abb9d14ef32a6db4602752c336bdda3008d969c3eb2d26
description: Define communication capping parameters such as channels and departments that are relevant to your organization and business strategy. You must configure the capping parameters and values before creating capping rules.
products:
  - Data 360
release: "264"
---
# Configure Communication Capping Parameters and Values

Define communication capping parameters such as channels and departments that are relevant to your organization and business strategy. You must configure the capping parameters and values before creating capping rules. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d139655e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139655e57 ">To configure communication capping:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139655e57 ">System Admin profile</td>

          </tr>
        </tbody>
      </table>

1. Click the gear icon, and then select **Data Cloud Setup**.
    
    If you don’t see this option, refresh your page, or log out and log back in with your admin user credentials.
2. In the Quick Find box, enter and select **Communication Capping**.
3. Under Enterprise Parameters, from the dropdown list, select the communication channels.
4. To apply capping to specific lines of business or category, click **Add New Enterprise Parameter**.
    1. Select **User defined**, and enter a parameter name and values. For example, if your organization handles multiple lines of business, you could add Department as a user-defined parameter and add values such as insurance, mortgage, credit card, etc. You can add up to two parameters and arrange them in the preferred order by using the sorting icon.
    2. To apply capping to a city, select **City** and enter the city names in the Values field.
5. Under Functional Parameters, select how often you want to run capping rules.
    
    1. Daily
    2. Monthly - counts communications in the current calendar month, from the first day through the last day of the month. The count resets on the first day of the next month.
    
    Limits are applied at both the profile and parameter levels.
    
    - Profile limits apply rules to individual profiles. Use these to ensure compliance to regulations and prevent message fatigue. For example, limit emails to 10 per day for any individual customer.
    - Dimension limits apply capping rules to all customers that fit certain parameter values. Use these when managing budgets across multiple parameters. For example, limit emails to 10000 per day for all HNI customers targeted by Insurance.

After defining the capping parameters and values, configure communication capping in Data 360.