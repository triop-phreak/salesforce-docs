---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65f7bb64f41425859f8eb5ae132b7244dccef0c61686d967f0c6f2915311634c
title: BulkApiResultEventStore Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/et_security_policy_types_bulkapiresulteventstore.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_bulkapiresulteventstore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf6c90b57dfaa7af01fa8bf020a9b78e3fcd460aa53606dfb6ee466c8701aba1
description: Bulk API Result Event policies detect when a user downloads the results of a Bulk API request.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# BulkApiResultEventStore Policies

Bulk API Result Event policies detect when a user downloads the results of a Bulk API request.

## Policy at a Glance

  
| Object | Conditions Available in Condition Builder | Actions |
| --- | --- | --- |
| BulkApiResultEventStore | Query, SessionLevel, SourceIp, UserId, Username | Block, Notifications |

## What You Can Do With It

Create a policy that can:

- Send you an email when Salesforce detects that a user has attempted to download the results of a Bulk API request