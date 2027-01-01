---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8ebf44c224dc5dffe262aba9bdb6cda3eecc2af0ad0e39a26fd34a038ddec18
title: Load Marketing Object Data at Scale with Bulk API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_marketing_object_bulk_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_marketing_object_bulk_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3baea836109aabf31c3390eccda5c00300212452aeb423df90512b46d1c4fdf4
description: Run high-volume inserts and upserts on marketing object records using Bulk API. To manage marketing object schemas programmatically, use the Metadata API. If you use Salesforce APIs for other data operations, apply the same tooling to marketing data without adopting a separate integration path.
products:
  - Cross Cloud
release: "264"
---
# Load Marketing Object Data at Scale with Bulk API

Run high-volume inserts and upserts on marketing object records using Bulk API. To manage marketing object schemas programmatically, use the Metadata API. If you use Salesforce APIs for other data operations, apply the same tooling to marketing data without adopting a separate integration path.

**Where:** This change applies to Salesforce Enterprise and Unlimited editions with:

- Marketing Cloud Next Growth and Advanced editions with the Salesforce Foundations add-on
- Marketing Cloud Account Engagement Growth, Plus, Advanced, or Premium editions with the Salesforce Foundations add-on
- Any Marketing Cloud Engagement+ edition with the Salesforce Foundations add-on

**Who:** To manage object schemas via Metadata API, developers need the Manage Marketing Objects permission. To perform record operations via Bulk API, they need the Modify All Marketing Object Records permission.