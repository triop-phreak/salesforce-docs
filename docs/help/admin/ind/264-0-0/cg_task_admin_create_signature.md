---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7223c9e5cdaaa00aecd83099fd0bc4ec892aba485bfbdbc05ec3c5dfaa958ad0
title: Create a Signature (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_signature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_signature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76979a0df82618080b6424f1f961067c5b14eee95b873f32a83b2baec12f6971
description: Create signatures that can be synced and added to invoices. Add signature flows to signatures.
products:
  - Consumer Goods
release: "264"
---
# Create a Signature (Enhanced Model)

Create signatures that can be synced and added to invoices. Add signature flows to signatures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107926e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e64 ">To create signatures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Signature**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107926e120">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107926e123">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d107926e120 d107926e123 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e120 ">Reference Object Phase</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e123 ">Name of a reference object phase.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e120 ">Order</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e123 ">Name of an order.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e120 ">User</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e123 ">Name of a user.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e120 ">Tour</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e123 ">Name of a tour.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e120 ">Signature Flow Step</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e123 ">Name of a signature flow step.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e120 ">Customer</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e123 ">Name of a customer.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e120 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107926e123 ">Name of the signatory.</td>

              </tr>
            </tbody>
          </table>
3. Save your changes.

- **[Define a Signature Attribute (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_define_signature_attributes.htm&release=264.0.0&type=5)**  
    Define the attributes to record for a signature.