---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 405f34671711c6d5d93885e7018e56a083ea8c4198d485152a25b1cdf0788389
title: External Review in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_external_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_external_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52dcefce84263075e7c4f14f5509c272c5ecb6a40fa9f1831f20f49063e3d1dc
description: Contract authors can send documents to external parties for evaluation, feedback, and suggested changes. After external reviewers provide their input, the author incorporates the feedback and checks in the final document version.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# External Review in Salesforce Contracts

Contract authors can send documents to external parties for evaluation, feedback, and suggested changes. After external reviewers provide their input, the author incorporates the feedback and checks in the final document version.

The online and offline review modes describe the approaches to initiating and managing external reviews throughout the contract lifecycle. Online reviews take place electronically within the Salesforce application or via connected systems, offering both private and nonprivate review options. In contrast, offline reviews occur outside Salesforce, where the contract is downloaded, shared, and reviewed. Feedback and changes are later reconciled in Salesforce by using the import method.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note If you're using the default state model, the contract must be in Negotiating state to get the Initiate External Review action.

- **[Initiate Online External Review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_initiate_online_external_review_concept.htm&release=264.0.0&type=5)**  
    Contract authors can send documents for external review in Private or Non-Private mode. Non-private reviews use the Microsoft 365 add-in with shared visibility. Private reviews create a sanitized document copy that protects internal data, granting ownership only to external reviewers until the review is complete.
- **[Initiate Offline External Review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_offline_external_review.htm&release=264.0.0&type=5)**  
    Contract authors can initiate an offline external review process from Salesforce.
- **[Reviewer Actions in External Reviews](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_in_external_review.htm&release=264.0.0&type=5)**  
    An external reviewer can initiate the review process by clicking the review link in the email received from the contract author. This occurs when the reviewer is added in the Initiate External review process.
- **[View Review Status and Cancel External Review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_view_review_status_and_cancel_external_review.htm&release=264.0.0&type=5)**  
    Contract authors can check the review status and check whether all reviewer changes and comments are addressed.