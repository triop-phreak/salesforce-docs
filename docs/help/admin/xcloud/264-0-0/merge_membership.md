---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 323b0e20fe37726f4aa6241a6fe38ca0b5bd9b16c7477f0749a2f192ba3c7018
title: Merge and Unmerge Memberships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/merge_membership.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.merge_membership.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 712427640211bc10e377cc863a5bcd62c3846833866307bc7b1e0ab8dc4189ee
description: You can merge the memberships of two active loyalty program memberships. For example, you can merge duplicate memberships that are created by mistake or two or more memberships of an existing member. If two memberships are merged by mistake or if a member wants to separate their merged memberships, you can unmerge the memberships.
products:
  - Loyalty Management
release: "264"
---
# Merge and Unmerge Memberships

You can merge the memberships of two active loyalty program memberships. For example, you can merge duplicate memberships that are created by mistake or two or more memberships of an existing member. If two memberships are merged by mistake or if a member wants to separate their merged memberships, you can unmerge the memberships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled</td></tr></tbody></table>

- **[Understanding How Merging and Unmerging Memberships Work](https://help.salesforce.com/s/articleView?id=xcloud.merge_membership_workflow.htm&release=264.0.0&type=5)**  
    Learn how merging and unmerging memberships work.
- **[Points to Consider Before Merging or Unmerging Memberships](https://help.salesforce.com/s/articleView?id=xcloud.merge_membership_considerations.htm&release=264.0.0&type=5)**  
    Loyalty Program Member records can be merged and unmerged only when the records match a set of predefined conditions. Review the conditions before you use actions in Flow Builder to automate membership merging and unmerging.
- **[Merge Memberships](https://help.salesforce.com/s/articleView?id=xcloud.merge_membership_merge_action.htm&release=264.0.0&type=5)**  
    Use the Merge Loyalty Program Memberships action in Flow Builder to merge a source membership and a target membership. After the merge is completed, the status of the source membership changes to Merged while the status of the target membership remains active.
- **[Unmerge Memberships](https://help.salesforce.com/s/articleView?id=xcloud.merge_membership_unmerge_action.htm&release=264.0.0&type=5)**  
    Use the Unmerge Loyalty Program Memberships action in Flow Builder to unmerge a loyalty program membership. The action unmerges memberships that are in the Merged status from the membership that it was previously merged with. After a membership is unmerged, the membership is returned the tier, points, and vouchers, transaction journals, and ledgers that belonged to the membership before the merge.
- **[Set Up a Quick Action to Merge Memberships By Using a Template Flow](https://help.salesforce.com/s/articleView?id=xcloud.merge_membership_example.htm&release=264.0.0&type=5)**  
    The Merge Loyalty Program Membership screen flow automates the process of merging memberships and assigning eligible benefits to the target membership. To enable customer service representatives to merge memberships easily, add the flow to Loyalty Program Member records as a quick action.