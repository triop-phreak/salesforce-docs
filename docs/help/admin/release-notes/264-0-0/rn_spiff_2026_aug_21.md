---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0b840a994ce49fb0fa599801e4e34f6046ef4addbd750d0a452a8afad5f0e2e
title: Populate Documents with Live Quota Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_spiff_2026_aug_21.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_spiff_2026_aug_21.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e9a7d303fa689d9f4e4cc235ca3310351676e82abc3b7991c28a19acb77cc27
description: Dynamic merge fields in Salesforce Spiff now include a rep's quota value, not just the name of their assigned quota table, so document templates always reflect current quota data without a manual spreadsheet upload.
products:
  - Cross Cloud
release: "264"
---
# Populate Documents with Live Quota Values

Dynamic merge fields in Salesforce Spiff now include a rep's quota value, not just the name of their assigned quota table, so document templates always reflect current quota data without a manual spreadsheet upload.

**Where:** This change applies to Salesforce Spiff.

**Why:** Previously, dynamic merge fields inserted the name of a rep's assigned quota table into a document template. If you wanted to include the actual quota value, you were required to upload it as a spreadsheet. Now, the quota value itself is available as a dynamic merge field, so quota amounts in your documents always match current data in Spiff.

**How:** In the Document Designer, open the Merge Fields panel and browse or search under **Spiff** for the quota value you want to add to your template. If you later delete the quota table or remove the merge field from the template, Spiff removes it from the template and from any document that you haven't previously sent. However, documents that were already sent aren't affected.