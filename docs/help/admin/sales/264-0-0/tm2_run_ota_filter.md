---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5601bf8a2aa9b2b928faff441fb6270fa0e2fcae5fcf34570d771b7fbf1763c
title: Run the Opportunity Territory Assignment Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_run_ota_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_run_ota_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0531a02875613abf79a30de38d385d929138068d884bcdd541f515c7adf8ee68
description: Assign territories to opportunities based on the filter logic in the Apex class.
products:
  - Sales Cloud
release: "264"
---
# Run the Opportunity Territory Assignment Filter

Assign territories to opportunities based on the filter logic in the Apex class.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47969e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47969e72 ">To run the opportunity territory assignment filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47969e72 ">
              <p>Manage Territories AND View Setup and Configuration</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Territories in the Quick Find box, and then select the territory settings.
2. Verify these settings.
    
    - Filter-based opportunity territory assignment is enabled.
    - An Apex class is specified.
    
    Only Salesforce admins, opportunity owners, and users above the opportunity owners in the role hierarchy can manage filter logic exclusion by selecting or deselecting **Exclude from the territory assignment filter logic** on opportunities.
3. From Setup, enter Territory Models in the Quick Find box, then select **Territory Models**.
4. View the active territory model’s hierarchy.
5. Click **Run Opportunity Filter**, and then select options for the opportunities and date ranges to include.
6. Run the opportunity filter.
    
    When the job is complete, you receive an email.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")