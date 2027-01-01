---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03cbae522e7ef0a21c0ad073eb86fb9cb9b62ae50e1650ce944017f57fdcac61
title: System-Wide Timeouts and Retry Policies in OM Plus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_system_wide_timeouts_and_retry_policies_in_om_plus_237192.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_system_wide_timeouts_and_retry_policies_in_om_plus_237192.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24ae29c9d42801843682011244c53db902b55090b113f73ed8d5a9a5f16cda42
description: You can define a default timeout and a default retry policy that applies to all auto tasks and callouts that aren't explicitly specified to follow a different policy.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# System-Wide Timeouts and Retry Policies in OM Plus

You can define a default timeout and a default retry policy that applies to all auto tasks and callouts that aren't explicitly specified to follow a different policy.

OffPlatform\_PlanDefintion is a special Plan Definition for defining various templates that Order Management Plus uses. In particular, OffPlatform\_PlanDefintion defines OffPlatform\_Callout\_Template and OffPlatform\_AutoTask\_Template that provide default Retry Policy and Timeout for Callouts and Auto tasks.

You can configure the default timeout and retry policies through these predefined definitions.

By default, the Timeout is set to 30,000 ms for Auto task and Callouts, and there are Default Retry Policies for Auto task and Callout. Any changes to these settings are synchronized to Order Management Plus using the usual Catalog Sync procedure.

Auto Task and Callout Orchestration Item Definitions are part of OffPlatform\_PlanDefinition, which is installed in SFDC by default. The Plan Definition is automatically created by XOMPostInstall and is included in the post-installation.