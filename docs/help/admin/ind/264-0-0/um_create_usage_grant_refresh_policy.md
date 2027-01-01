---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ba78340fc1a03ea89a87a56ff719c78477fa300bf12a3f3dab3850bf9fbcd06
title: Create Usage Grant Refresh Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_usage_grant_refresh_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_usage_grant_refresh_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11322ba08751ceb80f5d92d9edf73f07886caa80077bb8de424ab5850e9c68ee
description: Define whether the grants provided with the usage resource can be refreshed and the frequency of the grant refresh.
products:
  - Revenue Cloud
release: "264"
---
# Create Usage Grant Refresh Policy

Define whether the grants provided with the usage resource can be refreshed and the frequency of the grant refresh.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67831e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67831e61 ">To create usage grant refresh policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67831e61 ">Usage Management Designer</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Usage Grant Refresh Policies**.
2. Click **New**.
3. Enter a name and a unique identifier code.
4. If grants can be refreshed, select **Refresh Allowed**.
5. Enter the frequency for the renewals and the frequency unit.
    
    For example, if you want the grants to be refreshed every quarter, in the Renewal Frequency field, enter 3. For the Renewal Frequency Unit, select Month.
6. Select a status.
    
    |  |  |
    | --- | --- |
    | Draft | Indicates that this record is still open for modifications. This is the default value. |
    | Active | Indicates that Usage Management is using this record for resource consumption calculations and you can make limited modifications. |
    | Inactive | Indicates that the record is not in use. |
7. Save your changes.