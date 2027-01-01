---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad2597e6e15e8d202a3f9ab7d1d106b27a22875b237f55991283da1643630310
title: Warranty Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_warranty_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_warranty_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a0ae84f9133619ca843342f187f6e75ff06478bc95fc701301606092d240f3c
description: Warranty terms, product warranty terms, and asset warranties have the following fields. Your page layout and field-level security settings can hide some fields and prevent you from editing others.
products:
  - Field Service
release: "264"
---
# Warranty Fields

Warranty terms, product warranty terms, and asset warranties have the following fields. Your page layout and field-level security settings can hide some fields and prevent you from editing others.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Warranty Term

Warranty terms let you define the labor, parts, and expenses covered, along with any exchange options provided to rectify issues with products.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21969e75">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21969e78">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Active</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">Defines whether the warranty term is active.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">A code or other identifier associated with this warranty term.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">Description of the warranty term.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Effective Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">
              <p>Date when the warranty term became available:</p>
              <ul>
                <li>InstallDate</li>
                <li>ManufactureDate</li>
                <li>PurchaseDate</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Exchange Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">
              <p>The type of exchange offered:</p>
              <ul>
                <li>AdvanceExchange</li>
                <li>Loaner</li>
                <li>ReturnExchange</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Exclusions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">Description of any exclusions.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Expenses Covered</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">(Required) The percentage of expenses covered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Expenses Covered Duration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">(Required) The period that expenses are covered for.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Expenses Covered Unit of Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">
              <p>(Required) The time measurement for expenses covered duration:</p>
              <ul>
                <li>Days</li>
                <li>Weeks</li>
                <li>Months</li>
                <li>Years</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Labor Covered</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">(Required) The percentage of labor covered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Labor Covered Duration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">(Required) The period that labor is covered for.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Labor Covered Unit of Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">
              <p>(Required) The time measurement for labor covered duration:</p>
              <ul>
                <li>Days</li>
                <li>Weeks</li>
                <li>Months</li>
                <li>Years</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">Warranty term owner.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Parts Covered</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">(Required) The percentage of parts covered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Parts Covered Duration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">(Required) The duration that parts are covered for.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Parts Covered Unit of Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">
              <p>(Required) The time measurement for parts covered duration:</p>
              <ul>
                <li>Days</li>
                <li>Weeks</li>
                <li>Months</li>
                <li>Years</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Price Book</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">The price book item associated with this warranty term.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Transferable</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">Defines whether the warranty can be transferred to a new owner.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Warranty Duration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">The duration of the warranty offered by this term.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Warranty Term Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">The name of the warranty term.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Warranty Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">
              <p>The type of warranty:</p>
              <ul>
                <li>Repair</li>
                <li>Standard</li>
                <li>Supplier</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e75 ">Warranty Unit Of Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e78 ">
              <p>The time measurement for warranty duration:</p>
              <ul>
                <li>Days</li>
                <li>Weeks</li>
                <li>Months</li>
                <li>Years</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Product Warranty Term

A product warranty term identifies a warranty term that applies to a product or product family to create a standard warranty. When an asset is installed, it picks up the standard warranty terms defined for its product or product family.

 
| Field Name | Description |
| --- | --- |
| Covered Product Family | (Required if Covered Product isn’t defined.) The product family that the warranty term applies to. |
| Covered Product | (Required if Covered Product Family isn’t defined.) The product that the warranty term applies to. |
| Product Warranty Term Number | (Read Only) The identifier for this product warranty term. |
| Warranty Term | The warranty term. |

## Asset Warranty Term

An asset warranty term lets you record any exclusions and extensions to a standard warranty term for an asset.

 
| Field Name | Description |
| --- | --- |
| Asset | The asset this warranty term applies to. |
| Asset Warranty Number | (Read Only) The identifier of the asset warranty record. |
| End Date | The date when the warranty term expires. |
| Exchange Type | The type of exchange offered. |
| Exclusions | Description of any exclusions. |
| Expenses Covered | The percentage of expenses covered. |
| Expenses Covered End Date | The date when cover for expenses ends. |
| Labor Covered | The percentage of labor covered. |
| Labor Covered End Date | The date when cover for labor ends. |
| Parts Covered | The percentage of parts covered. |
| Parts Covered End Date | The date when cover for parts ends. |
| Price Book | The price book item associated with this warranty term. |
| Start Date | The date when cover under this warranty term starts. |
| Transferable | Defines whether the warranty can be transferred to a new owner. |
| Warranty Term | The warranty term this asset warranty term extends. |
| Warranty Type | The type of warranty. |