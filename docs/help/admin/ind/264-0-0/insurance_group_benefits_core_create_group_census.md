---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8404c0217a3aec6ed93261f9b9cbf02028dd2592e51f7930fffbd1b5536e4a3
title: Create a Group Census
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_create_group_census.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_group_census.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c909fa7f031de681c18b38468ab6a4c4b9958bc04dcfcaef16f98c0f161d0c8
description: Create a group census to capture member and dependent information for quoting, rating, enrollment, mid-term adjustments, and renewal.
products:
  - Insurance
release: "264"
---
# Create a Group Census

Create a group census to capture member and dependent information for quoting, rating, enrollment, mid-term adjustments, and renewal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d377092e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d377092e70 ">To create a group census</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d377092e70 ">Digital Insurance Group Census Quote Contract Management, Digital Insurance Group
              Census Quote Contract Management Partner Community</td>

          </tr>
        </tbody>
      </table>

To use group classes in a group census, ensure that both the group census and the group classes are associated with the same account.

Censuses for member mid-term adjustments, contract mid-term adjustments, and renewals use the census types Member Mid-Term Adjustment, Contract Mid-Term Adjustment, and Renewal. For more information, see [Generate a Member MTA Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_generate_member_mta_census.htm&release=264.0.0&type=5 "Create a census from the current policies of selected primary members and their dependents to serve as the baseline for a mid-term change."), [Prepare a Contract MTA Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_prepare_contract_mta_census.htm&release=264.0.0&type=5 "Define the members and plan selections that the endorsed contract applies to."), and [Prepare a Renewal Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_prepare_renewal_census.htm&release=264.0.0&type=5 "Define the members, plans, and dependent coverage for the upcoming contract term."). To create an enrollment census from a quote census, see [Create the Enrollment Census From the Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_enrollment_census_from_quote.htm&release=264.0.0&type=5 "Copy the member plans, pricing, and overrides from a finalized quote census into an enrollment census.").

1. From the App Launcher, find and select **Group Census**.
2. Click **New**.
3. Enter these details.
    
    - Specify a census name.
    - Select a group account associated with this census.
    - Choose the census type:
        - Quote – Use this census during the quoting process to estimate premiums and configure products.
        - Enrollment – Use this census during enrollment after a contract is created to capture primary and dependent members, and their respective plans and coverages.
    - Select an effective date when the census takes effect.
4. Save your changes.
    
    The Member Summary fields populate automatically after you upload census data.

#### See Also

- [Group Census CSV for a New Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_census_csv.htm&release=264.0.0&type=5 "Prepare a group census CSV as the first step for setting up member benefits for a new group insurance quote.")
- [Upload a Group Census CSV](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_upload_census_csv.htm&release=264.0.0&type=5 "Create the census members and dependents for a group insurance quote by loading them from a CSV file, so that members, dependents, group classes, and override configurations are available for quote configuration.")