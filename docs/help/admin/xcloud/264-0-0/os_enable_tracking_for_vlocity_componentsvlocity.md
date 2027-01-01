---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8383496a19ad961952db9650bfb7b8f4921d47095ca83b0818e0e406255325f9
title: Enable Tracking for Components (Omnistudio for Managed Packages) (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_tracking_for_vlocity_componentsvlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_tracking_for_vlocity_componentsvlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95239de8b1a4c5e8bcefd0e34f4b4bd5b1b8055b80f8019ffe42ea6d162af45c
description: For the managed package runtime, you can enable tracking for components by configuring triggers.
products:
  - Omnistudio
release: "264"
---
# Enable Tracking for Components (Omnistudio for Managed Packages) (Managed Package)

For the managed package runtime, you can enable tracking for components by configuring triggers.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

These steps apply if you use Omnistudio for Managed Packages.

1. Go to Setup.
    
    - In Lightning Experience, click the gear icon and select **Setup** from the menu.
    - In Salesforce Classic, click the user menu and select **Setup** from the menu.
2. In the Quick Find field, enter Custom Settings.
3. Click **Custom Settings**.
4. Click the letter **T** in the index across the top.
5. To the left of **Trigger Setup**, click **Manage**.
6. Click **New**.
7. Enter one of the following settings in the **Name** field.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122280e142">
                  <p style="margin-bottom:0;">Vlocity Component Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122280e148">
                  <p style="margin-bottom:0;">Trigger Name</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Vlocity Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d122280e142 ">
                  <p style="margin-bottom:0;">Omniscripts</p>
                </td>

                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d122280e148 ">
                  <p style="margin-bottom:0;">Track.Omniscript</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Vlocity Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d122280e142 ">
                  <p style="margin-bottom:0;">Integration Procedures</p>
                </td>

                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d122280e148 ">
                  <p style="margin-bottom:0;">Track.IntProc</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Vlocity Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d122280e142 ">
                  <p style="margin-bottom:0;">Flexcards</p>
                </td>

                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d122280e148 ">
                  <p>Track.CardFramework</p>
                  <p style="margin-bottom:0;">Track.CardPreview</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Vlocity Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d122280e142 ">
                  <p style="margin-bottom:0;">Intelligence</p>
                </td>

                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d122280e148 ">
                  <p style="margin-bottom:0;">Track.Acuity</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    You can enable tracking for specific events of specific component types. For example, to enable only StepActionTime events for Omniscripts, create a `Track.OmniScript.StepActionTime` trigger.
    
    You can enable tracking for specific Integration Procedures using a trigger of the format `Track.Type_SubType`. For example, if the Type is CheckContact and the SubType is CreditScore, the trigger name would be `Track.CheckContact_CreditScore`. When one Integration Procedure calls another, and you enable tracking only in the calling Integration Procedure, events in the called Integration Procedure are also tracked.
8. Check the **Trigger On** box.
9. Click **Save**.
10. Repeat steps 6 through 9 for each trigger you want to add.