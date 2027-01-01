---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ce59a538bd9070be1eaaf96476415fafd2a522eafe920f6cc5b04b48a1accb7
title: "Flow Action: Save Payment Configuration"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowactions_save_payment_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowactions_save_payment_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6b832869911222500e621bb7f5b4645197acd2ac2c6a4a4b8967095f88da204
description: Use the Save Payment Configuration action to set the rate card for selected work types and service territories.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Action: Save Payment Configuration

Use the Save Payment Configuration action to set the rate card for selected work types and service territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11653e68">Input Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11653e71">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11653e74">Data Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e68 ">Base Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e71 ">The base cost of the service appointment. </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e74 ">Number</td>

          </tr>
          <tr class="">
            <td data-label="Input Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e68 ">Currency ISO Code </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e71 ">
              <p style="margin-bottom:0;">The currency of the base price.</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e74 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Input Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e68 ">Service Territories</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e71 ">
              <p style="margin-bottom:0;">The list of selected service territories.</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e74 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Input Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e68 ">Service Territory Eligibility</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e71 ">Indicates whether the selected service territories are eligible for the
              configured rate.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e74 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Input Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e68 ">Work Type Eligibility</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e71 ">Indicates whether the selected work types are eligible for the configured
              rate.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e74 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Input Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e68 ">Work Types</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e71 ">
              <p style="margin-bottom:0;">The list of selected work type records.</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d11653e74 ">String</td>

          </tr>
        </tbody>
      </table>