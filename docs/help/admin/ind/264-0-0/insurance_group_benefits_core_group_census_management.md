---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd244797c76e0264ff1fe6b32a3e8566d57c9e59ddec08e3d12bb4eca1378400
title: Group Census Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_group_census_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_group_census_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91030f6e4feab3a65085e66169d9fe4f82f328d15292502d314f4def25ae1767
description: A Group Census is a central concept in group insurance. It represents a snapshot of all eligible members of a group (such as employees of an employer) and their dependents. Insurance carriers use census data at every stage of the group benefits lifecycle, including quoting, rating, enrollment, mid-term adjustments, and renewal.
products:
  - Insurance
release: "264"
---
# Group Census Management

A Group Census is a central concept in group insurance. It represents a snapshot of all eligible members of a group (such as employees of an employer) and their dependents. Insurance carriers use census data at every stage of the group benefits lifecycle, including quoting, rating, enrollment, mid-term adjustments, and renewal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

What a group census contains

- Group information – The account the census is linked to, effective date, and census type (Quote, Enrollment, Member Mid-Term Adjustment, Contract Mid-Term Adjustment, or Renewal).
- Member details – Employee or member personal information. For example, date of birth, gender, smoker status, and dependents. A member's plan and coverage configuration, including the Override Type Configuration, is also tracked at the member level. For more information, see [How Bespoke Plan Configuration Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_plan_configuration.htm&release=264.0.0&type=5 "Use bespoke plan configuration to allow specific group members to override their default plans and coverage attributes within the guardrails set by their group class.").
- Summaries – Aggregate statistics such as total members, dependents, or members by class that aligns with quotes and contracts.

How each census type is used

- Quote: Prepare the member and dependent information used to set up group benefits for a new group insurance quote. See [Group Census CSV for a New Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_census_csv.htm&release=264.0.0&type=5 "Prepare a group census CSV as the first step for setting up member benefits for a new group insurance quote.").
- Enrollment: Capture the final plan and coverage selections for members and dependents before policies are created. See [Create the Enrollment Census From the Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_enrollment_census_from_quote.htm&release=264.0.0&type=5 "Copy the member plans, pricing, and overrides from a finalized quote census into an enrollment census.").
- Member Mid-Term Adjustment: Describe changes to active member policies during the current contract term. See [Generate a Member MTA Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_generate_member_mta_census.htm&release=264.0.0&type=5 "Create a census from the current policies of selected primary members and their dependents to serve as the baseline for a mid-term change.").
- Contract Mid-Term Adjustment: Identify the members and plan selections that an endorsed contract applies to. See [Prepare a Contract MTA Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_prepare_contract_mta_census.htm&release=264.0.0&type=5 "Define the members and plan selections that the endorsed contract applies to.").
- Renewal: Identify the members, plan selections, and dependent coverage for the next contract term. See [Prepare a Renewal Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_prepare_renewal_census.htm&release=264.0.0&type=5 "Define the members, plans, and dependent coverage for the upcoming contract term.").

To copy a census or move its plan references between a quote and a contract, see [Clone Group Census Data for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_clone_group_census.htm&release=264.0.0&type=5 "Copy an existing group census, including its members, plan selections, and plan attributes, so you can reuse it across phases of the group benefits lifecycle without uploading member information again.").

- **[Create a Group Class](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_group_class.htm&release=264.0.0&type=5)**  
    Group classes are groups of members who all receive similar benefits. Examples of group classes include Executives, Managers, and Directors.
- **[Create a Group Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_group_census.htm&release=264.0.0&type=5)**  
    Create a group census to capture member and dependent information for quoting, rating, enrollment, mid-term adjustments, and renewal.
- **[Add the Insurance Group Census Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_group_census_lwc.htm&release=264.0.0&type=5)**  
    The Insurance Group Census Lightning web component gives users a straightforward way to incorporate census data into group census. After a Salesforce admin configures the component and incorporates it into workflows, insurance carrier administrators and brokers upload census data and fix data exceptions.
- **[Understand the Census Management Bulk Upload Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_census_quote_flow_steps.htm&release=264.0.0&type=5)**  
    Understand the default configuration of Process Group Census Member Data flow and customize it according to your business requirement.
- **[Upload Group Census Data](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_upload_group_census_data.htm&release=264.0.0&type=5)**  
    Use a csv file to upload census information such as group members and dependents into a group census.
- **[Manage Group Census Data](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_manage_group_census_data.htm&release=264.0.0&type=5)**  
    Browse and update information about group members, dependents, and plan selections. The fields you see when adding or editing a member or dependent are based on the default page layout of the Group Census Member object.