---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ebeb4cd2d941e41b7522c81c8927150d19afecd07b27b1a240a74a3f9e95dfc
title: Create Usage Grant Rollover Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_usage_grant_rollover_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_usage_grant_rollover_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af71e2685b06f6b1dd1133ca9f6c6ff48ac75f3f6d9502e8b81bd6b2ef719da9
description: Each grant provided with the product has a validity period. Usage grant rollover policies define whether the usage resource’s grants expire or can be rolled over after the initial validity period is completed.
products:
  - Revenue Cloud
release: "264"
---
# Create Usage Grant Rollover Policy

Each grant provided with the product has a validity period. Usage grant rollover policies define whether the usage resource’s grants expire or can be rolled over after the initial validity period is completed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d227519e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227519e61 ">To create usage grant rollover policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227519e61 ">Usage Management Designer</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Usage Grant Rollover Policies**.
2. Click **New**.
3. Enter a name and a unique identifier code.
4. If the grant units associated with the usage resource can be rolled over, select **Rollover Allowed**.
5. If you select Rollover Allowed, specify these values:
    1. If ‌grants must expire after a specific number of rollovers, select **Allow Rollover Expiry**.
    2. Enter the number of rollovers post when the rolled over grants are considered expired.
6. Select a status.
    
    |  |  |
    | --- | --- |
    | Draft | Indicates that this record is still open for modifications. This is the default value. |
    | Active | Indicates that Usage Management is using this record for resource consumption calculations and you can make limited modifications. |
    | Inactive | Indicates that the record is not in use. |
7. Save your changes.