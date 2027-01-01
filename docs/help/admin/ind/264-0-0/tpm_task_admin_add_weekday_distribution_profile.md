---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed69a6fbce8f288ea144d96d94c302bc92b7707cd91963372dc99dbafb3ef0da
title: Add a Customer Category Weekday Distribution Share Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_add_weekday_distribution_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_add_weekday_distribution_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39ead853d8a87764226c686aec0645d8c75eb9baa572c8b04b3aed4dad9a8e2b
description: Create a weekday distribution share profile (WDSP) to split a customer's KPI values across weekdays, with a separate profile for each product category.
products:
  - Consumer Goods
release: "264"
---
# Add a Customer Category Weekday Distribution Share Profiles

Create a weekday distribution share profile (WDSP) to split a customer's KPI values across weekdays, with a separate profile for each product category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120769e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120769e66 ">To create a customer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120769e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

You can define multiple category-specific profiles for one customer.

For example, for ice-cream and chips, you can have a different distribution profile for the same customer because these products have a different shelf life and delivery model.

1. In the App Launcher, find and select **Accounts**, and then select an account.
2. From the Customer Category Week Day Distribution Profiles related list, click **New**.
3. Select a product category.
4. Enter the volume percentage for each weekday.
5. Save your changes.

#### See Also

- [Weekday Share Profiles](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_weekday_share_profile_overview.htm&release=264.0.0&type=5 "A weekday share profile (WDSP) distributes KPIs, such as baseline volume, across the days of a week or subperiods, based on how promotions previously performed.")