---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a388df370bf53771935c11ab3214db20d4e9483f8247f99d0bc1619769e85664
title: View Review Status and Cancel Internal Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_cancel_review_and_view_review_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_cancel_review_and_view_review_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a030274fa2eef2d9a20136d293a163bb7149f88af002fa658b2e868c8db3649a
description: Contract authors can check the review status and check whether all reviewer changes and comments are addressed.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# View Review Status and Cancel Internal Review

Contract authors can check the review status and check whether all reviewer changes and comments are addressed.

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To add the add-in to your Microsoft 365 Word: | Microsoft365WordUser |

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

The contract author can modify, cancel, or add new reviewers during the review process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note When assigning or modifying user access, ensure the user isn't a member of any shared groups with elevated permissions, such as Global Administrator or SharePoint Admin. Setting a lower permission level like View only won't apply because their existing admin role already grants full edit access to all documents in the folder.

1. On the Microsoft 365 editor add-in, click **View Review Status** to view the review status of individual reviewers.
2. Review the status of each reviewer, and manage the reviewers.
    
    ![Review status to manage status of reviewer or to cancel the review process.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_internalreviewerstatus.png)
    
    The contract author can click **Edit Reviewers** to edit the access type of reviewers. The contract author can also add and delete the reviewers.
    
    The contract author can click **Cancel Review** to cancel the review process, after which the reviewers have no access to the document.
3. Verify that the review status of each reviewer is marked as completed and confirm that all changes and comments are addressed.
    
    The contract author can check in the document at any state, and can decide when to do so, even if all comments were not resolved or reviewers did not mark the status as completed.
4. After reviewing the comments and changes (sections, clauses, text) in the document, click **Check In** to complete the review process.

**See Also**

[Internal and External Reviewer Statuses in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_internal_and_external_reviewer_statuses.htm&release=264.0.0&type=5 "Salesforce Contracts supports various reviewer statuses to enable contract authors to monitor and evaluate document review progress.")