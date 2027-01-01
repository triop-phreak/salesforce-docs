---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acfc227dd7c308c050895f5a1cd7138671bf750fea696b4c08993840b7bfb096
title: Group Census Management for Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_census_management_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_census_management_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc4112c33232df2ff366fcce65c6074389765174f76c5c7e72a4467efa2043f2
description: The census drives enrollment workflows, allowing carriers to capture final primary member and dependent plan and coverage selections into policies.
products:
  - Insurance
release: "264"
---
# Group Census Management for Enrollment

The census drives enrollment workflows, allowing carriers to capture final primary member and dependent plan and coverage selections into policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

- [Create a Group Class](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_group_class.htm&release=264.0.0&type=5 "Group classes are groups of members who all receive similar benefits. Examples of group classes include Executives, Managers, and Directors.") - Group classes are groups of members who all receive similar benefits. Examples of group classes include Executives, Managers, and Directors.
- [Create a Group Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_group_census.htm&release=264.0.0&type=5 "Create a group census to capture member and dependent information for quoting, rating, enrollment, mid-term adjustments, and renewal.") - Create a group census to capture member and dependent information for quoting, rating, and enrollment.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note For the Enrollment census type, ensure that a contract is associated where the contract start date and end date is between the effective date and expiration date of the census.
- [Add the Insurance Group Census Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_group_census_lwc.htm&release=264.0.0&type=5 "The Insurance Group Census Lightning web component gives users a straightforward way to incorporate census data into group census. After a Salesforce admin configures the component and incorporates it into workflows, insurance carrier administrators and brokers upload census data and fix data exceptions.").
- [Understand the Census Management for Enrollment flow](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_lge_flow_steps.htm&release=264.0.0&type=5 "Understand the default configuration of Group Enrollment flow and customize it according to your business requirement.").
- [Create the Enrollment Census From the Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_enrollment_census_from_quote.htm&release=264.0.0&type=5 "Copy the member plans, pricing, and overrides from a finalized quote census into an enrollment census.") - Copy the member plans, pricing, and overrides from a finalized quote census into the enrollment census instead of uploading a CSV file.
- [Upload Group Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_upload_group_census_data.htm&release=264.0.0&type=5 "Use a csv file to upload census information such as group members and dependents into a group census.") - Use a CSV file to upload census information such as group members and dependents into a group census. Keep these additional guidelines in mind when census type is Enrollment:
    - Have a separate column for each product category. For example, Dental, Medical, and Vision. For members having different root products within the same product category like Dental Gold, Dental Silver, etc, use the same column in the CSV.
    - The root product name and the coverage name should be the same as the contract group plan name of the contract associated with the census. If a member's Override Type is Override Plans and Attributes, the system creates a contract group plan automatically for a plan that doesn't have one.
    - The root product and coverage should be eligible for the member based on the group class (if applicable).
    - The coverages should follow the root product separated by “|” (pipe) operator.
    - If the contract is set up for automated plan assignment, plan columns are optional. The system assigns eligible plans from the contract group plans based on each member's group class. A plan that you include in the CSV for a member takes priority over the plan assigned from the contract. To learn more, see [Automated Member Plan Assignment for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_assignment.htm&release=264.0.0&type=5 "Assign root plans and coverages to members and their dependents automatically from contract eligibility, eliminating redundant data entry across enrollment, endorsement, and renewal.").
    - To specify whether a member receives the standard plans for their group class or a member-specific configuration, add an Override Type column. Valid values are Default, Override Attributes, and Override Plans and Attributes. A blank value is treated as Default. To learn more, see [Prepare a Census CSV for Automated Plan Assignment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_prepare_census_csv.htm&release=264.0.0&type=5 "Structure the census CSV to use automated plan assignment, with options to include explicit plan overrides for individual members.").
    - Use unique First Name, Last Name, and Email values so that the system can identify members correctly.
- [Manage Group Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_manage_group_census_data.htm&release=264.0.0&type=5 "Browse and update information about group members, dependents, and plan selections. The fields you see when adding or editing a member or dependent are based on the default page layout of the Group Census Member object.") - Browse through details about group members, dependents, and plan selections. Add, edit, and delete participant data as needed. You can also configure plans and coverages for enrollment.

- **[Configure Plans and Coverages for Census Members Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_configure_plan.htm&release=264.0.0&type=5)**  
    Manage plan and coverage selections for primary members and dependents.
- **[Clone Group Census Data for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_clone_group_census.htm&release=264.0.0&type=5)**  
    Copy an existing group census, including its members, plan selections, and plan attributes, so you can reuse it across phases of the group benefits lifecycle without uploading member information again.
- **[Create the Enrollment Census From the Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_enrollment_census_from_quote.htm&release=264.0.0&type=5)**  
    Copy the member plans, pricing, and overrides from a finalized quote census into an enrollment census.

#### See Also

- [Create the Enrollment Census From the Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_enrollment_census_from_quote.htm&release=264.0.0&type=5 "Copy the member plans, pricing, and overrides from a finalized quote census into an enrollment census.")
- [Census Lifecycle: Where Deep Clone and Field Mapping Apply](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_census_lifecycle_deep_clone_field_mapping.htm&release=264.0.0&type=5 "Deep Clone and Field Mapping apply at different points in the census lifecycle, depending on whether the group is moving from quote to enrollment or starting an endorsement or renewal.")
- [Automated Member Plan Assignment for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_assignment.htm&release=264.0.0&type=5 "Assign root plans and coverages to members and their dependents automatically from contract eligibility, eliminating redundant data entry across enrollment, endorsement, and renewal.")