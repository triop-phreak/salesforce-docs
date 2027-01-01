---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 107a994151dce3880504743388138635b4e23c5ade0ab2fad6666be885f24805
title: Turn Auto-Scroll On or Off for the Service Assistant Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_auto-scroll.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_auto-scroll.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bd107333b04e13b42301b9ed080cfa876518ae627275970252d26840856d0d0
description: You can now turn auto-scroll on or off for the Service Assistant component. With dynamic service plans, Service Assistant creates plan steps quickly as the record updates in real-time and automatically scrolls service reps to the latest step at the bottom of the component when it's generated, even if a rep is still working on previous steps. Previously, auto-scroll was always on and you couldn't turn it off.
products:
  - Cross Cloud
release: "264"
---
# Turn Auto-Scroll On or Off for the Service Assistant Component

You can now turn auto-scroll on or off for the Service Assistant component. With dynamic service plans, Service Assistant creates plan steps quickly as the record updates in real-time and automatically scrolls service reps to the latest step at the bottom of the component when it's generated, even if a rep is still working on previous steps. Previously, auto-scroll was always on and you couldn't turn it off.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Einstein for Service, Agentforce for Service, and Agentforce 1 editions. This feature requires the Service Planner Add-on and Adaptive Experience Add-on licenses.

**Feature Support:** This feature is available in Service Assistant for Case, Messaging, and Voice.

**When:** This feature is available starting September 30, 2026.

**Who:** To configure auto-scroll for the Service Assistant component, admins need the Service Planner Builder permission set.

**How:** Auto-scroll is turned on by default. To turn auto-scroll off, open Lightning App Builder for the record page that Service Assistant is added to. Select the Service Assistant component to open the component settings, and then deselect **Auto-Scroll to New Messages** and save your page layout.

![Auto-scroll example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_auto-scroll.png)

#### See Also

- [_Salesforce Help:_ Configure Auto-Scroll](https://help.salesforce.com/s/articleView?id=service.sp_comp_scroll_config.htm&language=en_US)