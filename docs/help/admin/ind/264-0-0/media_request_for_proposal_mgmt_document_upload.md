---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4d46f2ac1f96eccb6b7b3e04ca0e2c45fd21bc38709606d9427a1b1bcab70b5
title: Upload the Request for Proposal Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_request_for_proposal_mgmt_document_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_document_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 333ccaac363d7a33d890af2deae04c6237aac54a9e2a19bc4df4e055c28d55b1
description: Add the documents that contain the information you want AI to extract. You can upload up to five files to a Request for Proposal (RFP), and each file can be up to 10 MB.
products:
  - Media
release: "264"
---
# Upload the Request for Proposal Documents

Add the documents that contain the information you want AI to extract. You can upload up to five files to a Request for Proposal (RFP), and each file can be up to 10 MB.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise, Performance, and Unlimited Editions with Media Cloud — Growth and Media Cloud — Advanced. This feature requires an Agentforce license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94754e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94754e60 ">To upload an RFP document</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94754e60 ">
              <p style="margin-bottom:0;">Manage Requests for Proposal</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the RFP record page, find the Files related list.
2. Click **Upload Files**.
3. Select one or more RFP documents and complete the upload.
4. Before you start extraction, confirm that every file appears in the related list.

Salesforce stores the uploaded documents as Salesforce Files and links them to the RFP record.