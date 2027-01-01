---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68acef649f5e9f865a47eaee2a12c2b78bb0d2ca5efa433e89abc134fbf53ff3
title: Configure Rolling or Lifetime Policy Limits and Deductibles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_rolling_policy_limits_and_deductibles_618842.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_rolling_policy_limits_and_deductibles_618842.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c66f6c33455073fd5cedc3c986b5d4c3c63c8c0b5990ae4f8f65801504c3bb88
description: Track policies that cap a benefit over a rolling time period. For example, set a limit of two cleanings every 12 months for dental coverage.
products:
  - Insurance
release: "264"
---
# Configure Rolling or Lifetime Policy Limits and Deductibles

Track policies that cap a benefit over a rolling time period. For example, set a limit of two cleanings every 12 months for dental coverage.

You can use rolling 12-month limits and deductibles out of the box, and configure additional rolling time periods for any number of days or months. The amount that accumulates toward a limit or deductible on a current policy rolls over into the limit or deductible on a new policy version.

For each rolling time period:

- Create an Insurance Term Configuration record in Custom Metadata Types.
- Add the record value to the Vlocity Attribute object's Duration Type picklist.

1. From Setup, in the Quick Find box, enter Custom Metadata Types, and then select **Custom Metadata Types**.
2. Find **Insurance Term Configuration**, then click **Manage Records** next to it.
3. Click **New**.
    
    ![New button on Insurance Term Configurations list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_instermconfigs.png)
4. Enter details about the rolling time period.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Label</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">A description of the rolling time period, for example Rolling 24 Month or Rolling 36 Month. </p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Insurance Term Configuration Name</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">API name. You can accept the default value or edit it. Use this value when you add the rolling time period to the Vlocity Attribute object's Duration Type picklist. </p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Duration Unit of Measure</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">How to measure the time period, in days or months.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Duration Value</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">The number of days or months in the time period.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Type</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;"><strong class="uicontrol">Rolling</strong>.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Example of Rolling 24 Months configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_instermconfig_rolling24mos.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip
    
    If **Duration Unit of Measure**, **Duration Value**, and **Type** are missing from the configuration, click the quick access menu and choose **Edit Layout** to add these fields to the page layout.
    
    ![Example of configuration with quick access menu expanded](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_instermconfig_rolling24mos_editlayout.png)
5. In the Quick Find box, enter Object Manager, and then select **Object Manager**. Then find and select **Vlocity Attribute**.
6. Click **Fields & Relationships**, then find and select **Duration Type**.
7. Scroll to the field values and click **New**.
    
    ![New option above Duration Type picklist values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_vattributedurationtype_values.png)
8. For the picklist value, enter the API name of the rolling time period record. Make sure this value matches the record's **Insurance Term Configuration Name** exactly, not the **Label**.
    
    ![Rolling\_24\_Month value in Add Picklist Values window for Duration Type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_vattributedurationtype_addpicklistvalue.png)

Users who configure power attributes can select the rolling time periods that you configure and add to the duration type picklist.

![Rolling 24 Month duration type in a power attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_powerattrib_rollingdurationtype_800.png)