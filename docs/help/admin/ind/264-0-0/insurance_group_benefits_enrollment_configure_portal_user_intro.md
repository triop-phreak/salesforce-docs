---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9148748eccf8a692d8e2e9144a568e088145f53901659990c8568ab9f7cb8dbe
title: Configure Enrollment for Portal User Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_enrollment_configure_portal_user_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_enrollment_configure_portal_user_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08805fe7d40610782d2630e9e1f75f3cc55f76e6785d04ecb78cd4eef30bf676
description: Learn how to extend Salesforce’s standard Group Enrollment process to also create portal users. This involves customizing the enrollment flow and setting up a batch job so census members enrolled in a group also get portal user accounts.
products:
  - Insurance
release: "264"
---
# Configure Enrollment for Portal User Creation

Learn how to extend Salesforce’s standard Group Enrollment process to also create portal users. This involves customizing the enrollment flow and setting up a batch job so census members enrolled in a group also get portal user accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

- **[Configure the Salesforce Flow for Enrollment to Create Portal Users](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_enrollment_configure_flow_portal_user.htm&release=264.0.0&type=5)**  
    You can use the out-of-the-box (OOTB) Group Enrollment flow to enroll group census members and create insurance policies based on their plan and coverage selection in the group census member plan.
- **[Configure the Batch Job to Create Portal Users](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_portal_users_batch_job.htm&release=264.0.0&type=5)**  
    The out-of-the-box Group Enrollment batch job references the Group Enrollment flow that’s shipped out of the box and can’t be modified. Perform this task to ensure the batch job uses the flow that’s customized to create portal users.