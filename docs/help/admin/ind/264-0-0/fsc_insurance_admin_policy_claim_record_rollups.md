---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5dfa9d4d3369f25bf7ff5c3e878e922ac92b7573cb8db458aa59ad6691ba6db
title: Enable Policy and Claim Record Rollups at Household Level
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_policy_claim_record_rollups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_policy_claim_record_rollups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5031164e84a7d0fd5364de25f79b6aae563f4312249bb4e430fcb442d8be2621
description: To show insurance policies, claims, insurance policy participants, and claim participants as related lists at the household level, add Insurance Policies, Claims, Insurance Policy Participants, and Claim Participants as picklist values to the Rollup__c field on the Account Contact Relationship object. The Insurance Policies related list shows the policies where household members are primary insured (NamedInsuredId). The Claims related list shows the claims related to household members’ accounts.
products:
  - Financial Services
release: "264"
---
# Enable Policy and Claim Record Rollups at Household Level

To show insurance policies, claims, insurance policy participants, and claim participants as related lists at the household level, add Insurance Policies, Claims, Insurance Policy Participants, and Claim Participants as picklist values to the Rollup\_\_c field on the Account Contact Relationship object. The Insurance Policies related list shows the policies where household members are primary insured (NamedInsuredId). The Claims related list shows the claims related to household members’ accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, open **Object Manager**, and click **Account Contact Relationship**.
2. Click **Fields & Relationships**, and then select **Roll-Ups**.
3. Under Values, click **New**.
4. In the Roll-Ups field, enter these picklist values. Enter each value on its own line.
    
    - Insurance Policies
    - Insurance Policy Participants
    - Claims
    - Claim Participants
5. Click **Save**.