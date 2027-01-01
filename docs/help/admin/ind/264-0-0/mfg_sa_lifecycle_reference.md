---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff9c35fbec23b3be96c9e42dc42f6cbff23045d68a07ece4bab826f4fb727f2d
title: What Are the Stages in a Sales Agreement’s Lifecycle?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_lifecycle_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_lifecycle_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 916b8541a2a01e3432bd544eba53d1f3c037737c80e1479c9dadc023954f46cc
description: The status of a sales agreement represents the stage of a sales agreement. The status of a sales agreement determines agreement term values that users can edit and if users can add products or categories to the sales agreement. If your admin set up an approval process for sales agreements, get a sales agreement approved during the agreement’s inception and when its agreement terms are updated.
products:
  - Manufacturing
release: "264"
---
# What Are the Stages in a Sales Agreement’s Lifecycle?

The status of a sales agreement represents the stage of a sales agreement. The status of a sales agreement determines agreement term values that users can edit and if users can add products or categories to the sales agreement. If your admin set up an approval process for sales agreements, get a sales agreement approved during the agreement’s inception and when its agreement terms are updated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Stages in a Sales Agreement’s Lifecycle

You can edit sales agreement metric values in two ways.

- Edit cells in the agreement terms table
- Edit metric fields in Sales Agreement Product records

The values that you can edit in the agreement terms table and in sales agreement product records are determined by the status of the sales agreement.

Review the stages of a sales agreement, what they mean, the values that you can update in different stages, and if you can add and delete products in different stages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:18.488745980707392%">
          <col style="width:23.472668810289385%">
          <col style="width:23.472668810289385%">
          <col style="width:16.07717041800643%">
          <col style="width:18.488745980707392%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65084e101">Stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65084e104">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65084e107">Editable Metrics</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65084e110">Add Products?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65084e113">Delete Products?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e101 ">Draft</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e104 ">The agreement terms of a sales agreement in the Draft status aren’t finalized. When
              you create a sales agreement, it is in the Draft status.</td>

            <td data-label="Editable Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e107 ">
              <ul>
                <li>In Agreement Terms Table: You can edit planned quantity, sales price, discount
                  percentage, and custom metric values such as inventory. You can update metric values for
                  all schedules.</li>

                <li>In Sales Agreement Product Records: You can edit initial total quantity, initial
                  planned amount, sales price, discount percentage, and custom metrics of a sales agreement
                  product.</li>

              </ul>
            </td>

            <td data-label="Add Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e110 ">Yes</td>

            <td data-label="Delete Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e113 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e101 ">Approved</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e104 ">The agreement terms of a sales agreement in the Approved status are finalized. Sales
              agreements can be self-approved by users or submitted for approval through an approval
              process.</td>

            <td data-label="Editable Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e107 ">
              <ul>
                <li>In Agreement Terms Table: You can edit custom metric values such as inventory. You can
                  update custom metric values for only future schedules.</li>

                <li>In Sales Agreement Products Records: You can edit custom metrics of a sales agreement
                  product.</li>

              </ul>
            </td>

            <td data-label="Add Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e110 ">No</td>

            <td data-label="Delete Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e113 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e101 ">Activated</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e104 ">An approved sales agreement automatically gets activated on its start date. A sales
              agreement can’t be activated before its start date.</td>

            <td data-label="Editable Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e107 ">
              <ul>
                <li>In Agreement Terms Table: You can edit planned quantity, sales price, discount
                  percentage, and custom metric values such as inventory. You can update metric values for
                  only future schedules.</li>

                <li>In Sales Agreement Products Records: You can edit custom metrics of a sales agreement
                  product.</li>

              </ul>
            </td>

            <td data-label="Add Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e110 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">When you add products to an activated sales agreement, its status changes to
                UnderRevision</p>
            </td>

            <td data-label="Delete Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e113 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e101 ">Under Revision</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e104 ">When you update the agreement terms or add products to a sales agreement in the Draft
              or Activated status, the status of the sales agreement is automatically changed to
              UnderRevision. The updates to a sales agreement are applied based on its approval.</td>

            <td data-label="Editable Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e107 ">
              <ul>
                <li>In Agreement Terms Table: You can edit planned quantity, sales price, discount
                  percentage, and custom metric values such as inventory. You can update metric values for
                  only future schedules.</li>

                <li>In Sales Agreement Products Records: You can edit custom metrics of a sales agreement
                  product.</li>

              </ul>
            </td>

            <td data-label="Add Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e110 ">Yes</td>

            <td data-label="Delete Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e113 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">You can only delete products that are added when the Sales Agreement is under
                revision</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e101 ">Expired</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e104 ">An activated sales agreement automatically expires on its end date. You can't expire
              an agreement before the end date. You can’t edit a sales agreement in the Expired
              status.</td>

            <td data-label="Editable Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e107 ">
              <ul>
                <li>In Agreement Terms Table: You can edit custom metric values such as inventory. You can
                  update custom metric values for only future schedules.</li>

                <li>In Sales Agreement Products Records: You can edit custom metrics of a sales agreement
                  product.</li>

              </ul>
            </td>

            <td data-label="Add Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e110 ">No</td>

            <td data-label="Delete Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e113 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e101 ">Cancelled</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e104 ">You can’t edit a sales agreement in the Cancelled status. Actuals for a sales
              agreement are recalculated after it’s cancelled.</td>

            <td data-label="Editable Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e107 ">
              <ul>
                <li>In Agreement Terms Table: You can edit custom metric values such as inventory. You can
                  update metric values for only future schedules.</li>

                <li>In Sales Agreement Products Records: You can edit custom metrics of a sales agreement
                  product.</li>

              </ul>
            </td>

            <td data-label="Add Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e110 ">No</td>

            <td data-label="Delete Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e113 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e101 ">Renewed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e104 ">Renew a sales agreement to create another sales agreement with the same planned values
              for all products or categories. Renew a sales agreement when it’s activated, under revision,
              or expired. Renew a sales agreement during its renewal period, as defined in the Sales
              Agreement settings in Setup. You can edit the agreement terms of the renewed sales
              agreement. A sales agreement created by renewing another sales agreement is in the Draft
              status.</td>

            <td data-label="Editable Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e107 ">—</td>

            <td data-label="Add Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e110 ">—</td>

            <td data-label="Delete Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e113 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e101 ">Deleted</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e104 ">You can delete a sales agreement record. You can delete a sales agreement only if it
              doesn’t have any active orders associated with it.</td>

            <td data-label="Editable Metrics" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e107 ">—</td>

            <td data-label="Add Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e110 ">—</td>

            <td data-label="Delete Products?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65084e113 ">—</td>

          </tr>
        </tbody>
      </table>

## What Happens When You Update the Agreement Terms of a Sales Agreement?

You can add products or categories and revise the agreement terms of a sales agreement in the Draft or Activated status. When you update an activated sales agreement, its status automatically changes to UnderRevision. To reactivate the sales agreement, you must get the sales agreement approved. Here’s how the updates to a sales agreement apply based on its approval.

- Approved: The updates to a sales agreement can be approved by changing its status to Approved. After the changes are approved, the status of the sales agreement changes to Activated and the values are updated in the agreement terms.
- Rejected: The updates to a sales agreement can be rejected by changing its status to Rejected. If the changes are rejected, the status of the sales agreement changes to Activated but the changed values aren’t retained.