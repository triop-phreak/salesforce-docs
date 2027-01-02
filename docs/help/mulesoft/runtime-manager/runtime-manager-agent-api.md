---
product: Runtime Manager
keywords: agent, mule, esb, servers, monitor, notifications, external systems, third party, get status, metrics
---

# Runtime Manager Agent API

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](../_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](../_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

The Runtime Manager agent API enables you to manage your on-premises Mule runtime engine directly
using a REST API.

For the majority of use cases, you need only to install and configure the Runtime Manager agent. To
use the Runtime Manager agent for more than managing the communication between Runtime Manager and
on-premises Mule instances, use the Runtime Manager Agent API.

The Runtime Manager agent REST API enables you to programmatically access these functions of the
agent:

- Deploy Mule applications.

- Deploy Mule domains.

- Create a cluster of Mule servers.

- Monitor JMX beans.

- Configure system properties.

- Configure log levels.

- Configure Mule agent plugins, such as:

  - Event tracking

  - Splunk integration

  - ELK integration

For an interactive reference of all the operations that are supported through the API, see
[Runtime Manager Agent API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/mule-agent-plugin-api/minor/1.1/pages/home/)
on Exchange.

## See Also

- [Install or Update the Runtime Manager Agent](installing-and-configuring-runtime-manager-agent)

- [JMX Service](jmx-service)

- [Runtime Manager Agent Notifications](runtime-manager-agent-notifications)
