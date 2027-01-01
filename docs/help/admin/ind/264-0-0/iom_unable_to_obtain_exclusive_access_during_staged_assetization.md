---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc92008fcf064a40451d54b53d3a39f1e50ecb0ddc3b9b571d45e0c6198640dd
title: Unable to Obtain Exclusive Access During Staged Assetization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/iom_unable_to_obtain_exclusive_access_during_staged_assetization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.iom_unable_to_obtain_exclusive_access_during_staged_assetization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ecdaec4049ce602554849f2754da26fe71134a7b7c0847ae4fda8a022d85188
description: This issue can happen when there are multiple staged assetizations running in parallel, or some orchestration items are locking an account record.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Unable to Obtain Exclusive Access During Staged Assetization

This issue can happen when there are multiple staged assetizations running in parallel, or some orchestration items are locking an account record.

Avoid this issue by redesigning the orchestration plan to avoid a race condition.