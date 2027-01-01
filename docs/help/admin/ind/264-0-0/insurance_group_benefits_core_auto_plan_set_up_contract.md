---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2dd37d6f0739f1a9ac2670934d3cc38137eee45043ef569a6640e2f1ba642c2
title: Set Up Automated Plan Assignment on an Insurance Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_auto_plan_set_up_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_set_up_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d29a93c99a0317c514d63beb586511bce7a8d8ea8f53c6ea91c215171e4e478
description: Configure an insurance contract to assign eligible plans to census members based on contract group plans and group class.
products:
  - Insurance
release: "264"
---
# Set Up Automated Plan Assignment on an Insurance Contract

Configure an insurance contract to assign eligible plans to census members based on contract group plans and group class.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note If a member's group class is not configured, the system evaluates plan eligibility without group class filtering.

1. Open the insurance contract record.
2. Set the **Auto Assign Plan** field to True.
3. In the Contract Group Plans related list, verify that for each product category, exactly one plan is eligible per member group class. If multiple plans exist for the same category and group class, either remove the extra contract group plans or plan to provide explicit plan selections in the census CSV for those members.
4. Save the contract.