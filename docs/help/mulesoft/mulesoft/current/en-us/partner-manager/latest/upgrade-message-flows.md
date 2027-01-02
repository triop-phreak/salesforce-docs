---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b20cbac3ec05ce9200342b6c1595cd94c27c2f99798cb0d64a0d14cf85f61a3c
title: Upgrading Message Flow Runtime Templates
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/upgrade-message-flows.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/upgrade-message-flows
source_site: docs.mulesoft.com
content_type: documentation
content_hash: edd7d0eba3cf8336a37f0698b59067d50690b5efdb5331f0a5b6c10968ed688c
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Upgrading Message Flow Runtime Templates

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Partner Manager uses prebuilt templates to convert your B2B message flow configurations
into generic runtime applications. As these templates are updated, you can upgrade your message
flows to use them to take advantage of new capabilities that enable better integration with your
partner’s ecosystem.

Runtime templates related to Partner Manager are upgraded when:

- A new feature or functionality is added

- A component on which your environment is dependent, such as a connector version, is upgraded

- A security vulnerability is fixed

- Functional and performance defects are resolved in the template

- Flow optimizations are implemented

When new runtime templates are available, a tooltip shows on the **Manage deployments** button to
indicate there’s a new version available.

To take advantage of new features, click **Manage deployments**, select **Upgrade deployments**,
confirm that you understand the effects of these actions, and then click **Confirm**.

Upgrading deployments updates all the Mule applications in your runtime with the latest template
versions that contain new features or bug fixes.

The process of updating all your message flows can take several minutes, depending on the number of
message flow configurations and runtime applications in your environment. Your existing message
flows continue uninterrupted during the upgrade process.

Before upgrading your production environment, upgrade your nonproduction environments to test the
changes on some of your message flows.

## See Also

- [Deploying and Testing Message Flows](https://docs.mulesoft.com/partner-manager/latest/deploy-message-flows)
