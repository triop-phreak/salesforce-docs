---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e88278fdb06f02aa1b49d53c08135fd2b16845f9165d103804504851957cd03
title: Get to Know the Workflow for Group Benefits Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_workflow_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_workflow_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 042101eb176a5b59d973bb1fde5ab547032f0eed56a4970a6795ba03fea78b3b
description: The Enrollment Census Lightning Web component gives insurance carrier administrators a straightforward way to upload group benefits product enrollment data with census members and dependents. Also, give group members a straightforward way for self enrollment into selected plans from the customer portal.
products:
  - Insurance
release: "264"
---
# Get to Know the Workflow for Group Benefits Enrollment

The Enrollment Census Lightning Web component gives insurance carrier administrators a straightforward way to upload group benefits product enrollment data with census members and dependents. Also, give group members a straightforward way for self enrollment into selected plans from the customer portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Bulk enrollment moves through these stages:

1. Prepare the enrollment census, either by [creating it from the quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_enrollment_census_from_quote.htm&release=264.0.0&type=5 "Copy the member plans, pricing, and overrides from a finalized quote census into an enrollment census.") or by [uploading a CSV file](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_upload_group_census_data.htm&release=264.0.0&type=5 "Use a csv file to upload census information such as group members and dependents into a group census.").
2. [Configure member benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_configure_member_benefits_before_enrollment.htm&release=264.0.0&type=5 "Add or update member-specific plans, coverages, and attributes in the enrollment census before policy creation, using the configuration carried forward from the quote as the starting point.") before enrollment.
3. [Rate the enrollment members](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_enrollment_members.htm&release=264.0.0&type=5 "Calculate pricing for the members in the enrollment census after the final plan configuration is set, so that policy creation uses current premium, tax, and fee amounts.").
4. [Review the enrollment costs](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_enrollment_costs.htm&release=264.0.0&type=5 "Check the premium, tax, and fee amounts by product, plan, and coverage for the members in the rated enrollment census before you create policies.").
5. [Enroll the members](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bulk_enroll_members.htm&release=264.0.0&type=5 "You can bulk enroll up to 10,000 census members into their selected plans and policies.").
6. [Verify the created member policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_verify_created_member_policies.htm&release=264.0.0&type=5 "Confirm that the policy dates, transactions, plans, coverages, costs, and member information match the final configuration in the enrollment census.").

- **[Bulk Enroll Members](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bulk_enroll_members.htm&release=264.0.0&type=5)**  
    You can bulk enroll up to 10,000 census members into their selected plans and policies.
- **[Individual Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_individual_enroll_intro.htm&release=264.0.0&type=5)**  
    Customers can view and select eligible plans with optional coverages, and then rate the plans and enroll. Customers can also see the member level premium along with employee and employer contributions for a policy before enrollment. Customers can enroll right away or save the selections for enrolling later.
- **[Configure Member Benefits Before Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_configure_member_benefits_before_enrollment.htm&release=264.0.0&type=5)**  
    Add or update member-specific plans, coverages, and attributes in the enrollment census before policy creation, using the configuration carried forward from the quote as the starting point.
- **[Rate Enrollment Members](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_enrollment_members.htm&release=264.0.0&type=5)**  
    Calculate pricing for the members in the enrollment census after the final plan configuration is set, so that policy creation uses current premium, tax, and fee amounts.
- **[Review Enrollment Costs](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_enrollment_costs.htm&release=264.0.0&type=5)**  
    Check the premium, tax, and fee amounts by product, plan, and coverage for the members in the rated enrollment census before you create policies.
- **[Enroll Members From the Enrollment Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_enroll_members_from_census.htm&release=264.0.0&type=5)**  
    Create insurance policies for the members and dependents in the enrollment census based on their final plan and coverage configuration.
- **[Verify Created Member Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_verify_created_member_policies.htm&release=264.0.0&type=5)**  
    Confirm that the policy dates, transactions, plans, coverages, costs, and member information match the final configuration in the enrollment census.