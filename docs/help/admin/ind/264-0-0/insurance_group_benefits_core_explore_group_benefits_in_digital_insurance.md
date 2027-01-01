---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60389cff7776a6a137f26cd9f5a7f60768171cefd4f945955a1ed62796479172
title: Explore Group Benefits in Digital Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_explore_group_benefits_in_digital_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_explore_group_benefits_in_digital_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5be16ec44a97d00d75a2a633149c6e3e3e9479ce0f470d91c4c68a711a32f18
description: Effectively manage the insurance plans offered to groups, such as employees and their dependents, by using the Group Benefits feature on the Digital Insurance platform. Simplify the Group Benefits workflow through a unified platform for all processes, including census management, quote configuration and pricing, contract creation, enrollment, member and contract mid-term adjustments, and renewal.
products:
  - Insurance
release: "264"
---
# Explore Group Benefits in Digital Insurance

Effectively manage the insurance plans offered to groups, such as employees and their dependents, by using the Group Benefits feature on the Digital Insurance platform. Simplify the Group Benefits workflow through a unified platform for all processes, including census management, quote configuration and pricing, contract creation, enrollment, member and contract mid-term adjustments, and renewal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Group Benefits supports the full lifecycle of a group insurance contract, from setting up products through renewal. Use the following topics to find the area that matches your task. To see how the stages connect, start with [How the Group Benefits Policy Lifecycle Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_lifecycle_overview.htm&release=264.0.0&type=5 "Track member pricing, plan configuration, and cost detail across quoting, enrollment, mid-term changes, contract changes, and renewal to ensure that members receive the right benefits and that group costs remain accurate throughout the contract lifecycle.").

- [Set Up Group Benefits Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_product_modelling.htm&release=264.0.0&type=5 "Model group insurance products like Medical Platinum with group classes, census members, and coverages in a reusable hierarchy. This flexible structure supports different group benefit plans and keeps quoting, rating, and enrollment consistent. It also helps insurers deliver accurate group quotes and provide members with a smoother plan selection experience."): Define the product structure, attributes, categories, and catalog that group quotes use.
- [Group Census Management](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_group_census_management.htm&release=264.0.0&type=5 "A Group Census is a central concept in group insurance. It represents a snapshot of all eligible members of a group (such as employees of an employer) and their dependents. Insurance carriers use census data at every stage of the group benefits lifecycle, including quoting, rating, enrollment, mid-term adjustments, and renewal."): Create group classes and census records, and upload and manage member data.
- [Group Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_group_quoting.htm&release=264.0.0&type=5 "Quickly and efficiently configure, reprice, and view group quotes to help your customers provide their employees with exactly the coverage they need. Group quoting is supported for member-based, member stored, and summary-based quotes."): Configure products, member-specific plan configuration, pricing, taxes, fees, and rating for a group quote.
- [Create a Contract from a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_contract_from_quote.htm&release=264.0.0&type=5 "After you approve a group quote and the customer agrees to purchase coverage, create a contract from the quote."): Turn a confirmed quote into a group insurance contract.
- [Group Benefits Bulk and Individual Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bulk_individual_enrollment_intro.htm&release=264.0.0&type=5 "The Insurance Group Census Lightning web component for the Salesforce data model shows group members, dependents. You can add, update, or delete group census members and dependents using the LWC. For the enrollment census type, you can also view plans information in the grid and configure the same using the Configure Plans modal. With the individual enrollment flow, individual group members can also view eligible plans, optional coverages, premiums, and contributions, and enroll themselves directly using the APIs or invocable actions."): Prepare the enrollment census, assign plans, and enroll members.
- [Manage Member Changes During the Current Term](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_mta_overview.htm&release=264.0.0&type=5 "A member mid-term adjustment (MTA) updates one member's active coverage during the contract term without changing coverage for the rest of the group."): Adjust an individual member’s coverage during the contract term.
- [Contract Mid-Term Adjustments for Group Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_mta_overview.htm&release=264.0.0&type=5 "Change group plans, coverages, eligibility, or covered membership during the current contract term."): Change plans, coverages, or eligibility for the whole contract during the term.
- [Renew Member Policies for a New Contract Term](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_renewal_overview.htm&release=264.0.0&type=5 "Renewal creates member policies for the next contract term based on the plans members select on the renewal census."): Create member policies for the next contract term.
- [Understand Contract Transactions](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transactions_overview.htm&release=264.0.0&type=5 "A contract transaction summarizes the financial activity of policy transactions under a group insurance contract."): Review contract-level financial activity aggregated from policy transactions.

