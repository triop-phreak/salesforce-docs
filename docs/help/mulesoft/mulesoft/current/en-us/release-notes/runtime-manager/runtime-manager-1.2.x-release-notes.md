---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 538b88cdb2024a9007986d25fcaa64ec1612ba02827b5f697550b369f957b048
title: Runtime Manager 1.2.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager/runtime-manager-1.2.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager/runtime-manager-1.2.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5010828ce2e4fefef417cf3f6e2ece39fd244ec479da3826c7b236442d05e40c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: arm, runtime manager, release notes
---

# Runtime Manager 1.2.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.2.0

The Anypoint Runtime Manager Private Cloud Edition September 2015 release enables users to enhance
their unified monitoring experience by easily integrating their on-premises Mule servers and API
Gateways with third parties’ monitoring tools, such as Splunk & ELK, for monitoring, analytics and
governance.

### Hardware and Software Requirements

No change.

### Compatibility

Agent plugins integrations is compatible with the following runtime versions:

- Runtime Manager Agent 1.2.0 and above

- Availability: Cloud & On-Prem

- Mule 3.6.x and above

- API GW 2.1.x for API Analytics

### Features and Functionality

#### Agent Plugins Integration (Splunk & Log)

Users will now have the ability to monitor their applications with an out-of-the box integration
experience for monitoring tools such as Splunk & ELK. This enables the user to have a unified view
of all applications, servers, etc.

#### API Gateway Integration

Users now have the ability to integrate their API Gateway with Agent/ARM and pass API Metrics for
analytics and governance.

### Deprecated Features or Functionality

None.

### Resolved Issues

- Bug fixes for error while deleting servers

- Reconnection strategy for Agent

- Usability improvements while creating server groups

### Migration Guidance

See
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent).

### Known Issues

- No way to configure buffering support for Splunk from the UI.

**Workaround**: Use YAML file for configuration.

### Support

No change.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
