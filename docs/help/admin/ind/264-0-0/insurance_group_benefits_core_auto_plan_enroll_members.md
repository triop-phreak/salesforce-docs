---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e1e834fb9056c603cc4c70d8be5b672f09549f7ae602859fa71dd3814416020
title: Enroll Members Using Automated Plan Assignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_auto_plan_enroll_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_enroll_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10d6d253f80f34583823b13419f94cc241a02798914ef0220e0c5a879cbc29b0
description: Upload a census CSV and enroll members, letting the system assign plans from the contract for members without explicit plan selections.
products:
  - Insurance
release: "264"
---
# Enroll Members Using Automated Plan Assignment

Upload a census CSV and enroll members, letting the system assign plans from the contract for members without explicit plan selections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

1. From the Group Census page, select the tab where you've configured the Enrollment LWC, and then click **Upload Census**.
2. Select the census CSV file.
3. Map fields in the source data to fields in Group Census Member records.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note If the CSV includes an Override Type column, map it to the Override Type Configuration field. Valid values are Default, Override Attributes, and Override Plans and Attributes. A blank value is treated as Default.
4. Click **Save**. Uploaded census members appear in the hierarchical tree view.
5. Review member and plan assignments in the tree view. Members without plan columns show plans derived from the contract.
6. Click **Enroll**.

A message confirms that the enrollment request has been initiated and provides a request ID. On the insurance contract, the Insurance Async Bulk Request field shows the request ID link, and the Enrollment Census field shows the census ID.