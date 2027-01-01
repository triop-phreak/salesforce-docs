---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33b5f70bd00e10a7e99dfa42cf3d90f19765f2cee15bcfc4b557da0849815f2a
title: Turn On Advanced Document Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_document_validation_enable_advanced_document_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_document_validation_enable_advanced_document_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5805350aa52bb5ed0902f6955b63bec3b34e16330138d3df3cbb2440825e485f
description: To improve the validation accuracy of document checklist items, use Advanced Document Validation to focus on required data points across related records.
products:
  - Financial Services
release: "264"
---
# Turn On Advanced Document Validation

To improve the validation accuracy of document checklist items, use Advanced Document Validation to focus on required data points across related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions that have <span>Financial Services Cloud</span> enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d236402e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236402e69 ">To turn on Advanced Document Validation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236402e69 ">
              <p>Financial Services Cloud Extension OR FSC Sales OR FSC Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Document
                Checklist Item permission set.</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Assign the Document Checklist item permission set to your users. See [Assign the Document Checklist Permission Set](https://help.salesforce.com/s/articleView?id=ind.admin_enable_dci_permissions.htm&language=en_US).
- Grant create and edit access to the Document Checklist Item Validated Target object.
- Create Document Category and Document Type and associate it with Document Checklist Item.
- Make sure that the Document Checklist Item parent object is Party Profile, Applicant, Application Form Product, or Application Form.

1. From Setup, find and select **Advanced Document Validation Settings**.
2. Turn on Advanced Document Validation.