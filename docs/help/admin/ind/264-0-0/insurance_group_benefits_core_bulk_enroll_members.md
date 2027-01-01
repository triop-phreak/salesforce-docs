---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8cd5f1f133a1035dca8a37b7c59d898f2094ef5d1a2489a52b1e97e05a4a5c9
title: Bulk Enroll Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_bulk_enroll_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bulk_enroll_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f509d769345217750e18b5e57dcbafdc56b2f49823194d334d0a97193aee66c5
description: You can bulk enroll up to 10,000 census members into their selected plans and policies.
products:
  - Insurance
release: "264"
---
# Bulk Enroll Members

You can bulk enroll up to 10,000 census members into their selected plans and policies.

### Required Editions

After you upload the group census data or create the enrollment census from the quote, click **Enroll**. A message confirms that the enrollment request is initiated and provides a request ID. On the insurance contract, the Insurance Async Bulk Request field shows the request ID link, and the Enrollment Census field shows the census ID.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

The Insurance Group Enrollment API creates policies for the group census members and calculates the employer contribution based on the group class specified for the primary members. To learn about the other tasks the API performs, see Group Enrollment API. To learn about how the employee and employer contribution is calculated for the created policies, see [Configure Group Class Contribution](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_group_class_configure.htm&release=264.0.0&type=5 "Create one or more group class contribution records for each of the associated group classes with the account based on the plan or coverage information.").

Before you enroll, you can [rate the enrollment members](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_enrollment_members.htm&release=264.0.0&type=5 "Calculate pricing for the members in the enrollment census after the final plan configuration is set, so that policy creation uses current premium, tax, and fee amounts.") and [review the enrollment costs](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_enrollment_costs.htm&release=264.0.0&type=5 "Check the premium, tax, and fee amounts by product, plan, and coverage for the members in the rated enrollment census before you create policies."). After enrollment completes, [verify the created member policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_verify_created_member_policies.htm&release=264.0.0&type=5 "Confirm that the policy dates, transactions, plans, coverages, costs, and member information match the final configuration in the enrollment census.").

- **[Bulk Enrollment Errors](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bulk_enrollment_errors.htm&release=264.0.0&type=5)**  
    The most common errors in asynchronous census enrollment occur because of incorrect or incomplete input in the census. But flow configuration and exceptions can also cause asynchronous rating errors. The batch job status can help you locate where in the enrollment process an error happened.
- **[Error Handling for Bulk Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_enrollment_error_handle.htm&release=264.0.0&type=5)**  
    During the bulk enrollment process, errors may occur during a CSV file upload or because of missing or inaccurate data processes by asynchronous enrollment job. Get notified when the enrollment is completed and receive a list of errors if enrollment couldn't be completed.

#### See Also

- [Enroll Members Using Automated Plan Assignment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_enroll_members.htm&release=264.0.0&type=5 "Upload a census CSV and enroll members, letting the system assign plans from the contract for members without explicit plan selections.")
- [Verify Created Member Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_verify_created_member_policies.htm&release=264.0.0&type=5 "Confirm that the policy dates, transactions, plans, coverages, costs, and member information match the final configuration in the enrollment census.")