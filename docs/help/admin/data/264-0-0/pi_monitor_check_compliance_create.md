---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3e410afa8ee4c94f8c71f61def5a1db25ca8bd41301ecaf2c8c6dd26570859e
title: Create Risks, Obligations, and Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_check_compliance_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b2f617f529a002bf835572584b966ecad8641db01ddd4603fbe2c01e7fad5c5
description: Create the compliance items that represent your rules. A control defines the rule that checks; risks and obligations describe the objectives a control supports.
release: "264"
---
# Create Risks, Obligations, and Controls

Create the compliance items that represent your rules. A control defines the rule that checks; risks and obligations describe the objectives a control supports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>.</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9676e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9676e52 ">To create compliance items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9676e52 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

The Compliance Center is an add-on feature, available only if you have the corresponding license. For an overview, see [Check Compliance](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance.htm&release=264.0.0&type=5 "Monitor the fulfillment or violation of your service level agreements (SLAs) and regulatory requirements. In the Compliance Center, define the risks, obligations, and controls that represent your rules, and then check every case in your event logs against them.").

You can create risks and obligations to document your objectives, but a control is required before you can run a compliance check. To model how objectives and rules relate, add a control to a risk after you create both.

1. In the Portal navigation panel, click **Compliance Center**.
2. Create a risk or an obligation.
    1. Click **Add new** > **New item**, and select **Risk** or **Obligation**.
    2. Enter the name, ID, state, and description.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
        
        Note To apply the item to a subset of cases, select the option to apply it to a subpopulation of process cases.
    3. Click **Save**.
3. Create a control.
    1. Click **Add new** > **New item**, and select **Control**.
    2. Enter the control name, ID, state, and description.
    3. For a template-based control, select the template type and configure the rule.
        
        - **Sequence Flow**—an activity precedes another. For example, "EDD Check" precedes "Approve Funds Clearance."
        - **Duration**—an activity or sequence completes within a time limit. For example, a decision occurs within 4 weeks of application submission.
        - **Data**—an attribute value meets a condition. For example, a payment amount is less than a specified threshold.
        - **Resources**—a specific role or resource performs an activity.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
        
        Note To combine rules, click the add icon inside a block for AND conditions, or outside the block for OR conditions.
    4. For a filter-based control, click **Filter** for the control type and enter a filter description. You define the filter when you assign the control to a log.
    5. Click **Save**.
4. To add a control to a risk, click the risk, click the edit icon, click **Add control**, select the control, click **Select**, and click **Save**.

To create many compliance items at once, click **Add new** > **Register upload** and upload a UTF-8 CSV file with columns for name, description, type, and Item ID, plus an optional Linked ID to link risks or obligations to controls. Map the columns to the system fields, click **Upload**, and then define the control templates and assign the controls to logs.

Next, [Run a Compliance Check](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_run.htm&release=264.0.0&type=5 "Operationalize a control by assigning it to an event log. creates a compliance rule and checks every case in the log automatically.").