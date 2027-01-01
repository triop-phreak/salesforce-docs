---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d519c9c974eabdb3ddcbb970bad652c0c71285e34393ae332ab25fb2073288c3
title: Create Fee Reversal Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_fee_reversal_create_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_create_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cc278f1d36d245c31c76d904142a4a6039a20c67f874c9941997dce88fdf0f7
description: To give your users quick access to the Fee Reversal OmniScript, create an action launcher deployment that uses the service process template. If you have an existing action launcher deployment, add the Fee Reversal OmniScript to it.
products:
  - Financial Services
release: "264"
---
# Create Fee Reversal Action

To give your users quick access to the Fee Reversal OmniScript, create an action launcher deployment that uses the service process template. If you have an existing action launcher deployment, add the Fee Reversal OmniScript to it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182388e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182388e38 ">To set up Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182388e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case
                and Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182388e38 ">To use Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182388e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case, and
                Service Catalog Request Items objects: Read, Create, Edit, Delete</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Action Launcher, then click **Action Launcher**.
    
    If you can’t see Action Launcher, you need the Industries Service Excellence permission set. Contact your Salesforce Admin for help.
2. Click **New Deployment** or edit an existing deployment.
3. Click **Next**.
4. Enter a Label and API Name.
    
    ![New deployment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_action_launcher.png)
5. In Guidance to Show, select **Flows and Quick Actions** and **OmniScripts**.
6. Click **Next**.
7. In the Available Objects list, select **Account** and move it to the Selected Objects list.
    
    The selected objects determine the objects where you can show the action.
8. Click **Next**.
9. In Select actions to add, select all the actions.
10. Click **Next**.
11. In Select frequently used actions, select Action API Name **/FSC/FeeReversal/English** Omniscript.
    
    The OmniScript must be active to see it in the list.
    
    If you created a unique OmniScript with a different name, select your customized OmniScript.
12. Click **Save**.

#### See Also

- [_Salesforce Help_: Action Launcher](https://help.salesforce.com/s/articleView?id=ind.the_action_launcher_component.htm&type=5&language=en_US)