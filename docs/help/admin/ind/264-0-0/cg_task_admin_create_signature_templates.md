---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc6dd7dd2f3d4c497afc2a29447bff5590663a02355abde7305db6d4f4cb1707
title: Create a Signature Template (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_signature_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_signature_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1661b5568e6a9bcd2cda3081611a751e20a4159ed096ee852e9ab99a4f2dff94
description: Signature templates have attributes, such as name, description, state, and sales org.
products:
  - Consumer Goods
release: "264"
---
# Create a Signature Template (Enhanced Model)

Signature templates have attributes, such as name, description, state, and sales org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20013e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e64 ">To create signature templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Signature Templates**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20013e120">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20013e123">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d20013e120 d20013e123 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e120 ">Signature Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e123 ">Name of the signature template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e120 ">Print Automatically</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e123 ">Indicates whether a report is printed automatically during release.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e120 ">Capture Location</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e123 ">Indicates whether the location of a user is recorded using GPS coordinates.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e120 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e123 ">Indicates whether the signature template is active.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e120 ">Mobility Relevant</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e123 ">Indicates whether a template can be used in the mobile app.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e120 ">Attribute Set</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e123 ">Attribute set of a signature.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e120 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e123 ">Sales org of a signature template.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d20013e120 d20013e123 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e120 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20013e123 ">Description of a signature template in the languages configured for the sales
                  org.</td>

              </tr>
            </tbody>
          </table>
3. Save your changes.

- **[Add a Signature Flow Step (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_signature_flow_steps.htm&release=264.0.0&type=5)**  
    Signature flow steps determine the signing authority.