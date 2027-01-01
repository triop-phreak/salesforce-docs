---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cefdda090cff01652c4f938976e888eab34a83c47a78e1358bad58f240b3c199
title: Add a Signature Flow Step (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_signature_flow_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_signature_flow_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf2ce8ccdc4c78b3caae67cf28f90c75fa483124299dc400ee8d75ccf2ec3be1
description: Signature flow steps determine the signing authority.
products:
  - Consumer Goods
release: "264"
---
# Add a Signature Flow Step (Enhanced Model)

Signature flow steps determine the signing authority.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95462e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e64 ">To add signature flow steps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Signature Template**.
2. Select a signature template.
3. In the Signature Flow Steps related list, click **New**.
4. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95462e132">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95462e135">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d95462e132 d95462e135 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e132 ">Signature Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e135 ">Name of the signature template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e132 ">Function</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e135 ">
                  <p>User role associated with a signature flow step. The options are: </p>
                  <ul>
                    <li>Cashier</li>
                    <li>Checker</li>
                    <li>Co-driver</li>
                    <li>Customer</li>
                    <li>Guard</li>
                    <li>Mobile User</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e132 ">Authentication</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e135 ">Determines whether data is required for a signature flow step.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e132 ">Sort</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e135 ">Numeric sorting definition to sort the list of signature flow steps.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e132 ">Signature</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e135 ">Indicates whether a signature is mandatory for the flow step.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e132 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e135 ">Sales org of a signature flow step.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d95462e132 d95462e135 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e132 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95462e135 ">Description of a signature flow step in the languages configured for the sales
                  org.</td>

              </tr>
            </tbody>
          </table>
5. Save your changes.