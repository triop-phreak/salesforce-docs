---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91debc9b8e0f9dd90fe59290afadab268276587832d5f4dee002452b7f9e092f
title: Product Service Campaign Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_product_service_campaign_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_product_service_campaign_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90cad8e1bc0862ee565844d99cb132c4b670a8b73528c12ccf14c56c07a6e645
description: Product service campaigns and product service campaigns line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Product Service Campaign Fields

Product service campaigns and product service campaigns line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Product Service Campaign

Product service campaign defines the activities to be performed on a product, such as a product recall for safety issues or product defects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175138e78">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175138e81">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e78 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e81 ">The description of the product service campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e78 ">End date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e81 ">The date that the product service campaign ends on.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e78 ">Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e81 ">The owner of the product service campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e78 ">Priority</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e81 ">
              <p>The priority of the product service campaign. Available values are:</p>
              <ul>
                <li>Critical</li>
                <li>High</li>
                <li>Medium</li>
                <li>Low</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e78 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e81 ">The product associated with this product service campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e78 ">Product service campaign name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e81 ">The name of the product service campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e78 ">Start date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e81 ">The date that the product service campaign starts on.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e78 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e81 ">
              <p>The status of the product service campaign. The picklist includes the following
                values, which can be customized:</p>
              <ul>
                <li>New—Product service campaign created, but there’s no activity yet.</li>
                <li>In Progress—Product service campaign began.</li>
                <li>On Hold—Work is paused.</li>
                <li>Completed—Work is complete.</li>
                <li>Cannot Complete—Work couldn’t be completed.</li>
                <li>Closed—All work and associated activity is complete.</li>
                <li>Canceled—Work is canceled, typically before any work began.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e78 ">Status category</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e81 ">
              <p>The category that each status value falls into. The Status Category field has eight
                default values: seven values that are identical to the default Status values, and a None
                value for statuses without a status category. </p>
              <p>If you create custom Status values, you
                must indicate which category it belongs to. For example, you create a Waiting for Response
                value and decide that it belongs in the On Hold category.</p>
              <p style="margin-bottom:0;">To learn which processes
                reference Status Category, see <a href="https://help.salesforce.com/s/articleView?id=service.fs_status_categories.htm&amp;release=264.0.0&amp;type=5" title="Service appointments, work orders, and work order line items have two status-related fields—Status and Status Category—which come with the same standard values. Status categories, which are referenced in many field service processes, allow you to use custom status values while maintaining a consistent work classification for tracking, reporting, and business process management.">How are Status Categories Used?</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e78 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e81 ">
              <p>The type of the product service campaign. The picklist includes the following values,
                which can be customized: </p>
              <ul>
                <li>Modification—The asset requires an on-site alteration.</li>
                <li>Recall—The asset must be returned to the manufacturer for modification or upgrade.</li>
                <li>Service—The asset requires service. </li>
                <li>Upgrade—The asset requires updating. </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e78 ">Work type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e81 ">The work type associated with the product service campaign order. When a work type is
              selected, the product service campaign automatically inherits the work type’s Duration,
              Duration Type, and required skills.</td>

          </tr>
        </tbody>
      </table>

## Product Service Campaign Item

Represents a product service campaign's asset.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175138e255">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175138e258">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e255 ">Asset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e258 ">The asset associated with the product service campaign item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e255 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e258 ">The product associated with this product service campaign item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e255 ">Product service campaign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e258 ">The item’s parent product service campaign record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e255 ">Product service campaign item number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e258 ">The ID of the product service campaign item.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e255 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e258 ">
              <p>The status of the product service campaign. The default values are:</p>
              <ul>
                <li>New—Product service campaign created, but there’s no activity yet.</li>
                <li>In Progress—Product service campaign began</li>
                <li>On Hold—Work is paused.</li>
                <li>Completed—Work is complete.</li>
                <li>Cannot Complete—Work couldn’t be completed.</li>
                <li>Closed—All work and associated activity is complete.</li>
                <li>Canceled—Work is canceled, typically before any work began.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e255 ">Status category</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175138e258 ">
              <p>The category that each status value falls into. The Status Category field has eight
                default values: seven values that are identical to the default Status values, and a None
                value for statuses without a status category. </p>
              <p>If you create custom Status values, you
                must indicate which category it belongs to. For example, you create a Waiting for Response
                value and decide that it belongs in the On Hold category.</p>
              <p style="margin-bottom:0;">To learn which processes
                reference Status Category, see <a href="https://help.salesforce.com/s/articleView?id=service.fs_status_categories.htm&amp;release=264.0.0&amp;type=5" title="Service appointments, work orders, and work order line items have two status-related fields—Status and Status Category—which come with the same standard values. Status categories, which are referenced in many field service processes, allow you to use custom status values while maintaining a consistent work classification for tracking, reporting, and business process management.">How are Status Categories Used?</a></p>
            </td>

          </tr>
        </tbody>
      </table>