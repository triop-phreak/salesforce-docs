---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19732db46d0b4af400ba242dc4a900c40739d65f9e0864140ea609df10b29a84
title: Create a Usage Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_usage_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_usage_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb60d685358f7c4564ceddf228ea78c11af1457959c162bdea4d7c3357bb87a3
description: Usage resource is an entitlement or service that you grant your customers along with a product that you sell. Before you define rates and rate adjustments for usage resources, create usage resources for your products.
products:
  - Revenue Cloud
release: "264"
---
# Create a Usage Resource

Usage resource is an entitlement or service that you grant your customers along with a product that you sell. Before you define rates and rate adjustments for usage resources, create usage resources for your products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110758e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110758e72 ">To create usage resources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110758e72 ">Usage Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Usage Resources**.
2. Click **New**.
3. Enter a name and a unique identifier code.
4. If necessary, select a unit of measure class and the default unit of measure.
5. Select a resource category.
    - **Currency** - for resources of type Currency
    - **Token** - for resources of type Tokens
    - **Usage** - for resources of type Usage
6. Select a status.
    
    |  |  |
    | --- | --- |
    | Draft | Indicates that this record is still open for modifications. This is the default value. |
    | Active | Indicates that Usage Management is using this record for resource consumption calculations and you can make limited modifications. |
    | Inactive | Indicates that the record is not in use. |
7. To associate the usage resource to a sellable product, select a usage definition product.
8. If necessary, select a usage aggregation policy.
9. Save your changes.