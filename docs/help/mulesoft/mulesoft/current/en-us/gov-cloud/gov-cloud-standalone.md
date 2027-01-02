---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9e6ceca0f7258cb0970eb9d00e6d91ce692fba65f9ef3462df5455de3c3f88d8
title: Standalone Mule Support in MuleSoft Government Cloud
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gov-cloud/gov-cloud-standalone.md
canonical_url: https://docs.mulesoft.com/gov-cloud/gov-cloud-standalone
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 07bad541d75ba5da1faadbe96f5137f594264cc5d8e0315d337fbc04bb9dc0b5
description: MuleSoft Documentation Site
products:
  - MuleSoft Government Cloud
latest: true
---
---
product: MuleSoft Government Cloud
---

# Standalone Mule Support in MuleSoft Government Cloud

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MuleSoft Government Cloud deployment permits deployment of Mule runtime engine instances into an
on-premises environment (standalone Mule instances). Standalone Mule instances, and MuleSoft support
for standalone Mule instances, are outside the scope of FedRAMP. The customer is responsible for
ensuring that all data shared with Salesforce complies with any and all data and information
protection policies, requirements, and standards. Review the MuleSoft System Security Plan for
FedRAMP scope.

Rigorous internal security and compliance reviews were performed on services that support standalone
Mule deployments in MuleSoft Government Cloud. The Significant Change Request Form and updated
System Security Plan were approved by our FedRAMP sponsoring agency.

FIPS 140-2 requires Mule runtime engine 4.1.x or later and runtime agent 2.4.9 or later. FIPS 140-3
requires Mule runtime engine 4.9.17 or later. See
[FIPS 140-3 Compliance Support](https://docs.mulesoft.com/gov-cloud/gov-cloud-fips-140-3-support).

Standalone Mule support enables federal, state, and local government customers to deploy Mules
inside their private cloud or on-premises environment and manage them using the MuleSoft Government
Cloud control plane. Key features include:

- Mule Management

  - Unified view of applications, servers, and APIs

  - Application deployment and management across all environments

  - Integration with continuous deployment pipelines

  - [Anypoint Runtime Manager](https://docs.mulesoft.com/runtime-manager/) capabilities

- Anypoint Runtime Manager monitoring

  - Dashboards for apps, servers, and server groups

  - Visibility into usage and performance metrics

  - Email alerts and notifications

  - Performance metrics for flows

  - [Ability to Monitor Applications and Servers](https://docs.mulesoft.com/runtime-manager/monitoring)

## Mule Version Support

Government Cloud supports these standalone Mule versions:

- 4.6.x

- 4.9.x

- 4.13.x

FIPS 140-3 standalone runtimes use 4.9.17 or later. Earlier versions in this list don’t meet the
FIPS 140-3 runtime requirement.

To get started, refer to the [Anypoint Runtime Manager](https://docs.mulesoft.com/runtime-manager/) documentation.
