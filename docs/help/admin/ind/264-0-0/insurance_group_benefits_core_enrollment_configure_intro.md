---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10a3967b954dc0e3d50e64e0b216d7a69748e21a85426a273de65f24678cd3fe
title: Configure Group Benefits Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_enrollment_configure_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_enrollment_configure_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4034308d4fe9521102a3499f0a8d1018786dae1964ed46f9f481d34d23fbd4bb
description: Create a workflow that gives insurance carrier administrators a straightforward way to enroll members of the group along with their dependents into selected plans and coverages.
products:
  - Insurance
release: "264"
---
# Configure Group Benefits Enrollment

Create a workflow that gives insurance carrier administrators a straightforward way to enroll members of the group along with their dependents into selected plans and coverages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

The Enrollment Lightning web component works with the Insurance Group Enrollment API to support bulk enrollment asynchronously. You can enroll up to 10,000 members across 30 distinct plans and 10 product categories. You’ll be notified when the process is ‌complete. In case of failure, a CSV file with detailed information is provided.

If the insurance contract is set up for automated plan assignment, the census doesn't need plan columns because the system assigns plans from the contract. To learn more, see [Automated Member Plan Assignment for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_assignment.htm&release=264.0.0&type=5 "Assign root plans and coverages to members and their dependents automatically from contract eligibility, eliminating redundant data entry across enrollment, endorsement, and renewal.").

- **[Understand the Enrollment Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_lge_flow_steps.htm&release=264.0.0&type=5)**  
    Understand the default configuration of Group Enrollment flow and customize it according to your business requirement.