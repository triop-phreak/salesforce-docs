---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13a7c854ecbed239154f5179f3960669de9ccc0ef17fc93780c3dc83b30558a0
title: Customize Action Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_customize_action_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_customize_action_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16006ac126bb5bf132dba0e24923efecefd2f77e943547210b82094c77b3f31b
description: Actions triggered from the Dynamic Actions for Unified Health Scoring component are logged in the Health Score Action Log object. You can customize the information logged in this object using the IUnifiedHealthScore Apex interface in a custom Apex class.
products:
  - Health
release: "264"
---
# Customize Action Logs

Actions triggered from the Dynamic Actions for Unified Health Scoring component are logged in the Health Score Action Log object. You can customize the information logged in this object using the `IUnifiedHealthScore` Apex interface in a custom Apex class.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137861e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137861e63 ">To define, edit, delete, set security and set version settings for Apex
              classes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137861e63 ">Author Apex</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137861e63 ">To run Apex tests</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137861e63 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. In the Developer Console, select **File** | **New** | **Apex Class**
2. Change the public class to a global class.
3. Implement this Apex interface in the global class:
    
    ```
    global interface IUnifiedHealthScore{
        Boolean saveActionDetail(Map<String, String> request);
    } 
    ```
4. Insert your custom query after the `saveActionDetail()` function to determine what information is logged in Health Score Action Log.
    
    For instance, you could add custom code to store scores and score categories in your logs.
5. Save your Apex class and test it.

- **[Capture Scores and Score Categories in the Action Log](https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_action_log_apex.htm&release=264.0.0&type=5)**  
    The action history logged in Health Score Action Log doesn’t include score information by default. Use this custom Apex code with our Apex interface to capture score information in your logs.