---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68e5602b91dbadc70827ec5ae3e1e96b49092449244351a1816ea9e061d195ea
title: Trigger Data 360 Activations Directly from a Flow (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_API_Activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_API_Activation.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2b2dcd0b1c34ddb5d9e5fd01e8c7c96e7b0850a7559d2ab15cbf0b9727b7e01
description: Create an API activation in Data 360 and trigger it from Flow Builder by using an API call. API activation expands where and how you can initiate activations. You can trigger activations mid-flow, precisely when they’re most impactful, independent of how a flow is triggered. This gives you the flexibility to start activations based on any Salesforce event, independent of a segment publish schedule.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Trigger Data 360 Activations Directly from a Flow (Beta)

Create an API activation in Data 360 and trigger it from Flow Builder by using an API call. API activation expands where and how you can initiate activations. You can trigger activations mid-flow, precisely when they’re most impactful, independent of how a flow is triggered. This gives you the flexibility to start activations based on any Salesforce event, independent of a segment publish schedule.

For example, a newly onboarded customer hasn’t claimed their welcome bonus via email. You can now invoke an activation to retarget them on Meta or Google Ads using a single Flow. This real-time response enables more dynamic and effective customer engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note API Activation is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**Where:** This change applies to Data 360 in the Developer, Enterprise, Performance, and Unlimited editions.

**When:** This functionality is available as a beta service starting in January 2026.

**How:** In Feature Manager, turn on the API Activation feature. From Data Cloud Setup, in the Quick Find box, enter Feature Manager, and then select API Activation (Beta).

#### See Also

- [_Salesforce Help_: Create an API Activation in Data 360 (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_api_activation.htm&language=en_US)
- [_Salesforce Help_: Create a Segment-Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_segment_triggered.htm&language=en_US)