---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdf196f202a9f99f35f9d31066930c50783a2682e1c00ca19b90d74c2f99f09a
title: Improve Document Verification Accuracy with AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fsc_improve_document_verification_accuracy_with_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_improve_document_verification_accuracy_with_ai.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6eb038b41cc2ed41e1763b1a3caa1e6c26f62d2f3078e5dda28077951c5e2d64
description: Reduce manual effort and improve accuracy by using generative AI to verify user-submitted documents. Identify discrepancies between uploaded document content and Salesforce records, highlighting specific differences for immediate review. Faster verification helps your users accelerate onboarding and compliance workflows while maintaining high data standards.
products:
  - Cross Cloud
release: "262"
---
# Improve Document Verification Accuracy with AI

Reduce manual effort and improve accuracy by using generative AI to verify user-submitted documents. Identify discrepancies between uploaded document content and Salesforce records, highlighting specific differences for immediate review. Faster verification helps your users accelerate onboarding and compliance workflows while maintaining high data standards.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Agentforce Financial Services (formerly Financial Services Cloud) and Document Checklist Item permission set.

**Why:** The side-by-side comparison view now includes AI-generated explanations for document mismatches, helping auditors quickly understand discrepancies between document images and Salesforce record values.

**How:** To get started, turn on Einstein Generative AI, Data 360, and Know Your Customer in Setup. Turn on **AI-Powered Document Validation** in the Advanced Document Validation Settings and create Document Validation Definitions to map document types to specific Salesforce objects. Use the Request Document Extraction Validation invocable action to extract document data and identify discrepancies, preparing the document checklist item for review.

#### See Also

- [_Salesforce Help:_ AI-Powered Document Validation](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_ai_powered_document_validation.htm&language=en_US)