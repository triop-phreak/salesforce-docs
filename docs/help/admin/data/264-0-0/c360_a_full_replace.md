---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b1481d7953c554cecf6f987b92952ec8486a259477cb62da3c13fd1ebb22fce
title: Full Refresh
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_full_replace.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_full_replace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69f5b027f2f0a76a4c854f81133001c30ed6ef7e5586657f57c8a2b973c40612
description: Learn more about the Full Refresh extract method in Data 360 and when to use it.
products:
  - Data 360
release: "264"
---
# Full Refresh

Learn more about the Full Refresh extract method in Data 360 and when to use it.

The full snapshot option called Full Refresh, guarantees that all data for all time is sent continuously.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The Full Refresh extract method can be used on data of 100 million rows or smaller. For larger data groups, use either Delta Extract by Date or by Number.

Use Full Refresh when you expect data to change frequently but the magnitude of data is reasonably static, for example, with audience membership.