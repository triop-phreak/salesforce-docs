---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5322e06addb585a2a0b4e3826aab01a63b2f9fea6416d9b5432fc92ed08ed76
title: Limit Admin Access to Commission Response and Commission Data Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_admin_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_admin_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e8a301c465656c96a23cbfe71a7cbebfbf39fa5dde630610ada2ceb885b6544
description: Hide the custom fields of the Commission Response and Spiff Commission Data objects from admins who don’t have Salesforce Spiff Commission Admin permission set.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Limit Admin Access to Commission Response and Commission Data Custom Fields

Hide the custom fields of the Commission Response and Spiff Commission Data objects from admins who don’t have Salesforce Spiff Commission Admin permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50386e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e76 ">To edit Salesforce profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e76 ">(Salesforce) Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. Log in to Salesforce as an admin who doesn't have the Spiff Commission Admin permission set.
2. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
3. Select **System Administrator**.
4. Select **Object Settings**.
5. Turn off access for the fields.
    1. Select **Commission Responses**.
    2. Click **Edit**.
    3. Turn off Read Access and Edit Access for all custom fields, and save your changes.
    4. Repeat these steps for the Spiff Commission Data object.
6. Verify that you can view only standard fields on these objects, but can't view any custom fields.
    1. From the App Launcher, go to **Commission Responses**.
    2. Select a commission response record.
        
        ![Commission Response record, showing only standard fields because the custom fields are hidden from the admin](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_admin_fields.png)
    3. Repeat these steps for the Spiff Commission Data object.