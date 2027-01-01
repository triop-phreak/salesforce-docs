---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63d5903692a7aaa0bb114beeae271d6035203cf4f1bfabd758f42e78166e8b91
title: Extract Request for Proposal Details with AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_request_for_proposal_mgmt_extract_with_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_extract_with_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fe7a1e09e15c575ca784a302df4ef74c32c0116c7b5ad0f041346273be2968a
description: Specify whether to extract all supported Request for Proposal (RFP) details or only the fields you need. If the RFP has multiple documents or document versions, you can also limit extraction to specific files.
products:
  - Media
release: "264"
---
# Extract Request for Proposal Details with AI

Specify whether to extract all supported Request for Proposal (RFP) details or only the fields you need. If the RFP has multiple documents or document versions, you can also limit extraction to specific files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise, Performance, and Unlimited Editions with Media Cloud — Growth and Media Cloud — Advanced. This feature requires an Agentforce license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12275e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12275e60 ">To extract RFP details with AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12275e60 ">
              <p style="margin-bottom:0;">Manage Requests for Proposal</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the RFP record page, in the Related tab, click **Extract with AI**.
2. If you uploaded multiple RFPs, select the file from **Select Files for Extraction** and click **Extract**.
3. In the **Extract RFP Summary with AI** confirmation window, review the generated summary.
4. To edit information, click **Edit Summary** and update it.
5. Click **Create New Version**.

Salesforce saves the summary as a version associated with the RFP. To see its versions, open the RFP's related records and find the request for proposal summary versions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

AI-generated content can be inaccurate and can vary between extractions. Review the extracted values before you create a summary version.