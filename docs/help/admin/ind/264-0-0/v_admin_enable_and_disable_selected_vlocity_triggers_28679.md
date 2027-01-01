---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb1336237124bfdee15416e58913edc1bd680d2919c4aba4ea95b12e61b299f9
title: Enable and Disable Selected Vlocity Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_enable_and_disable_selected_vlocity_triggers_28679.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_enable_and_disable_selected_vlocity_triggers_28679.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e14caa568278e20facfcab8ed86287330dc8fbed7dc6d147ae5be1b8e4db91e
description: You can disable all or selected Vlocity triggers through Salesforce Custom Settings. For example, to use the standard Salesforce Opportunity Product features, you must disable the Vlocity Opportunity Product trigger. To do this, ensure all Telco triggers are enabled, then create a record for each trigger that you want to disable.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable and Disable Selected Vlocity Triggers

You can disable all or selected Vlocity triggers through Salesforce Custom Settings. For example, to use the standard Salesforce Opportunity Product features, you must disable the Vlocity Opportunity Product trigger. To do this, ensure all Telco triggers are enabled, then create a record for each trigger that you want to disable.

1. From **Setup**, in the **Quick Find/Search** box, enter Custom Settings.
2. Click the **Custom Settings** link.
3. In the Alphabetical link menu, click **T** to locate the trigger setup custom setting.
4. Disable the triggers.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d311572e54">
                  <p style="margin-bottom:0;">If you want to disable...</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d311572e59">
                  <p style="margin-bottom:0;">Then set...</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If you want to disable..." class="slds-cell-wrap" style="vertical-align:top;" headers="d311572e54 ">
                  <p style="margin-bottom:0;">All Vlocity Telco triggers</p>
                </td>
                <td data-label="Then set..." class="slds-cell-wrap" style="vertical-align:top;" headers="d311572e59 ">
                  <p>ALLTriggers to OFF.</p>
                  <p style="margin-bottom:0;">All Vlocity Telco triggers are disabled. You are finished with this procedure.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="If you want to disable..." class="slds-cell-wrap" style="vertical-align:top;" headers="d311572e54 ">
                  <p style="margin-bottom:0;">Select Vlocity Telco triggers only</p>
                </td>
                <td data-label="Then set..." class="slds-cell-wrap" style="vertical-align:top;" headers="d311572e59 ">
                  <p>ALLTriggers to ON.</p>
                  <p>CMT.DisableAllTriggers to OFF.</p>
                  <p style="margin-bottom:0;">Individual triggers to be disabled, as described in the following steps.</p>
                </td>
              </tr>
            </tbody>
          </table>
5. Click **New**.
6. For the trigger you want to disable, add the trigger handler name and set the trigger to **OFF**.
    
    For a list of Telco triggers and handler names, see Telco Triggers.
7. Save the record.
8. Repeat steps 5 to 7 for each Telco trigger that you want to disable.