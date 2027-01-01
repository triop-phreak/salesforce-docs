---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be1aedf01599622224f17b642d86055f4f6a95d7d2ef00f3bd04f7e12bca4941
title: Verify Global Auto Number Settings Values for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_verify_global_auto_number_settings_values_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_global_auto_number_settings_values_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cb0b5ce26a3f9b7f5524cc9d04dd1d5fbf9e0c118866ea84258beef9f96667b
description: You probably have this custom setting already set up, but verify the global auto number setting values using this procedure.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Verify Global Auto Number Settings Values for CME Winter '23 and Later Releases

You probably have this custom setting already set up, but verify the global auto number setting values using this procedure.

1. From the Setup tab, in the Quick Find box, enter custom settings.
2. Click **Custom Settings**.
3. Click **Manage** next to Global Auto Number Settings.
4. Click **Edit** next to VlocityTermAutoNumber.
5. Verify that the following values are set.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75877e56">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75877e61">
                  <p style="margin-bottom:0;">Definition</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75877e56 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>
                <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d75877e61 ">
                  <p style="margin-bottom:0;">VlocityTermAutoNumber</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75877e56 ">
                  <p style="margin-bottom:0;">Increment</p>
                </td>
                <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d75877e61 ">
                  <p style="margin-bottom:0;">1</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75877e56 ">
                  <p style="margin-bottom:0;">LastGeneratedNumber</p>
                </td>
                <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d75877e61 ">
                  <p style="margin-bottom:0;">0</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75877e56 ">
                  <p style="margin-bottom:0;">LeftPadDigit</p>
                </td>
                <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d75877e61 ">
                  <p style="margin-bottom:0;">0</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75877e56 ">
                  <p style="margin-bottom:0;">Minimum Length</p>
                </td>
                <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d75877e61 ">
                  <p style="margin-bottom:0;">6</p>
                </td>
              </tr>
            </tbody>
          </table>