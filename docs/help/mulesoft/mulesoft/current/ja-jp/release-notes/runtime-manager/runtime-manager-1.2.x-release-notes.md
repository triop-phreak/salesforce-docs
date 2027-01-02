---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c79ff933d6ca48732a06c0f5cafa5f26f68bbe739aeca69d8dcfa5078e76e999
title: Runtime Manager 1.2.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/runtime-manager-1.2.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-1.2.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 602f998215356064ce69069fc9fc5b3b7542fe87fe3a2093a35d4f58446f5dcc
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager 1.2.x Release Notes

## [](#1-2-0)1.2.0

The Anypoint Runtime Manager Private Cloud Edition September 2015 release enables users to enhance their unified monitoring experience by easily integrating their on-premises Mule servers and API Gateways with third parties’ monitoring tools, such as Splunk & ELK, for monitoring, analytics and governance.

### [](#hardware-and-software-requirements)Hardware and Software Requirements

No change.

### [](#compatibility)Compatibility

Agent plugins integrations is compatible with the following runtime versions:

- Runtime Manager Agent 1.2.0 and above
- Availability: Cloud & On-Prem
- Mule 3.6.x and above
- API GW 2.1.x for API Analytics

### [](#features-and-functionality)Features and Functionality

#### [](#agent-plugins-integration-splunk-log)Agent Plugins Integration (Splunk & Log)

Users will now have the ability to monitor their applications with an out-of-the box integration experience for monitoring tools such as Splunk & ELK. This enables the user to have a unified view of all applications, servers, etc.

#### [](#api-gateway-integration)API Gateway Integration

Users now have the ability to integrate their API Gateway with Agent/ARM and pass API Metrics for analytics and governance.

### [](#deprecated-features-or-functionality)Deprecated Features or Functionality

None.

### [](#resolved-issues)Resolved Issues

- Bug fixes for error while deleting servers
- Reconnection strategy for Agent
- Usability improvements while creating server groups

### [](#migration-guidance)Migration Guidance

See [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent).

### [](#known-issues)Known Issues

- No way to configure buffering support for Splunk from the UI.

**Workaround**: Use YAML file for configuration.

### [](#support)Support

No change.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)