---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdc861d877caaa6b7d39777665cb0c738aaecdb5f6cea387b0f3fda15270c599
title: Create a Product Usage Resource Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_product_usage_resource_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_product_usage_resource_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4aea64a80a71b6a6f5e806b3d0b6acf2b037c5a3a3ffe790e31cddaa9da03c73
description: Define the policies that apply when a usage resource is associated with a sellable product. After the product is sold, these rules automatically apply to the resource. The policies you select here override the policies defined in the individual usage resource policy record.
products:
  - Revenue Cloud
release: "264"
---
# Create a Product Usage Resource Policy

Define the policies that apply when a usage resource is associated with a sellable product. After the product is sold, these rules automatically apply to the resource. The policies you select here override the policies defined in the individual usage resource policy record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56580e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56580e74 ">To create product usage resource policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56580e74 ">Usage Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Usage Resource Policies**.
2. Click **New**.
3. Select a product usage resource.
4. If necessary, select a product selling model.
5. Select rating frequency policy, usage aggregation policy, usage commitment policy, and usage overage policy for the selected product usage resource.
6. Save your changes.