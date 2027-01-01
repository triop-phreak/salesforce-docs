---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c1de54b804ec3af60c75ae67747d7813e63211217aaeac013e8854464959df4
title: LoginAnomalyEvent Upgraded Detection Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_em_loginanomalyevent_upgraded_detect_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_loginanomalyevent_upgraded_detect_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cfda29f02355e4a00723cac6c236a28d609bda6b49e95b9def2a6d41d55df0b
description: The LoginAnomaly real-time event now uses an upgraded detection model that produces more concise results. Detected anomalies return a more compact JSON payload and use a wider scoring scale.
products:
  - Cross Cloud
release: "264"
---
# LoginAnomalyEvent Upgraded Detection Model

The LoginAnomaly real-time event now uses an upgraded detection model that produces more concise results. Detected anomalies return a more compact JSON payload and use a wider scoring scale.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** This change is available to users with the Event Monitoring or Salesforce Shield license.

**How:** With the upgraded detection model, LoginAnomalyEvent behaves as follows:

- **Flattened SecurityEventData payload:** The SecurityEventData field returns a single flat JSON object with the detection's feature data, and internal model fields are removed before the event is published. Previously, SecurityEventData returned a nested object comparing two logins (Login1 and Login2), each with contributions, userAgent, and countryName.
- **Expanded score range:** The Score field uses a scale up to 9 instead of 0–1, and only detections scoring 4.5 or higher are emitted. Existing Transaction Security policy conditions, such as Score > 0.9, continue to match all anomalies detected by the upgraded model.
- **Unchanged event schema:** All LoginAnomalyEvent field names and data types remain the same.

No action is required unless you parse SecurityEventData directly or assume a maximum score of 1. If your Transaction Security Apex handler, flow, or downstream consumer uses the previous Login1 and Login2 structure, update it to support the flat JSON format. Don't assume a fixed set of keys when reading fields.