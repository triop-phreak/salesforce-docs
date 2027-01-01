---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d86b2135d8ebae8deda9b8454abb5bbb71e5f94266916fdf8f6fe4fca6f56f0a
title: Add the Email Apex Action to the Fulfillment Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_add_email_apex_action_to_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_add_email_apex_action_to_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29c2a5ec45ce6f2df100691d5c6323f584f1e38ba28783b8124af9cf043cb0e2
description: Call the Apex class to send an email with attachment to the policyholder when a case is closed by updating the Send Email with Attachment To Policy Holder action in the Flow.
products:
  - Financial Services
release: "264"
---
# Add the Email Apex Action to the Fulfillment Flow

Call the Apex class to send an email with attachment to the policyholder when a case is closed by updating the Send Email with Attachment To Policy Holder action in the Flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201511e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e75 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e75 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e75 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e75 ">Run Flows</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201511e183">FIELD NAME</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201511e186">VALUE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e183 ">Label</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e186 ">Send Email with Attachment To Policy Holder</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e183 ">API Name</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e186 ">SendEmailWithAttachmentToPolicyHolder</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e183 ">Description</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e186 ">Calls an action that sends an email with attachment to the policyholder when a case
                  is closed.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d201511e183 d201511e186 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d201511e183 d201511e186 ">Store Output Values (Show advanced options)</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e183 ">output</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e186 ">emailAttachmentStatus</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d201511e183 d201511e186 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d201511e183 d201511e186 ">Set Input Values for the Selected Action</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e183 ">CaseId</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e186 ">caseId</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e183 ">Email Body</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e186 ">ClosureEmailBodyTextTemplate</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e183 ">Email Subject</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e186 ">ClosureEmailSubjectTextTemplate</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e183 ">Send To Email Id</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e186 ">accountEmail</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d201511e183 d201511e186 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d201511e183 d201511e186 ">Show advanced options</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e183 ">Manually assign variables</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d201511e186 ">Select</td>

              </tr>
            </tbody>
          </table>
9. Save the flow.