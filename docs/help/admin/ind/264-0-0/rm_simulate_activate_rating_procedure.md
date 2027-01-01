---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1c4ca957daf55f3ef009cbc6b3da1ad7c25c81dd6c28a53a4b8adc17a36e838
title: Simulate and Activate Your Rating Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_simulate_activate_rating_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_simulate_activate_rating_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5184da8c9db86a3a3f19d8d08f07378a2a62d4c97e7bb9d889e2b8aab0e545a
description: Before you activate your rating procedure, run simulations to test if the variables that you entered are accurate. If your rating procedure doesn’t work as expected, edit the values that you entered and try again. When you’re satisfied, activate the rating procedure version.
products:
  - Revenue Cloud
release: "264"
---
# Simulate and Activate Your Rating Procedure

Before you activate your rating procedure, run simulations to test if the variables that you entered are accurate. If your rating procedure doesn’t work as expected, edit the values that you entered and try again. When you’re satisfied, activate the rating procedure version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75198e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75198e75 ">To create, update, and delete rating procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75198e75 ">Rate Management Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75198e75 ">To use rating procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75198e75 ">Rate Management Run Time User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rating Procedures**.
2. To open the rating procedure record, click the procedure name.
3. To open the rating procedure in the Rating Procedure builder, click the rating procedure version name.
4. Add your elements, map them to the appropriate tags, choose a rank, enable the option to include in output, and then save your rating procedure.
5. Click **Simulate**.
    
    Salesforce shows the Simulation Details with the input mode selected as Simplified by default.
6. If necessary, change the input mode.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d75198e151-option" id="d75198e155">Simplified</th><td style="vertical-align:top;" headers="d75198e151-desc d75198e155">To define values for the variables in the fields corresponding to each variable.</td></tr><tr class=""><th style="vertical-align:top;" headers="d75198e151-option" id="d75198e164">Advanced</th><td style="vertical-align:top;" headers="d75198e151-desc d75198e164">To define values for the variables in the JSON format. You can modify the values directly or download the JSON input file, modify its values, and paste the file back in the JSON Input box.</td></tr></tbody></table>
7. Enter values for the input variables.
    
    To locate the value of a variable, go to the related record. For example, to locate a rate card ID, open the rate card record page. The rate card ID appears in the browser’s URL.
    
    ![Locate record ID of a base rate card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_simulate_rating_procedure_recordId.jpg)
8. In the Input tab, click **Simulate**.
    
    The Waterfall View shows every step of the rating calculation that determine the resource's final net rate.
9. When you’re happy with the simulation result, click **Activate**.