---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e23347a8a3870c520c6b01b3246adaa94676e8225f44a16397ffb3a871e8af99
title: Route Activation-Triggered Flows by How Audience Records Change
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_delta_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_delta_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42409582958760fcbe28bbc383f17ce8768eb5fbd4a711df61f4f101e2c1c6fd
description: In the Decision element, use the Delta Type field on the $ActivationData variable to branch an activation-triggered flow based on how an audience record changed since the last activation refresh. For example, send added records down one path and updated records down another.
products:
  - Cross Cloud
release: "264"
---
# Route Activation-Triggered Flows by How Audience Records Change

In the Decision element, use the Delta Type field on the `$ActivationData` variable to branch an activation-triggered flow based on how an audience record changed since the last activation refresh. For example, send added records down one path and updated records down another.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**How:** In Flow Builder, open an activation-triggered flow and add a **Decision** element. In a condition, select **Delta Type** from the `$ActivationData` variable, and then select **Record Added** or **Record Updated** as the value. Select Record Added to route only records the last refresh added to the activation. Select Record Updated to route only existing records that the last refresh updated.