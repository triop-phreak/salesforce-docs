---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ed6e17d321c3936e1337e3ee40c74ca09ec08f4d4e3e4e9a0b609705cf131c1
title: Proposal Builder Customizations with Ad Availability View Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_availability_config_proposal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_proposal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26259583bb617111f3be0cc4e6ddcc5efbdaecc0fc6c9a633a11dcd9181eb11b
description: Media planners and sales reps use the Proposal Builder to create media proposals that respond to request for proposals (RFPs). Admins can customize the Proposal Builder components to ensure that media planners and sales reps have access to information and quick actions that are most relevant to them when they work on media proposals
products:
  - Media
release: "264"
---
# Proposal Builder Customizations with Ad Availability View Configuration

Media planners and sales reps use the Proposal Builder to create media proposals that respond to request for proposals (RFPs). Admins can customize the Proposal Builder components to ensure that media planners and sales reps have access to information and quick actions that are most relevant to them when they work on media proposals

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

## Line Item Details Table Customizations

Admins can customize the Ad Availability View Configuration record named Proposal Screen Level Config with the `proposal-grid-columns` configuration key to decide the list of fields that are displayed on the columns of the Line Item Details table on the Proposal Builder. Here are some examples of the possible customizations:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34379e68">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34379e71">Default Configuration Value Snippet</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34379e74">Customized Configuration Value Snippet</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e68 ">Update the label of the Product Name column in the table to Ad Placement
              Name</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e71 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
              "entityName": "Product2",
              "fieldApiName": "Name",
              "datatype": "STRING",
              "label": "Product Name",
              "editable": true,
              "showOnGrid": true,
              "width": 200
            }</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
              "entityName": "Product2",
              "fieldApiName": "Name",
              "datatype": "STRING",
              "label": "Ad Placement Name",
              "editable": true,
              "showOnGrid": true,
              "width": 200
            }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e68 ">Add a new column in the table to display the code of products.</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e71 ">N/A</td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
              "entityName": "Product2",
              "fieldApiName": "ProductCode",
              "datatype": "STRING",
              "label": "Ad Placement Code",
              "editable": true,
              "showOnGrid": true,
              "width": 200
            }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e68 ">Turn off the display for the Description field on the table.</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e71 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
              "entityName": "Product2",
              "fieldApiName": "Description",
              "datatype": "STRING",
              "label": "Product Description",
              "editable": false,
              "showOnGrid": true,
              "width": 200
            }</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
              "entityName": "Product2",
              "fieldApiName": "Description",
              "datatype": "STRING",
              "label": "Product Description",
              "editable": false,
              "showOnGrid": false,
              "width": 200
            }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e68 ">Remove the Description field from the table.</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e71 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
              "entityName": "Product2",
              "fieldApiName": "Name",
              "datatype": "STRING",
              "label": "Product Name",
              "editable": false,
              "showOnGrid": true,
              "width": 230
            },
            {
              "entityName": "Product2",
              "fieldApiName": "Description",
              "datatype": "STRING",
              "label": "Product Description",
              "editable": false,
              "showOnGrid": true,
              "width": 200
            }</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
              "entityName": "Product2",
              "fieldApiName": "Name",
              "datatype": "STRING",
              "label": "Product Name",
              "editable": false,
              "showOnGrid": true,
              "width": 230
            }</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Quick Action Customizations

Admins can customize the Ad Availability View Configuration record named Proposal Screen Level Config with the `proposal-grid-rowactions` configuration key to decide the list of quick actions that are available for the line items in a media proposal. Here are some examples of the possible customizations:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34379e162">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34379e165">Default Configuration Value Snippet</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34379e168">Customized Configuration Value Snippet</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e162 ">Turn off the ability for media planners and sales reps to delete line items
              that have been added to a proposal.</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e165 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "actions": [
    {
      "label": "Delete",
      "name": "delete",
      "showAction": true
    },
    {
      "label": "Show Products in Bundle",
      "name": "show_bundle_item",
      "showAction": true
    },
    {
      "label": "Custom flow",
      "name": "custom_flow",
      "flowApiName": "custom_Flow_Api_Names",
      "showAction": false
    }
  ]
}</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e168 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "actions": [
    {
      "label": "Show Products in Bundle",
      "name": "show_bundle_item",
      "showAction": true
    },
    {
      "label": "Custom flow",
      "name": "custom_flow",
      "flowApiName": "custom_Flow_Api_Names",
      "showAction": false
    }
  ]
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e162 ">Launch a custom flow with API name SendProposalForFinanceTeamApproval to send
              the proposal for the internal finance team's approval.</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e165 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "actions": [
    {
      "label": "Delete",
      "name": "delete",
      "showAction": true
    },
    {
      "label": "Show Products in Bundle",
      "name": "show_bundle_item",
      "showAction": true
    },
    {
      "label": "Custom flow",
      "name": "custom_flow",
      "flowApiName": "custom_Flow_Api_Names",
      "showAction": false
    }
  ]
}</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d34379e168 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "actions": [
    {
      "label": "Delete",
      "name": "delete",
      "showAction": true
    },
    {
      "label": "Show Products in Bundle",
      "name": "show_bundle_item",
      "showAction": true
    },
    {
      "label": "Send for Approval",
      "name": "custom_flow",
      "flowApiName": "SendProposalForFinanceTeamApproval",
      "showAction": true
    }
  ]
}</code></pre>
              <p style="margin-bottom:0;">Admins can create a flow based on the company's requirements and then
                use a quick action to launch the flow.</p>
            </td>

          </tr>
        </tbody>
      </table>