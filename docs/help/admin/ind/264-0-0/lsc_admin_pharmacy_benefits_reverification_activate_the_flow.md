---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d98cd8205dd2beebaabd54d1600ef3b4de9c6badfe3d7c28aabe5c34af2ba183
title: Clone, Activate, and Configure Benefit Reverification Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_reverification_activate_the_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_reverification_activate_the_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bbc7aae0cc01e73a4c72833662dd546ef31b9811ad776c6c4f449a0a768849b
description: Pharmacy Benefits Reverification uses various flows to automate your tasks. Clone and activate the default flows. To send assessments to patients and payors, update the Experience Cloud site URL in the Reverify Benefits orchestrator flow.
products:
  - Life Sciences
release: "264"
---
# Clone, Activate, and Configure Benefit Reverification Flows

Pharmacy Benefits Reverification uses various flows to automate your tasks. Clone and activate the default flows. To send assessments to patients and payors, update the Experience Cloud site URL in the Reverify Benefits orchestrator flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Health Cloud or Life Sciences Cloud license. It's also available with these add-on licenses: Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, Einstein GPT Trust, Genie Data Platform Starter, and Einstein GPT Prompt Builder.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d140326e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d140326e66 ">To activate or deactivate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d140326e66 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Verify that the Initiate Benefit Reverification flow is active. If it isn’t active, activate it.
3. Clone the Copy Care Benefit Verify Request Fields flow, and then activate it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note In Object Manager, check the care program page layout to make sure that your program leads can see the Reverify Pharmacy Benefits action. If the Reverify Pharmacy Benefits action isn’t visible to your users, drag it from Mobile & Lightning Actions to the care program page layout.
4. Similarly, clone and activate all the flows listed.
    1. Reverify Benefits
    2. Publish Care Benefit Verify Request Status Change Event
    3. Process Electronic Benefits Verification
    4. Update Coverage Details
    5. Wait for Care Benefit Verify Request Status Change
5. Update the Experience Cloud Site URL in the Reverify Benefits flow orchestrator.
    1. From Setup, in the Quick Find box, enter Life Sciences for life sciences cloud or Health Cloud for health cloud, and then select **Patient Support Program Settings**.
    2. Copy the Experience Cloud Site URL.
    3. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    4. Select **Reverify Benefits**.
    5. In flow builder, click **Toggle Toolbox**, and then click the **Assessment URL** variable.
    6. Under Default Value, paste the Experience Cloud Site URL that you copied.
    7. Click **Done**.
    8. Save and activate the flow.

#### See Also

- [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&language=en_US)
- [Automate Complex Processes with Orchestrations](https://help.salesforce.com/s/articleView?id=platform.orchestrator_flow_orchestrator.htm&language=en_US)
- [Agentforce for Pharmacy Benefits Reverification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_agentforce.htm&language=en_US)
- [Set Up Agentforce for Pharmacy Benefits Reverification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_agentforce_setup.htm&language=en_US)
- [Pharmacy Benefits Reverification Flows](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_agentforce_flows.htm&language=en_US)