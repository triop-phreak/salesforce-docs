---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 631aec90d5773434fda4310c25fe24e5e29eaba32275c62db3ecc6f46f83e833
title: Enable Data Sync for Active Advertisers and Agencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_wide_orbit_integration_setup_custom_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_wide_orbit_integration_setup_custom_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a94b89800c8cb84c744c68e50514e005c6fce70fc8d43579db16a66545665118
description: Create a custom field of the type picklist on the Account object to enable sales reps to mark advertiser and agency accounts that are active. With the new picklist field, system integrators can ensure that account data for only the active advertisers and agencies is synced from Salesforce to WO Traffic.
products:
  - Media
release: "264"
---
# Enable Data Sync for Active Advertisers and Agencies

Create a custom field of the type picklist on the Account object to enable sales reps to mark advertiser and agency accounts that are active. With the new picklist field, system integrators can ensure that account data for only the active advertisers and agencies is synced from Salesforce to WO Traffic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87624e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87624e62 ">To create a custom field:</td>

            <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d87624e62 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87624e62 ">To add fields to a page layout:</td>

          </tr>
        </tbody>
      </table>

1. From the Object Manager, find and select **Account**.
2. From the Fields & Relationships section click **New**.
3. Select **Picklist** and click **Next**.
4. In Field Label, enter Active.
5. For Values, select **Enter values, with each value separated by a new line**, and enter these values: Yes, No.
6. Click **Next**.
7. To ensure profiles assigned to sales reps who work with advertisers and agencies have visibility to the field, configure the field-level security and click **Next**.
8. Add the field to the page layouts accessed by sales reps who work with advertisers and agencies, and save your changes.