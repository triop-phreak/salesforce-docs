---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bf9e3dc2194ea5b96206dd824cae5917e9786195208ce619a361fd965c8a905
title: Automated Member Plan Assignment for Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_auto_plan_assignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_assignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b36e39faa8debcf6bb1f203d57e8f88ae64c007aeb40f0175e1ee046fc60aad
description: Assign root plans and coverages to members and their dependents automatically from contract eligibility, eliminating redundant data entry across enrollment, endorsement, and renewal.
products:
  - Insurance
release: "264"
---
# Automated Member Plan Assignment for Group Benefits

Assign root plans and coverages to members and their dependents automatically from contract eligibility, eliminating redundant data entry across enrollment, endorsement, and renewal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Automated plan assignment is a contract setting that lets the system choose each member's plans from the contract instead of from plan columns in the census CSV.

When the insurance contract is configured for automated plan assignment, the system reads eligible plans from the contract group plans and assigns them to members based on group class during census upload. You don't need to include plan columns in the census CSV. The system derives them from the contract.

If you do include plan data in the CSV for a member, that input takes priority over the contract-derived assignment. This lets you handle standard members through automation while still accommodating members who need specific plan selections.

Automated plan assignment works across bulk enrollment, new hire enrollment, endorsement, and renewal.

- **[How Automated Plan Assignment Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_how_it_works.htm&release=264.0.0&type=5)**  
    Automated plan assignment reads contract group plans, applies group class eligibility, and creates Group Census Member plans without requiring plan data in the census upload.
- **[Set Up Automated Plan Assignment on an Insurance Contract](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_set_up_contract.htm&release=264.0.0&type=5)**  
    Configure an insurance contract to assign eligible plans to census members based on contract group plans and group class.
- **[Prepare a Census CSV for Automated Plan Assignment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_prepare_census_csv.htm&release=264.0.0&type=5)**  
    Structure the census CSV to use automated plan assignment, with options to include explicit plan overrides for individual members.
- **[Enroll Members Using Automated Plan Assignment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_enroll_members.htm&release=264.0.0&type=5)**  
    Upload a census CSV and enroll members, letting the system assign plans from the contract for members without explicit plan selections.
- **[Automated Plan Assignment Errors](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_errors.htm&release=264.0.0&type=5)**  
    Errors in automated plan assignment occur when the contract has multiple eligible plans for a category, when dependent plan selections are invalid, or when required member data is missing.