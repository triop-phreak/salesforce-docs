---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58ebd75ad6794475746b2b6f19e237363ae1d56d341d1ecf9514cce47bfdd407
title: Header
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_flow_header.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_header.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 076e7d93c41c4311cad839578f630bced9ad2bb8adf7d4e40263a8d0d47c8fce
description: Header, also called Config Header, is a control panel component that displays the configuration header with toggles, tabs, and informational banners at the top of Product Configurator. The component provides controls for users to toggle instant pricing, validation, and layout modes, and to navigate between multiple root products via tabs. Header has no output properties, and doesn’t listen to any events.
products:
  - Revenue Cloud
release: "264"
---
# Header

Header, also called Config Header, is a control panel component that displays the configuration header with toggles, tabs, and informational banners at the top of Product Configurator. The component provides controls for users to toggle instant pricing, validation, and layout modes, and to navigate between multiple root products via tabs. Header has no output properties, and doesn’t listen to any events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Header Responsibilities

- Show the configuration title
- Provide toggle controls for instant pricing, validation, and layout modes
- Show tabs for multi-root bundle configurations
- Show banners for outdated prices, validation, and price ramps
- Send toggle and navigation Lightning Message Service (LMS) events to Data Manager
- Show Favorites button, when it’s enabled

## Header API Name

S01\_ConfigHeader

## Input Properties

Header accepts data from these parent and flow component properties, set by users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217977e116"><strong>Property</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217977e120"><strong>Type</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217977e124"><strong>Required</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217977e128"><strong>Description</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">isDesignTime</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Whether in design or preview mode</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">isApiInProgress</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Whether API call is in progress</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">layoutMode</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Layout mode: "standard" or "compact"</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">isPriceRampEnabled</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Whether price ramps are enabled</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">title</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Configuration title</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">tabs</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">Array</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Array of tabs for multi-root bundles</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">isInstantPricingToggleEnabled</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Whether instant pricing toggle is visible</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">isInstantPricingEnabled</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">
              <p>Indicates whether Instant Pricing is enabled by default. </p>
              <p style="margin-bottom:0;">Use only the system
                default value for this property. If you enter any other value, the instant pricing
                functionality doesn't work.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">rootProductId</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Root product ID</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">explainabilityEnabled</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Whether the explainability toggle is enabled (explainability log collected
              during configuration).</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">showPrices</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Whether to show pricing information at run time</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">favoriteData</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Configuration data for favorites</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">isNonBlockingEnabled</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Whether non-blocking mode is enabled</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">isGroupRampEnabled</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Whether group ramp deals are enabled for the product</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e116 ">currentGroupName</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e120 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e124 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217977e128 ">Name of the current group for the transaction item being configured.</td>

          </tr>
        </tbody>
      </table>

## Events Header Fires

Header fires the LMS events shown in this table.

  
| **Event Action** | **When is it Fired** | **Purpose** |
| --- | --- | --- |
| toggleInstantPricing | User toggles instant pricing | Toggle instant pricing on or off |
| toggleCompactLayout | User toggles compact layout | Toggle layout mode |
| toggleRulesValidation | User toggles validation | Toggle validation on/off |
| updatePrices | User clicks "Update Prices" link | Manually trigger pricing |
| navigate | User selects a tab | Go to selected root product |