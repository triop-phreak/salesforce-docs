---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bf02756a50dcf6ca08a7bbb706e81625bad65aff78adc4775e21fd7da03153a
title: Activate and Deploy LWC OmniScripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_activate_and_deploy_an_lwc_omniscript_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_activate_and_deploy_an_lwc_omniscript_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ed261586a60729b21c7786feace09c389611e7efdee08abaf4fa0cafca01fe3
description: Make OmniScripts available to Experience Sites, Lightning Pages, custom LWCs, and Lightning tabs by activating and deploying the OmniScript. If an error occurs during deployment the OmniScript will deactivate.
products:
  - Insurance
release: "264"
---
# Activate and Deploy LWC OmniScripts

Make OmniScripts available to Experience Sites, Lightning Pages, custom LWCs, and Lightning tabs by activating and deploying the OmniScript. If an error occurs during deployment the OmniScript will deactivate.

If you're upgrading, complete this task to deploy each of your Active LWC OmniScripts.

1. From OmniScript, click **Activate** to activate the OmniScript and deploy the OmniScript automatically.
2. (Optional) Click **Deactivate**, and then **Activate** to redeploy the OmniScript and apply updates.
3. (Optional) Click **Deactivate**, and then **Activate** to redeploy the OmniScript and apply updates or resolve a deployment issue.
4. (Optional) Exclusive to the Classic Designer, if there is an issue with the deployment, redeploy the OmniScript by clicking the **Deploy LWC** button in the Script Configuration properties.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Ensure the OmniScript is active, then click the Deploy LWC button to redeploy the OmniScript.
5. After deploying your OmniScript, launch your OmniScript from one of these experiences:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35111e99">
                  Experience
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35111e102">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d35111e99 ">
                  <p style="margin-bottom:0;">Lightning pages</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35111e102 ">
                  <p style="margin-bottom:0;">Launch an OmniScript from a Lightning page using the standard OmniScript
                    component, the OmniScript's generated LWC, or the Vlocity
                    LWC OmniScript Wrapper component.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d35111e99 ">
                  <p style="margin-bottom:0;">Experience pages</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35111e102 ">
                  <p style="margin-bottom:0;">Launch an OmniScript from an Experience page using the standard OmniScript
                    component, OmniScript's generated LWC, or the Vlocity LWC
                    OmniScript Wrapper component.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d35111e99 ">
                  <p style="margin-bottom:0;">Embedded inside of a custom component</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35111e102 ">
                  <p style="margin-bottom:0;">Launch an OmniScript from a custom Lightning web component by
                    embedding the OmniScript's LWC.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d35111e99 ">
                  <p style="margin-bottom:0;">Off-Platform</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35111e102 ">
                  <p style="margin-bottom:0;">Run OmniScripts off-platform using OmniOut. Available beginning with Vlocity
                    Insurance and Health and Vlocity CME Summer
                    '20.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
6. (Optional) If an error occurs on the initial load of an OmniScript, in the OmniScript, click **Deactivate**, then click **Activate**. This redeploys the OmniScript.
7. (Optional) Map deployment errors using the Error Handling Framework.
    
    Error Mapping Example:
    
    Original error
    
    ![An example of the original error message.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/owc_deploy_error.png)
    
    Error Message Mapping a Path and Value to a new message
    
    ![The deployment error mapping.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/owc_deployment_error_mapping.png)
    
    New error message
    
    ![The new error message.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/owc_error_message.png)
8. (Optional) Click the dropdown arrow, and click **Download LWC** to view the metadata for the OmniScript.