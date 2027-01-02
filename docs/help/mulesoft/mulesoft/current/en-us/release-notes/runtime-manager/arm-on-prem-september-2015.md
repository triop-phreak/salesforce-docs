---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e25a2cb59237fc0557d67e6091df676515538d6248931c4b19c7bbf96f63e4d5
title: Anypoint Runtime Manager Private Cloud Edition September 2015
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager/arm-on-prem-september-2015.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager/arm-on-prem-september-2015
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0a617216388ea2bf9626297e66624297858f29550c66e1bdb06a886d8a3bd534
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: release notes, arm, runtime manager, on premises, on premise, on-premise, local
---

# Anypoint Runtime Manager Private Cloud Edition September 2015

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Anypoint Runtime Manager Private Cloud Edition September 2015 release enables users to enhance
their unified monitoring experience by easily integrating their on-premises Mule servers and API
Gateways with third parties’ monitoring tools, such as Splunk & ELK, for monitoring, analytics and
governance.

## Hardware and Software Requirements

No change.

## Compatibility

Agent plugins integrations is compatible with the following runtime versions: \* Runtime Manager
Agent 1.2.0 and above \* Mule 3.6.x and above \* API GW 2.1.x for API Analytics

## Features and Functionality

### Agent Plugins Integration (Splunk & Log)

Users will now have the ability to monitor their applications with an out-of-the box integration
experience for monitoring tools such as Splunk & ELK. This enables the user to have a unified view
of all applications, servers, etc.

### API Gateway Integration (Splunk & Log)

Users now have the ability to integrate their API Gateway with Agent/ARM and pass API Metrics for
analytics and governance.

### Deprecated Features or Functionality

None.

### Resolved Issues

- Bug fixes for error while deleting servers

- Reconnection strategy for Agent

- Usability improvements while creating server groups

## Known Issues

No way to change buffering configuration for Splunk from the UI.

## Support

No change.
