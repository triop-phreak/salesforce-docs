---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35f5fb4dcb4acffbdaa1001ca01b8ba595162f1e7ae545b36776ec1d5ec44c07
title: Create a Product Usage Grant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_define_a_product_usage_grant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_define_a_product_usage_grant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d374530cda5f9267214fcff9d9fffa66794e12ddf1c28f4fb8c570a2fc2b7a1
description: Define the details of a grant associated with a resource, product, or service, such as the granted quantity, renewal and rollover policy, and the grant's validity period.
products:
  - Revenue Cloud
release: "264"
---
# Create a Product Usage Grant

Define the details of a grant associated with a resource, product, or service, such as the granted quantity, renewal and rollover policy, and the grant's validity period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d233575e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233575e68 ">To create product usage grants:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233575e68 ">Usage Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Usage Grants**.
2. Click **New**.
3. Enter a unique label for the usage grant.
4. Select a product usage resource.
5. Select a drawdown order.
    
    |  |  |
    | --- | --- |
    | Expiring First | Process the consumption of usage resources from the entitlements with the expiration date closest to the current date. This is the default value. |
    | Granted First | Process the consumption of usage resources from the entitlements that were granted first in the set of granted entitlements. |
    | Granted Last | Process the consumption of usage resources from the entitlements that were granted last in the set of granted entitlements. |
6. Enter the quantity in units associated with the grant or commitment.
7. Select a type. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d233575e174-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d233575e174-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d233575e174-option" id="d233575e185">Grant</th>

            <td style="vertical-align:top;" headers="d233575e174-desc d233575e185">A discount can be negotiated for the usage resource when the usage resource is
              associated with an anchor product.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d233575e174-option" id="d233575e194">Commit</th>

            <td style="vertical-align:top;" headers="d233575e174-desc d233575e194">
              <p>A discount can be negotiated for the usage resource when the associated anchor
                product is committed for a specific quantity, spend, or tokens.</p>
            </td>

          </tr>
        </tbody></table>
    
    If you select Commit, the usage resource to be associated must be of the Commit category.
8. Select a unit of measure class.
9. Select ‌the default unit of measure for the selected unit of measure class.
10. Select a status.
    
    |  |  |
    | --- | --- |
    | Draft | Indicates that this record is still open for modifications. This is the default value. |
    | Active | Indicates that Usage Management is using this record for resource consumption calculations and you can make limited modifications. |
    | Inactive | Indicates that the record is not in use. |
11. If necessary, select a usage definition product and a product selling model.
12. If necessary, select a refresh policy and a rollover policy.
13. Select a validity period unit and enter a correspoding validity period term.
14. Select an effective start date.
15. Save your changes.