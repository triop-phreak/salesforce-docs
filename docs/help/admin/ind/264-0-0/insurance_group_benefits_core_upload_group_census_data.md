---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 764187d9beb1f7c312916a67157086ca76e35c927ac7b54d60d18e7244bc3f68
title: Upload Group Census Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_upload_group_census_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_upload_group_census_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ceecf4608d50734c2287b953f0fe7920af3fc3e4088711456cac8f7d469c2aa0
description: Use a csv file to upload census information such as group members and dependents into a group census.
products:
  - Insurance
release: "264"
---
# Upload Group Census Data

Use a csv file to upload census information such as group members and dependents into a group census.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d337493e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d337493e70 ">To upload group census data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d337493e70 ">Digital Insurance Group Census Quote Contract Management, Digital Insurance Group
              Enrollment, Digital Insurance Group Census Quote Contract Management Partner Community, and
              Digital Insurance Group Enrollment Partner Community</td>

          </tr>
        </tbody>
      </table>

Keep these guidelines in mind.

- Don’t include an extra empty line at the end of the CSV file.
- Remove trailing spaces before commas in column headers to improve upload performance.
- Define Association with Primary Member values such as Self, Spouse, Child, Parent, Parent-in-law, or Other.
- Ensure that the primary member (Self) is followed by all their dependents in the file.
- The census upload uses First Name, Last Name, and Association with Primary Member from the CSV file to identify members when updating personal information or adding new members.
- Define your own duplicate detection criteria by setting the Duplicate Detection Fields property when you add the Insurance Group Census Lightning web component. Provide unique values in these fields to avoid matching multiple records to the same member.
- The [group class](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_group_class.htm&release=264.0.0&type=5 "Group classes are groups of members who all receive similar benefits. Examples of group classes include Executives, Managers, and Directors.") that you assign to the primary member is automatically applied to their dependents even if dependents have a different value in the Group Class field.
- Either assign a group class to all members in the census or leave the field blank for all members.
- You can’t update the group class for an existing member. To change it, delete the member and add them again with the correct value.
- To give a member a plan configuration that differs from the standard configuration for the member's group class, include an Override Type column. Valid values are Default, Override Attributes, and Override Plans and Attributes. A blank value is treated the same as Default. For more information, see [Group Census CSV for a New Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_census_csv.htm&release=264.0.0&type=5 "Prepare a group census CSV as the first step for setting up member benefits for a new group insurance quote.") and [Prepare a Census CSV for Automated Plan Assignment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_prepare_census_csv.htm&release=264.0.0&type=5 "Structure the census CSV to use automated plan assignment, with options to include explicit plan overrides for individual members.").
- To specify different coverages for the same plan, separate the plan and coverage values with a pipe (|).
- For dependents, include the Association with Primary Member value. A dependent inherits the root plan from the primary member when the plan columns are blank, and can't be assigned a different root plan.
- Attribute updates aren't supported through CSV upload for primary members or dependents. Use the individual census management APIs to update attribute values.

1. From the App Launcher, find and select **Group Census**.
2. On the group census details page, click the **Census Members** tab.
    
    Depending on your organization’s customization, this tab may have a different label.
3. Click **Add Member** to manually add an individual census member.
4. Click **Upload Census** to upload census data from a CSV file. You can upload a new census or reuse an existing one.
5. If you’re uploading a new census, map fields in the source file to fields in Group Census Member records.
    
    - The number of fields to map matches the number of columns in the source file.
    - Field labels are the same as the column headings in the file.
    - Field values in dropdowns are populated from the Group Census Member object.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
        
        Note If you select Census Type as Enrollment, use the Contract Group Plan field for each plan column to map the plans from the CSV file. If the contract uses automated plan assignment, plan columns are optional. See [Automated Member Plan Assignment for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_assignment.htm&release=264.0.0&type=5 "Assign root plans and coverages to members and their dependents automatically from contract eligibility, eliminating redundant data entry across enrollment, endorsement, and renewal.").
    - If the CSV includes an Override Type column, map it to the Override Type Configuration field.
    - If you upload a Member Mid-Term Adjustment CSV, map the column used for group class to Group Class Name. See [Upload the Member MTA Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_upload_member_mta_census.htm&release=264.0.0&type=5 "Load the edited Member MTA CSV into the generated census so the requested changes become part of the adjustment data.").
6. Save your changes. Uploaded census members appear in a hierarchical tree view.
7. (Optional) If errors occur, download the error file from the Notes & Attachments section to review and correct issues.
    
    For descriptions of the errors that can occur during automated plan assignment, see [Automated Plan Assignment Errors](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_errors.htm&release=264.0.0&type=5 "Errors in automated plan assignment occur when the contract has multiple eligible plans for a category, when dependent plan selections are invalid, or when required member data is missing.").
8. Review the group census group class summary record under the Related tab to view statistics about the group class members for the associated group census.

#### See Also

- [Group Census CSV for a New Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_census_csv.htm&release=264.0.0&type=5 "Prepare a group census CSV as the first step for setting up member benefits for a new group insurance quote.")
- [Upload a Group Census CSV](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_upload_census_csv.htm&release=264.0.0&type=5 "Create the census members and dependents for a group insurance quote by loading them from a CSV file, so that members, dependents, group classes, and override configurations are available for quote configuration.")