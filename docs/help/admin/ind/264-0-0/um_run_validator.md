---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd30bc35a8213d313df8268656d143bca4b5c66924d444beef17f71e862c8df5
title: Run the Usage Product Validator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_run_validator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_run_validator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2050d1f1a9555ae45008e910c391189986b960d8162fa069ec28feee0498b852
description: Verify your product's usage and rating design time setup.
products:
  - Revenue Cloud
release: "264"
---
# Run the Usage Product Validator

Verify your product's usage and rating design time setup.

### Required Editions

Make sure that you [add the validator to your product record page](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US) and add a usage model type for the product that is to be validated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:49.504950495049506%">
          <col style="width:50.495049504950494%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d241877e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241877e81 ">View and Run Usage Product Validator</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241877e81 ">
              <p>Usage Management Design Time User</p>
              <p>Rate Management Design Time User</p>
              <p>Create,
                read, update, and delete on all usage management design time objects</p>
              <p style="margin-bottom:0;">Create, read,
                update, and delete access for all rate management objects</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Products**.
2. Select a product.
3. On the product record page, under Usage Product Validator, click **Validate**.

This completes the basic setup for Usage Management. To proceed with the rest of the Revenue Cloud setup, see [Set Up Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.set_up_revenue_cloud.htm&type=5&language=en_US).