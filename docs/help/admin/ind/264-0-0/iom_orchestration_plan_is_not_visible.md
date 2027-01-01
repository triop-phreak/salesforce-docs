---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c153000b284506b25b8bc6ae452bed15595f4c91e7ab1f729e9a1323dd06e84c
title: Orchestration Plan Is Not Visible
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/iom_orchestration_plan_is_not_visible.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.iom_orchestration_plan_is_not_visible.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09c64cf9bff39dc97cdcd7a3a80e3377c207f88a79d06224e77c9b4d8cb12674
description: Sometimes an orchestration plan doesn't appear, even when the record exists, because some a definition of an orchestration item within the plan has been deleted.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Orchestration Plan Is Not Visible

Sometimes an orchestration plan doesn't appear, even when the record exists, because some a definition of an orchestration item within the plan has been deleted.

Make sure that every orchestration item in the plan has an existing definition. If one is missing, then recreate the definition and associate it with the plan.