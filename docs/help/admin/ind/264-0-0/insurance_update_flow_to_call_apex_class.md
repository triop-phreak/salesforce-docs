---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 995d23fdbc8248823c92e979303d64dcb0663fb9f4670188aac16b8759962dbb
title: Update the Flow to Call the Apex Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_update_flow_to_call_apex_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_update_flow_to_call_apex_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2b44b1a254ca1aeb21594c3270ad8cd5e753b0b51fb6f6a798f769f29ce7604
description: Update the Send Email with Attachment To Policy Holder action in the Flow to call the Apex class to send an email with attachment to the policyholder when a case is closed.
products:
  - Insurance
release: "264"
---
# Update the Flow to Call the Apex Class

Update the Send Email with Attachment To Policy Holder action in the Flow to call the Apex class to send an email with attachment to the policyholder when a case is closed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> editions where Financial Services Cloud license is enabled with FSC Insurance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong>USER PERMISSIONS NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To set up the Request Insurance Proof service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Industries Service Process, Industry Service Excellence, Omnistudio, Case,
                Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>FSC Insurance</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension OR FSC Sales</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To use Request Insurance Proof service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Industries Service Process, Industry Service Excellence, Omnistudio, Case,
                Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>FSC Insurance</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension OR FSC Sales </p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the cloned orchestration that you created.
2. Select **Notify Account and Close Case**.
3. Click **Open Flow in Flow Builder**.
4. Click **Send Email with Attachment To Policy Holder**.
5. Click the plus symbol between the Send Email with Attachment to Policy Holder action and the Is Email Sent with Attachment decision element.
6. Click **Action**.
7. Search for and select the **Send Email to user with attachment** apex action.
8. Enter these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d360982e213">FIELD NAME</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d360982e216">VALUE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e213 ">Label</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e216 ">Send Email with Attachment To Policy Holder</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e213 ">API Name</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e216 ">SendEmailWithAttachmentToPolicyHolder</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e213 ">Description</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e216 ">Calls an action that sends an email with attachment to the policy holder when a case is closed.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d360982e213 d360982e216 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d360982e213 d360982e216 ">Store Output Values (Show advanced options)</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e213 ">output</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e216 ">emailAttachmentStatus</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d360982e213 d360982e216 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d360982e213 d360982e216 ">Set Input Values for the Selected Action</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e213 ">CaseId</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e216 ">caseId</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e213 ">Email Body</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e216 ">ClosureEmailBodyTextTemplate</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e213 ">Email Subject</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e216 ">ClosureEmailSubjectTextTemplate</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e213 ">Send To Email Id</td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e216 ">accountEmail</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d360982e213 d360982e216 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d360982e213 d360982e216 ">Show advanced options</td>

              </tr>
              <tr class="">
                <td data-label="FIELD NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e213 ">Manually assign variables </td>

                <td data-label="VALUE" class="slds-cell-wrap" style="vertical-align:top;" headers="d360982e216 ">Select</td>

              </tr>
            </tbody>
          </table>
9. Save the flow.