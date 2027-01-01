---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 913b698cfa92c75b25606d326c4fea3b042b6e6f68d14670ea6666648bb87b86
title: Turn On AI-Powered Document Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_document_validation_turn_on_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_document_validation_turn_on_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88b428e85dfaf7160b2a0ca4c1edb1aed00a4c0bff358d2879494cc6b2a68c19
description: Activate the generative AI engine that compares extracted document data against your Salesforce records. This step requires specific permissions and a connection to Einstein generative AI.
products:
  - Financial Services
release: "264"
---
# Turn On AI-Powered Document Validation

Activate the generative AI engine that compares extracted document data against your Salesforce records. This step requires specific permissions and a connection to Einstein generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions that have <span>Financial Services Cloud</span> enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32794e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32794e71 ">To enable AI-Powered Document Validation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32794e71 ">
              <p>Financial Services Cloud Comprehensive OR FSC Sales OR FSC
                Service</p>
              <p>AND</p>
              <p>Einstein for Financial Service Addon</p>
              <p>AND</p>
              <p>Document
                Checklist Item</p>
              <p>AND</p>
              <p>Data Cloud Architect</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt
                Template Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Advanced Document Validation Settings**.
2. Turn on **AI-Powered Document Validation**.