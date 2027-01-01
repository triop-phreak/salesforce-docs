---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2219e2198a33589b232e5cd59603be5e5542a67f3d362d46ea6ba7b862b24e4c
title: Configuration of Individual Enrollment Using APIs and Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_services_for_individual_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_services_for_individual_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1bc2ce2014a1e417dce900361ac848f696b71b8d843850d0b6aa5dc62f54a36
description: Use these out-of-the-box APIs and Omnistudio to manage members and plans for individual enrollment, or use custom implementation according to your business requirement.
products:
  - Insurance
release: "264"
---
# Configuration of Individual Enrollment Using APIs and Omnistudio

Use these out-of-the-box APIs and Omnistudio to manage members and plans for individual enrollment, or use custom implementation according to your business requirement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

   
| Functionality | description | connect api | implementation approach |
| --- | --- | --- | --- |
| Get Census Member Information | Get the primary and dependent member information. | N/A | Integration Procedures (DataRaptors) or Apex |
| Add Dependents | Add a dependent to the primary member | Add Member | Remote Action through OmniScript or Integration Procedures |
| Delete Dependents | Delete an existing dependent member. | Delete Member | Remote Action through OmniScript or Integration Procedures |
| Update Member | Update personal information for an existing dependent member. | Update Member | Remote Action through OmniScript or Integration Procedures |
| Get Eligible Plans for Selection | Get the eligible plans for a member based on the contract and the group class assigned to the member. | Get Eligible Plans | OmniStudio + API |
| Get Selected Plans | Capture and store selected plan information. Plan details are stored and passed for each member. | N/A | OmniStudio components or custom LWC |
| Rules | Apply business rules before adding or updating plans. Displays only coverages relevant to the user. Complements Add, Update, and Delete Plan APIs. | Rules Execution | OmniStudio + API |
| Add Plan | Assign plans to members based on user selections. | Add Member Plan | OmniStudio + API |
| Update Plan | Update existing member plans. Use the Update Plan API or combine Add and Delete APIs. | Update Member Plan | OmniStudio + API |
| Delete Plan | Remove a plan associated with a member. | Delete Member Plan | OmniStudio + API |
| Rating + Employee/Employer Contribution | Perform rating on selected plans. Calculates employee and employer contributions for group and nongroup scenarios. | Individual Enrollment Rating | OmniStudio + API |
| Enroll Family | Enroll a family (primary member and dependents) and issue the policy based on prior selections. | Enroll Family | OmniStudio + API |