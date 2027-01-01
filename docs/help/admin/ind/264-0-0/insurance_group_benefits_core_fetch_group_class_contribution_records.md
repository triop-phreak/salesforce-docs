---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bdd86dad1044f090c83a689d58f93909831ad4dfd72f0bb38c2a5c23819ba05
title: Fetch Group Class Contribution Records for Premium Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_fetch_group_class_contribution_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_fetch_group_class_contribution_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 614a7922cce98444f1ce35c7d9f09b7f26753ca9886af983872ef3ca4a146c8d
description: During enrollment, fetch all the valid group class contribution records for the group class associated with each member.
products:
  - Insurance
release: "264"
---
# Fetch Group Class Contribution Records for Premium Calculation

During enrollment, fetch all the valid group class contribution records for the group class associated with each member.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Valid records are group class contributions with a start date on or before the contract start date, an end date on or after the contract end date, and a type that's not blank or null.

The logic used to select the group class contribution record from the fetched list to calculate premium for a specific census member and plan combination are described in the later sections.

The system applies contribution rules at the coverage premium level and not the overall premium). This ensures that if a rule exists for a specific coverage, it takes precedence over plan-level or category-level rules. For each of the below mentioned cases, if there are multiple group class contribution records, the most recently modified group class contribution record is picked up to calculate premium.

Subscriber (Primary Member)

The system selects contribution records in this sequence of priority:

- Coverage Contract Group Plan = Rule Contract Group Plan
- Coverage Product = Rule Product
- Coverage Parent Contract Group Plan = Rule Contract Group Plan
- Product associated with Coverage Parent Contract Group Plan = Rule Product
- Product Category of the above Product = Rule Product Category

Dependent

The system selects contribution records in this sequence of priority:

- Coverage Contract Group Plan = Rule Contract Group Plan
- Coverage Product = Rule Product
- Coverage Parent Contract Group Plan = Rule Contract Group Plan
- Product associated with Coverage Parent Contract Group Plan = Rule Product
- Product Category of the above Product = Rule Product Category
- If no dependent match is found, the system falls back to Subscriber rules, in this order:
    - Coverage Contract Group Plan = Rule Contract Group Plan
    - Coverage Product = Rule Product
    - Coverage Parent Contract Group Plan = Rule Contract Group Plan
    - Product associated with Coverage Parent Contract Group Plan = Rule Product
    - Product Category of the above Product = Rule Product Category

Example: Contribution Rules and Priority Order

Let’s assume the following hierarchy:

- Product Category: Dental
- Plan: Dental Silver
- Coverages: Preventive Care, Orthodontia

Contribution rules might be defined as follows:

- Preventive Care coverage → Employer pays 20%
- Dental Silver Plan → Employer pays 15%
- Dental Category (all dental products) → Employer pays 10%

In this case:

- If Preventive Care coverage is selected, the 20% coverage-level rule applies.
- If no coverage-level rule exists for Surgery coverage under Dental Silver, the system looks at the plan level (Dental Silver = 15%).
- If no plan-level rule exists for Dental Gold, the system falls back to the broader product category (Dental = 10%).