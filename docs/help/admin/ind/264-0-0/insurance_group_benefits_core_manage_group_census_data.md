---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90f2fd3190b3b6441da15790be73a79926e07dadca5d406aa95b71cd5fbe2bde
title: Manage Group Census Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_manage_group_census_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_manage_group_census_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55b262e12c9a554b93d81645b1d3ea8cc14de80862000dcb9940a93c9b11a7a8
description: Browse and update information about group members, dependents, and plan selections. The fields you see when adding or editing a member or dependent are based on the default page layout of the Group Census Member object.
products:
  - Insurance
release: "264"
---
# Manage Group Census Data

Browse and update information about group members, dependents, and plan selections. The fields you see when adding or editing a member or dependent are based on the default page layout of the Group Census Member object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d211082e68">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211082e68 ">To manage group census data</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211082e68 ">Digital Insurance Group Census Quote Contract Management, Digital Insurance Group
            Enrollment, Digital Insurance Group Census Management Customer Community, Digita lInsurance
            Group Enrollment Customer Community, Digital Insurance Group Census Quote Contract
            Management Partner Community, and Digital Insurance Group Enrollment Partner
            Community</td>

        </tr>
      </tbody>
    </table>

- Add Member: Manually add an individual member to the census. Provide details such as name, first name, last name, and association with the primary member.
- Add Dependent: From a member’s action menu, select Add Dependent. Provide details such as name, first name, last name, and association with the primary member. The dependent is automatically linked to the selected member.
- Edit Member or Edit Dependent: From the action menu, select Edit Member or Edit Dependent. You can update personal details, association with the primary member, and other information. You can’t update Group Census or Group Class fields. To change a member's override type configuration after the census is uploaded, update it directly on the member's census record. You don't need to upload the census file again. See [Upload a Group Census CSV](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_upload_census_csv.htm&release=264.0.0&type=5 "Create the census members and dependents for a group insurance quote by loading them from a CSV file, so that members, dependents, group classes, and override configurations are available for quote configuration.").
- Delete Member: Select one or more group census member records Click the delete icon to remove from the census. Deleted records can’t be restored. Deleting primary members records deletes all its associated records.
- Configure Plans (Enrollment Census Only): If the census type is Enrollment, open a member record to view and configure plan selections. You can assign or update plans and coverages for each member and dependent. See [Configure Member Benefits Before Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_configure_member_benefits_before_enrollment.htm&release=264.0.0&type=5 "Add or update member-specific plans, coverages, and attributes in the enrollment census before policy creation, using the configuration carried forward from the quote as the starting point.").
- Census actions: Depending on the census type, the census provides actions to move members through the group benefits lifecycle.
    - Enrollment: Rate, Rate Selected, Review Cost Impact, and Enroll. See [Rate Enrollment Members](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_enrollment_members.htm&release=264.0.0&type=5 "Calculate pricing for the members in the enrollment census after the final plan configuration is set, so that policy creation uses current premium, tax, and fee amounts."), [Review Enrollment Costs](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_enrollment_costs.htm&release=264.0.0&type=5 "Check the premium, tax, and fee amounts by product, plan, and coverage for the members in the rated enrollment census before you create policies."), and [Enroll Members From the Enrollment Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_enroll_members_from_census.htm&release=264.0.0&type=5 "Create insurance policies for the members and dependents in the enrollment census based on their final plan and coverage configuration.").
    - Member Mid-Term Adjustment: Rate, Rate Selected, Review Cost Impact, and Adjust Policies. See [Manage Member Changes During the Current Term](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_mta_overview.htm&release=264.0.0&type=5 "A member mid-term adjustment (MTA) updates one member's active coverage during the contract term without changing coverage for the rest of the group.").
    - Contract Mid-Term Adjustment: Review Cost Impact and Adjust Policies. See [Contract Mid-Term Adjustments for Group Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_mta_overview.htm&release=264.0.0&type=5 "Change group plans, coverages, eligibility, or covered membership during the current contract term.").
    - Renewal: Review Cost Impact and Renew Policies. See [Renew Member Policies for a New Contract Term](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_renewal_overview.htm&release=264.0.0&type=5 "Renewal creates member policies for the next contract term based on the plans members select on the renewal census.").
- View Member Details:
    - Grid: Scroll through census data. Expand a member to see dependents and their plan details. Admins can customize grid columns.
    - Side Panel: Click a member to view their Group Census Member details in the side panel. Admins can customize displayed fields.
    - Search Members: Find members quickly by searching for their first or last name.