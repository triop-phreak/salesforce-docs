---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6821bfc21092eecf4f398f6de3abebaf0376942ec90c476ede728865caa7f412
title: Emails About Flow Approval Process Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_troubleshoot_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29a90a04ba75fbe7cdedf2a27031f530fda5c3bcea5614278e0da14587eca067
description: When an approval submission's orchestration run fails, Salesforce sends an error email. The email is sent to either the admin who last modified the associated flow approval process or the Apex exception email recipients.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Emails About Flow Approval Process Errors

When an approval submission's orchestration run fails, Salesforce sends an error email. The email is sent to either the admin who last modified the associated flow approval process or the Apex exception email recipients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

The email includes the error message with details about the:

- Flow Approval Process
- Executed flow approval process elements
- Flows called from flow approval process steps

For an activated flow approval process, the error email also contains a link to show the failed orchestration run details in Flow Builder.

If an approval submission's orchestration run fails because of a flow it calls, then the recipients receive an error email for the flow approval process failure and an error email for the flow failure.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

```
Error element level_1 (FlowOrchestratedStage).
Invalid User reference

Flow Details

Flow API Name: Simple_Approval_2
Type: Approvals with Flow Orchestration
Version: 2
Status: Active
Org: Acme Hardware (00DWs000001kID7)

Flow Interview Details

Interview Label: Simple Approval 1/28/2025, 3:19 PM
Interview GUID: 1015777406f0500b9c734cf2043a194abf287f2-41f0
Current User: Admin User (005Ws000000qE6v)
Start time: 1/28/2025, 3:19 PM
Duration: 0 seconds

How the Interview Started
Orchestration Run ID: 0jEWs000000Cp0L
Admin User (005Ws000000qE6v) started the flow interview.
API Version for Running the Flow: 63
Some of this flow's variables were set when the interview started.
recordId = 02iWs000005LFpD
submitter = 005Ws000000qE6v
ENTER STAGE: level 1
ID: 0jFWs000000DFu5
Status: Error

APPROVAL STEP: manager approval
ID: 0jLWs000000FBnx
Status: Error
Entry Condition:
When the stage starts, the step starts
Condition evaluates to true
Assignment Type: User
Assigned To: {!test} (test)
Action:
standard_approvals__EvaluateApproval
Inputs:
ActionInput__RecordId = {!recordId} (02iWs000005LFpD)
ActionInput__CustomEmailSubject = null
ActionInput__CustomEmailBody = null
Outputs:
None.
Exit Condition:
When the assigned user has completed the action, the step is marked Completed
Condition evaluates to false
Screen Flow: standard_approvals__EvaluateApproval

Error Occurred: Invalid User reference

Salesforce Error ID: 923962389-687110 (-1301330857)
```