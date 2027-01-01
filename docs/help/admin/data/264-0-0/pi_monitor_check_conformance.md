---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31e08d4556fa1061d5304a18fd0a135011d4bdedbca7cdc42144d8169d8cc991
title: Check Conformance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_check_conformance.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_conformance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea164e55798d2909e48d5476a238180633f2d53bacc4c809de83bf51fce27769
description: Analyze the relationship between the intended process behavior in a BPMN model and the actual behavior recorded in an event log to detect process deviations, violations, and modeling inconsistencies.
release: "264"
---
# Check Conformance

Analyze the relationship between the intended process behavior in a BPMN model and the actual behavior recorded in an event log to detect process deviations, violations, and modeling inconsistencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d13992e51">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13992e51 ">To check conformance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13992e51 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Your Apromore workspace requires both an event log and a BPMN model. See [Create a BPMN Model](https://help.salesforce.com/s/articleView?id=data.pi_visualize_create_bpmn.htm&release=264.0.0&type=5 "Build a structured Business Process Model and Notation (BPMN) model from your event log.").

Conformance checking detects deviations, violations, and modeling inconsistencies by comparing what actually happened, as recorded in the event log, against what the BPMN model specifies. Color coding overlays the deviations on the model to highlight problem areas.

1. In the Portal, select both the event log and the BPMN model.
2. Right-click and select **Check conformance**.
    
    The Conformance Checking window opens. Case variants are listed in the left panel and the process model appears in the main area.
3. Click a case variant in the left panel to highlight its deviations on the model.
    
    Color coding shows where the case variant deviates from the model.
    
    - Green marks activities performed as expected.
    - Yellow marks activities that occurred but that the model didn't expect.
    - Red marks activities that the model expects but that are missing from the log.
4. Click **Show Legend** to view the full color-coding key.
5. Sort the case variants to prioritize your investigation.
    1. Click the sort icon in the case variants panel.
    2. Sort by **Percentage**, **Cases**, **Alignment**, **Average duration**, or **Activity instances** in ascending or descending order.

#### See Also

- [Check Compliance](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance.htm&release=264.0.0&type=5 "Monitor the fulfillment or violation of your service level agreements (SLAs) and regulatory requirements. In the Compliance Center, define the risks, obligations, and controls that represent your rules, and then check every case in your event logs against them.")