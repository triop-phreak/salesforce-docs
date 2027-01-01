---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c05eb6949e3945ae5f78209febf6b483b9ec5e4f8b1020a87ead553d22da485
title: Create Rating Frequency Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_rating_frequency_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_rating_frequency_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 542f7cef3f8413cf30ddfd7aa2f634cd46a4e8186b0e56801cbb8658d0c9afdf
description: The rating frequency policy defines how often the rating for a sellable product and a usage resource is computed.
products:
  - Revenue Cloud
release: "264"
---
# Create Rating Frequency Policy

The rating frequency policy defines how often the rating for a sellable product and a usage resource is computed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d214474e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d214474e74 ">To create rating frequency policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d214474e74 ">Usage Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rating Frequency Policies**.
2. Click **New**.
3. Select a rating period. The available options are Daily and Monthly.
    
    The rating period must be greater than or equal to the usage accumulation period set in the usage aggregation policy.
4. Optionally, enter a rating delay duration and select a rating delay duration unit.
5. Save your changes.