---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d756c94dde5419c93e267dd2a10a3e989603bed33132d0e8b2278aa0da21626
title: Submit a Request for Proposal by Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_request_for_proposal_mgmt_rfp_submit_by_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_rfp_submit_by_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f45cf947faa432227d33c2b04ffb52b14b43e93d91a456b4f5ee9414a506e12b
description: Send an RFP and its source documents to your organization’s designated Request for Proposal (RFP) email address. Salesforce creates the underlying records and sends you a confirmation with a link to the RFP. This integration uses Salesforce Email-to-Case. Salesforce associates the entire email thread with the RFP and adds it as a PDF document under Files. AI can then include message-body details, such as budget requirements, in the summary.
products:
  - Media
release: "264"
---
# Submit a Request for Proposal by Email

Send an RFP and its source documents to your organization’s designated Request for Proposal (RFP) email address. Salesforce creates the underlying records and sends you a confirmation with a link to the RFP. This integration uses Salesforce Email-to-Case. Salesforce associates the entire email thread with the RFP and adds it as a PDF document under Files. AI can then include message-body details, such as budget requirements, in the summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud — Growth and Media Cloud — Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37702e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37702e60 ">To export an RFP summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37702e60 ">Manage Requests for Proposal</td>

          </tr>
        </tbody>
      </table>

To submit RFPs by email, obtain the designated RFP email address from your Salesforce admin. Confirm that your organization configured Email-to-Case and the automation that creates an RFP from a case. Verify the supported senders, file types, and file sizes.

1. Create an email to the designated RFP email address.
2. Enter a subject that identifies the RFP.
3. In the message body, include any requirements that aren't in the attached files, such as budget considerations.
4. Attach the RFP documents and send the email.
5. After processing completes, open the confirmation email.
6. Click the link in the confirmation email to open the RFP record. Confirm that the attachments and email thread are associated with the RFP.
7. From the RFP summary area, start an extraction and select the email and files you want AI to analyze.
8. Review and edit the extracted values, then create a summary version.