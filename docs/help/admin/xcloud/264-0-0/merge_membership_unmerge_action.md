---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 198d1bc1db9b5ad9c16b0153799a7098e40e614557afaa1dd7f516af00edf55f
title: Unmerge Memberships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/merge_membership_unmerge_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.merge_membership_unmerge_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d39e59f4a21bf661cb9f9bcf01dd33c69065cbfcefde7f2bb3fe12745f3953c
description: Use the Unmerge Loyalty Program Memberships action in Flow Builder to unmerge a loyalty program membership. The action unmerges memberships that are in the Merged status from the membership that it was previously merged with. After a membership is unmerged, the membership is returned the tier, points, and vouchers, transaction journals, and ledgers that belonged to the membership before the merge.
products:
  - Loyalty Management
release: "264"
---
# Unmerge Memberships

Use the Unmerge Loyalty Program Memberships action in Flow Builder to unmerge a loyalty program membership. The action unmerges memberships that are in the Merged status from the membership that it was previously merged with. After a membership is unmerged, the membership is returned the tier, points, and vouchers, transaction journals, and ledgers that belonged to the membership before the merge.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled</td></tr></tbody></table>

The Unmerge Loyalty Program Memberships action returns to a membership the points and vouchers that the membership held before the merge and changes the membership status from Merged to Active. The merged membership is also assigned back the tier and the transaction journals. The transaction journals and vouchers are transferred back from the active membership that's specified as the target during the merge. After the unmerge is completed, the target membership retains the currently assigned tier.

In the Unmerge Loyalty Program Memberships action, always specify the ID of the merged Loyalty Program Member record to unmerge. After the unmerge is completed, the status of the Loyalty Program Member Merge record that's created during the merge is changed to Unmerged.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example Maria Jimenez has two memberships, Maria J and M Jimenez. Maria wants to keep Maria J as the active membership and transfer the points and vouchers of the M Jimenez membership to the Maria J membership. Here’s what both memberships look like:

   
| Loyalty Program Member | Points Balance | Count of Vouchers | Current Tier |
| --- | --- | --- | --- |
| Maria J | 200 | 1 | Silver |
| M Jimenez | 800 | 4 | Gold |

To merge Maria’s memberships, these values are provided as the inputs for the Merge Loyalty Program Memberships action:

- Reason: Member request
- Source Loyalty Program Member ID: 0lMT100000001JnMAK
- Target Loyalty Program Member ID: 0lMT100000001JnMAI
- Transfer Vouchers to Target Member: Included
- Use Higher Current Tier for Target Member: Included

After the memberships are merged, here’s how the Maria J membership looks:

   
| Loyalty Program Member | Points Balance | Count of Vouchers | Current Tier |
| --- | --- | --- | --- |
| Maria J | 800 | 5 | Gold |

After a few days, Maria realizes that she needs both memberships and requests for the memberships to be unmerged. Here’s how the merged membership and the active membership look before the unmerge:

    
| Loyalty Program Member | Points Balance | Count of Vouchers | Current Tier | Status |
| --- | --- | --- | --- | --- |
| Maria J | 1,000 | 5 | Gold | Active |
| M Jimenez | 0 | 0 | \- | Merged |

Here's the input value of the Unmerge Loyalty Program Memberships action that's provided to unmerge the M Jimenez membership: `Merged Loyalty Program Member ID: 0lMT100000001JnMAK`.

After the M Jimenez membership is unmerged, here's what both memberships of Maria Jimenez look like:

    
| Loyalty Program Member | Points Balance | Count of Vouchers | Current Tier | Status |
| --- | --- | --- | --- | --- |
| Maria J | 200 | 1 | Silver | Active |
| M Jimenez | 800 | 4 | Gold | Active |

#### See Also

- [_Salesforce Help_: Understanding How Merging and Unmerging Memberships Work](https://help.salesforce.com/s/articleView?id=xcloud.merge_membership_workflow.htm&release=264.0.0&type=5 "Learn how merging and unmerging memberships work.")
- [_Salesforce Help_: Points to Consider Before Merging or Unmerging Memberships](https://help.salesforce.com/s/articleView?id=xcloud.merge_membership_considerations.htm&release=264.0.0&type=5 "Loyalty Program Member records can be merged and unmerged only when the records match a set of predefined conditions. Review the conditions before you use actions in Flow Builder to automate membership merging and unmerging.")
- [_SOAP API Developer Guide_: Core Data Types Used in API Calls](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_concepts_core_data_objects.htm)