---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa59ceb33624c6eacb2a143c1cf518b69046ca4a1741743de35345ae953c29a8
title: Monitor TDTM Framework Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/monitor_tdtm.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.monitor_tdtm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c10ea104cc3f00fcdd5751693d78b19cd812c0e687332fd4a294f6de99e4df80
description: If you've created custom triggers, stay current with product releases to identify any changes to our TDTM framework that might require changes to your custom triggers.
products:
  - Education Cloud
release: "264"
---
# Monitor TDTM Framework Changes

If you've created custom triggers, stay current with product releases to identify any changes to our TDTM framework that might require changes to your custom triggers.

For example, EDA version 1.100 introduced the `TDTM_Event`, `TDTM_Lead`, `TDTM_Task`, and `TDTM_User` Trigger Handlers. If you had previously created custom triggers for any of these objects, we recommend deleting your custom triggers. Maintaining one trigger for each object helps avoid re-entrancy issues.