---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a29001c4b404551bd504ae713f43be56c18fdd73965264de79ca335930da413
title: Monitor and Troubleshoot External Change Data Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_object_change_tracking_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_object_change_tracking_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2555f270557636ee056561ddd7bab3466cc069078567de14be7ae97327a2f041
description: Check these tips when troubleshooting change tracking on external objects.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Monitor and Troubleshoot External Change Data Capture

Check these tips when troubleshooting change tracking on external objects.

- To check the status of external data change tracking, query the BackgroundOperation object.
- Each BackgroundOperation record is available for inspection for one day. You can include the ExpiresAt field in your SOQL query of the BackgroundOperation object to check when the record expires.
- Set up and view debug logs.