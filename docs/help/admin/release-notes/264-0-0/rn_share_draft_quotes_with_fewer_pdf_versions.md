---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cf4202ee2e64afc638d935f0ed951c7ec9893a4908eada983130fae9fd4078b
title: Share Draft Quotes with Fewer PDF Versions and Prefilled Recipients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_share_draft_quotes_with_fewer_pdf_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_share_draft_quotes_with_fewer_pdf_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc26f44e7e89a01ba9a9042f328b150783b03a9335fb07d99f5a6458866824fd
description: When your sales reps email draft quotes to customers, the updated Draft Quote Sharing bundle generates a new quote PDF version. The bundle generates a new version only if the quote or its quote line items have changed. The email composer To field is prefilled with the quote email address, or if that address isn't present, the contact email address. When both addresses are present, the quote email address takes priority.
products:
  - Cross Cloud
release: "264"
---
# Share Draft Quotes with Fewer PDF Versions and Prefilled Recipients

When your sales reps email draft quotes to customers, the updated Draft Quote Sharing bundle generates a new quote PDF version. The bundle generates a new version only if the quote or its quote line items have changed. The email composer To field is prefilled with the quote email address, or if that address isn't present, the contact email address. When both addresses are present, the quote email address takes priority.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Advanced license.

**Who:** To design quote document templates, admins need the DocDesigner permission set.

**How:** In Salesforce Go, click **Quote Negotiation and E-Signature**. Install the **Draft Quote Sharing** bundle in a sandbox.