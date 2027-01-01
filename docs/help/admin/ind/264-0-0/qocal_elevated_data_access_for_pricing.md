---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ebc1abf9238927e7670f3ebb38f8dd7ea94338628329cf0ab040546e0386a70
title: Secure Data Access for Pricing with Elevated Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_elevated_data_access_for_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_elevated_data_access_for_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5af65672ffb0cf9f847e345048f881e863ee82382fae834cb5f46cb07b5ff269
description: Protect sensitive data from unauthorized access and have business continuity during sales transaction pricing. This feature helps sales users to price quotes and orders without needing field-level security (FLS) to query, view, or modify the underlying sensitive fields.
products:
  - Revenue Cloud
release: "264"
---
# Secure Data Access for Pricing with Elevated Permissions

Protect sensitive data from unauthorized access and have business continuity during sales transaction pricing. This feature helps sales users to price quotes and orders without needing field-level security (FLS) to query, view, or modify the underlying sensitive fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d229808e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229808e71 ">To configure data access in quotes and orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229808e71 ">
              <p>Salesforce admin</p>
              <p>OR</p>
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage
                Profiles and Permission Sets permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229808e71 ">To create and deploy the Pricing Procedure Apex hook class:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229808e71 ">Author Apex permission</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- In Setup, find and select **Revenue Settings**. In the Pricing section, turn on Elevated Data Access for Quotes and Orders and Procedure Plan Orchestration for Pricing.
    - Turn on both settings to apply elevated access to the full pricing execution path, including Procedure Plan Orchestration.

By default, Revenue Cloud's context and pricing services run under the profile of the logged-in user. Elevated Data Access for Quotes and Orders helps the Revenue Cloud pricing engine internally access sensitive fields to calculate prices, even when a user's profile lacks field-level security on those fields.

Users without FLS can price new-sale and amendment, renewal, and cancellation quotes and orders end-to-end. They’re restricted from querying, viewing, or modifying the underlying protected data. Your Salesforce admin controls which sensitive fields the pricing engine uses by creating a custom Apex hook that determines the field inputs to use in the pricing context.

This feature helps you apply strict field-level security to sensitive financial data while allowing sales reps to complete pricing tasks end-to-end.

1. Configure field-level security on sensitive fields. See [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US) and [Assign Permission Set Groups to Users](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_assign.htm&type=5&language=en_US).
    
    1. Identify all fields that feed into your pricing procedure. For example, cost-book lookup fields, cost-plus inputs, or discount table fields. Work with your pricing procedure author to get a complete list.
    2. Remove Read and Edit access for those fields on any profile that shouldn’t view the sensitive pricing data.
    
    1. Review the page layouts, list views, or reports accessible to the restricted profile to verify that those fields aren’t available. Removing the FLS is the authoritative control. Hiding fields from layouts alone isn’t sufficient.
    2. Confirm that the fields remain available to the system or pricing admin profile used to run the elevated pricing context.
2. Create the pricing procedure Apex hook. See [Customize Your Procedure Plans with Apex Hooks](https://help.salesforce.com/s/articleView?id=ind.pricing_customize_pricing_procedures_with_apex_hooks.htm&type=5&language=en_US).
    1. Implement the appropriate pricing hook interface (pre-pricing or post-pricing or both).
    2. In the pre-pricing hook, add or validate the sensitive fields that the engine needs internally.
    3. In the post-pricing hook, strip those fields from the context output before it’s returned to the calling user context.
    4. Deploy and register the Apex class in your Pricing Procedure configuration.
3. Verify your setup.
    1. Log in as a user with the restricted profile (a sales rep without FLS on the sensitive fields).
    2. Open a quote or order and trigger pricing.
    3. Confirm that the price calculates successfully and the correct output values appear on the transaction.
    4. Confirm that the sales rep can’t see the restricted fields in the record detail, in list views, or through reports.
    5. As a Salesforce admin, run a test to confirm that the Apex hook fires, for both pre-pricing and post-pricing stages, without errors.