- **[How the Group Benefits Policy Lifecycle Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_lifecycle_overview.htm&release=264.0.0&type=5)**  
    Track member pricing, plan configuration, and cost detail across quoting, enrollment, mid-term changes, contract changes, and renewal to ensure that members receive the right benefits and that group costs remain accurate throughout the contract lifecycle.
- **[Group Benefits Entity Relationship Diagram](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_entity_relationship_diagram.htm&release=264.0.0&type=5)**  
    Entities and relationships involved in group insurance management involving journey from managing census and group class data for the account to configuration of quotes, creation of contracts and issuance of policies for the group members.
- **[Set Up Group Benefits Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_product_modelling.htm&release=264.0.0&type=5)**  
    Model group insurance products like Medical Platinum with group classes, census members, and coverages in a reusable hierarchy. This flexible structure supports different group benefit plans and keeps quoting, rating, and enrollment consistent. It also helps insurers deliver accurate group quotes and provide members with a smoother plan selection experience.
- **[Group Census Management](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_group_census_management.htm&release=264.0.0&type=5)**  
    A Group Census is a central concept in group insurance. It represents a snapshot of all eligible members of a group (such as employees of an employer) and their dependents. Insurance carriers use census data at every stage of the group benefits lifecycle, including quoting, rating, enrollment, mid-term adjustments, and renewal.
- **[Group Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_group_quoting.htm&release=264.0.0&type=5)**  
    Quickly and efficiently configure, reprice, and view group quotes to help your customers provide their employees with exactly the coverage they need. Group quoting is supported for member-based, member stored, and summary-based quotes.
- **[Create a Contract from a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_contract_from_quote.htm&release=264.0.0&type=5)**  
    After you approve a group quote and the customer agrees to purchase coverage, create a contract from the quote.
- **[Group Benefits Bulk and Individual Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bulk_individual_enrollment_intro.htm&release=264.0.0&type=5)**  
    The Insurance Group Census Lightning web component for the Salesforce data model shows group members, dependents. You can add, update, or delete group census members and dependents using the LWC. For the enrollment census type, you can also view plans information in the grid and configure the same using the Configure Plans modal. With the individual enrollment flow, individual group members can also view eligible plans, optional coverages, premiums, and contributions, and enroll themselves directly using the APIs or invocable actions.
- **[Manage Member Changes During the Current Term](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_mta_overview.htm&release=264.0.0&type=5)**  
    A member mid-term adjustment (MTA) updates one member's active coverage during the contract term without changing coverage for the rest of the group.
- **[Contract Mid-Term Adjustments for Group Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_mta_overview.htm&release=264.0.0&type=5)**  
    Change group plans, coverages, eligibility, or covered membership during the current contract term.
- **[Renew Member Policies for a New Contract Term](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_renewal_overview.htm&release=264.0.0&type=5)**  
    Renewal creates member policies for the next contract term based on the plans members select on the renewal census.
- **[Understand Contract Transactions](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transactions_overview.htm&release=264.0.0&type=5)**  
    A contract transaction summarizes the financial activity of policy transactions under a group insurance contract.
- **[Group Benefits Usage Considerations](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_usage_considerations.htm&release=264.0.0&type=5)**  
    Use of Insurance Group Benefits impacts the consumption of credits used for billing in these usage types.
- **[APIs for Insurance Group Benefits Management](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_apis.htm&release=264.0.0&type=5)**  
    Enhance your insurance group benefits management with APIs.