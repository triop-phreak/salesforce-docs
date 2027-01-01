---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc4e0895fdf6190d797727bb5eb3c6aa93f419ececf344e8c1485add4c294817
title: Update the Flow to Call the Apex Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_update_flow_to_call_apex_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_update_flow_to_call_apex_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c69e37f1f0ee32bb67f9e40be2ff708cee83ec229fd6da5a5156901d3f856a6
description: Call the Apex class to send an email with attachment to the policyholder when a case is closed by updating the Send Email with Attachment To Policy Holder action in the Flow.
products:
  - Financial Services
release: "264"
---
# Update the Flow to Call the Apex Class

Call the Apex class to send an email with attachment to the policyholder when a case is closed by updating the Send Email with Attachment To Policy Holder action in the Flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55446e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e46 ">To activate the
              Proof
              of Insurance Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e46 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. Open the orchestration that you created by cloning the Process Insurance Proof Request orchestration.
2. Select **Notify Account and Close Case**.
3. Click **Open Flow in Flow Builder**.
4. Click **Send Email with Attachment To Policy Holder**.
5. Click the plus symbol between the Send Email with Attachment to Policy Holder action and the Is Email Sent with Attachment decision element.
6. Click **Action**.
7. Search for and select the **Send Email to User with Attachment** apex action.
8. Enter these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55446e101">FIELD NAME</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55446e103">VALUE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e101 ">Label</td>
                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e103 ">Send Email with Attachment To Policy Holder</td>
              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e101 ">API Name</td>
                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e103 ">SendEmailWithAttachmentToPolicyHolder</td>
              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e101 ">Description</td>
                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e103 ">Calls an action that sends an email with attachment to the
                  policyholder when a case is closed.</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d55446e101 d55446e103 ">&nbsp;</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d55446e101 d55446e103 ">Store Output Values (Show advanced
                  options)</td>
              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e101 ">output</td>
                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e103 ">emailAttachmentStatus</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d55446e101 d55446e103 ">&nbsp;</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d55446e101 d55446e103 ">Set Input Values for the Selected
                  Action</td>
              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e101 ">CaseId</td>
                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e103 ">caseId</td>
              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e101 ">Email Body</td>
                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e103 ">ClosureEmailBodyTextTemplate</td>
              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e101 ">Email Subject</td>
                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e103 ">ClosureEmailSubjectTextTemplate</td>
              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e101 ">Send To Email Id</td>
                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e103 ">accountEmail</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d55446e101 d55446e103 ">&nbsp;</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d55446e101 d55446e103 ">Show advanced options</td>
              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e101 ">Manually assign variables</td>
                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d55446e103 ">Select</td>
              </tr>
            </tbody>
          </table>
9. Save the flow.