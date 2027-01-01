---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fa8dacc0f3b528c11a8f38dc02e85f6f3282d2dbdae86680a703ffc16bf9d39
title: Keep End Elements Right Where You Placed Them
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_builder_end_elements_saved_to_metadata_264.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_end_elements_saved_to_metadata_264.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cdf6d1efd4dd76bd42407ab52ca82b8292bdd648671ccef87af73876eae01b5
description: Flow Builder automatically saves end elements to your flow's metadata whenever you save in auto-layout, with no setup or action required. Your canvas layout stays exactly as you left it, with no more reshuffling when you save or reload. Because every end element appears explicitly in the flow's XML, tools that read metadata get full visibility into where your flow ends.
products:
  - Cross Cloud
release: "264"
---
# Keep End Elements Right Where You Placed Them

Flow Builder automatically saves end elements to your flow's metadata whenever you save in auto-layout, with no setup or action required. Your canvas layout stays exactly as you left it, with no more reshuffling when you save or reload. Because every end element appears explicitly in the flow's XML, tools that read metadata get full visibility into where your flow ends.

**Where:** This change applies to Lightning Experience in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** Previously, flow metadata didn't include the end elements, so Flow Builder created them on the canvas each time you opened the flow. Now that Flow Builder saves end elements to metadata in auto-layout, your flow's canvas layout persists across saves and reloads. Because every end element appears in the flow's XML, tools that read metadata get full visibility into where your flow ends.

**How:** Flow Builder automatically creates and saves end elements to metadata whenever you save a flow in auto-layout. Existing flows get explicit end elements added to their metadata the next time you save them. When you reopen an existing flow after saving, end elements appear on the canvas in their saved positions.