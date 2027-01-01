---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54023748f8d01eb6189fd9608f78cd3bacdf8137b91a32d465e1418e0e7b0b8b
title: Streamlining Attribute Updates in the Working Cart with Real-Time and On-Demand Modes (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_esm_streamline_attribute_updates_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_esm_streamline_attribute_updates_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02b057014f343090ddc110118e8d3fb29a9c7812ecad25c0ddc7f8a4b3f752e1
description: "When the Standard Cart API is enabled, streamline attribute updates in the working cart by using two validation modes: Real-Time and On-Demand. These modes, which leverage the CPQ Multi-Edit API for efficient processing, help you check product configurations for errors and resolve them before proceeding."
products:
  - Communications
release: "264"
---
# Streamlining Attribute Updates in the Working Cart with Real-Time and On-Demand Modes (Managed Package)

When the Standard Cart API is enabled, streamline attribute updates in the working cart by using two validation modes: Real-Time and On-Demand. These modes, which leverage the CPQ Multi-Edit API for efficient processing, help you check product configurations for errors and resolve them before proceeding.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

These modes control how and when product attribute changes are validated.

## Prerequisite

Ensure that the Standard Cart API is enabled. This is typically configured in the `b2bSampleAppCard` Vlocity Card by setting the `isStandardCartEnabled` session variable to `true`.

## Validation Modes

- Real-Time Pricing and Validation: Validate attributes immediately, with options to include or defer pricing calculations.
    
    - Real-Time Validation with Instant Pricing: Validate attributes and see updated price in real-time.
    - Real-Time Validation with Deferred Pricing: Validate attributes but delay pricing calculations until you click **Run Pricing**.
- On-Demand Validation (Default): Modify multiple attributes across different products and then, when you are ready, manually validate and price all the changes together.

## API Calls

Attribute updates in both Real-Time and On-Demand modes are processed using the Multi-Edit API.

The following table outlines the APIs called for specific user actions in these modes:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100710e113">
              <p style="margin-bottom:0;">User Action</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100710e119">
              <p style="margin-bottom:0;">API Called</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100710e113 ">User updates the attribute</td>

            <td data-label="API Called" class="slds-cell-wrap" style="vertical-align:top;" headers="d100710e119 ">Multi-Edit API</td>

          </tr>
          <tr class="">
            <td data-label="User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d100710e113 ">User clicks Pricing &amp; Validation (On Demand mode)</td>

            <td data-label="API Called" class="slds-cell-wrap" style="vertical-align:top;" headers="d100710e119 ">
              <p style="margin-bottom:0;">getCartItems, getCarts</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note To configure the default attribute configuration mode for the working cart, see [Set the Default Attribute Configuration Mode for the Working Cart](https://help.salesforce.com/s/articleView?id=ind.comms_set_the_default_attribute_configuration_mode_for_the_working_cart.htm&release=264.0.0&type=5 "When the Standard Cart API is enabled, configure a default attribute configuration mode for the working cart in ESM.").

- **[Use On-Demand Validation for Attributes in the Working Cart (Enterprise Sales Management) (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_esm_use_on_demand_validation.htm&release=264.0.0&type=5)**  
    Use the On-Demand mode to manually validate product attributes after you make modifications to the working cart.
- **[Use Real-Time Validation for Attributes in the Working Cart (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_esm_use_real_time_validation.htm&release=264.0.0&type=5)**  
    Use the Real-Time validation to instantly validate product attributes, with the option to either include or defer pricing calculations.