---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89f34517e7af7d96a7c519941119864786b74f99b995df8e24e6889c60e082cc
title: Extra Steps to Enable Rollups for Opportunities, Policies, Claims, and Referrals (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_group_record_rollup_additional_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_group_record_rollup_additional_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88fca97652aba460f0fde51fef936e9a40d7f3129d3d16595e111ca0bb83eb52
description: Not all objects are set up for group-level rollups by default. If you don’t see related lists for insurance-related objects, cases, opportunities, or referrals, add picklist values to the Rollup__c field on the Account Contact Relationship object.
products:
  - Financial Services
release: "264"
---
# Extra Steps to Enable Rollups for Opportunities, Policies, Claims, and Referrals (Managed Package)

Not all objects are set up for group-level rollups by default. If you don’t see related lists for insurance-related objects, cases, opportunities, or referrals, add picklist values to the Rollup\_\_c field on the Account Contact Relationship object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

- In new orgs with Insurance for Financial Services Cloud, the Rollup\_\_c field on the Account Contact Relationship object includes the insurance-related picklist values. However, if you’re configuring Insurance for Financial Services Cloud in an existing org, perform these steps to add the picklist values.
- To show all Primary Group member cases on a related list at the group level, add Cases as a picklist value to the Rollup\_\_c field on Account Contact Relationship.
- To show all Primary Group member opportunities on a related list at the group level, add Opportunities as a picklist value to the Rollup\_\_c field on Account Contact Relationship.
- To show all Primary Group member referrals on a related list at the group level, add Referrals as a picklist value to the Rollup\_\_c field on Account Contact Relationship.

1. From Setup, open **Object Manager**.
2. In the Quick Find box, enter Account Contact Relationship, and then select **Account Contact Relationship**.
3. Click **Fields & Relationships**, and then select **Roll-Ups**.
4. Under Values, click **New**.
5. In the Roll-Ups field, enter these picklist values. Enter each value on its own line.
    
    - Cases
    - Claims
    - Claim Participants
    - Insurance Policies
    - Insurance Policy Participants
    - Opportunities
    - Referrals
6. Save your changes.