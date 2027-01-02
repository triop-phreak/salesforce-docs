---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 57302c184dd121879631d90e81169eb5678234b07e06779ade303049bb278d75
title: Deploying Partner Manager Runtime Apps
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/deploy-partner-manager.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/deploy-partner-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d8f4c1a9db0e93aeef7cbeae8ddb5e44f84ad69977989dfd032aa83de5e62ace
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

# Deploying Partner Manager Runtime Apps

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can deploy Anypoint Partner Manager runtime apps to either CloudHub or Anypoint Runtime Fabric.

To configure Partner Manager deployment settings, use the **Partner Manager Settings** page in
access management. You can configure separate deployment settings for each business group
environment. You must have the `Partner Manager Administrator` permission to configure or modify
deployment settings.

## Runtime Application Deployment Models

When you deploy message flows and endpoints, Partner Manager provisions runtime applications based
on the protocol and partition configuration:

- Default shared applications

  By default, Partner Manager deploys shared runtime applications that poll and dispatch messages
  across configured endpoints.

- Dedicated endpoint applications

  Inbound AS2 and HTTP(S) receive endpoints always deploy as a dedicated Mule application for each
  endpoint configuration and don’t support endpoint partitions.

- Partitioned runtime applications

  Create custom [endpoint partitions](https://docs.mulesoft.com/partner-manager/latest/endpoints#endpoint-partitions) to isolate high-priority
  traffic or high-volume partners, or to allocate specific vCore capacity and worker counts to
  specific protocols:

  - Inbound: SFTP and FTP

  - Outbound: AS2, SFTP, FTP, and HTTP(S)

> [!NOTE] Each custom partition deploys as an independent Mule application. Before you deploy,
> verify that your target environment has enough unallocated vCore capacity for both the core
> services and your custom partitions.

## Deploy Partner Manager Runtime Apps to a New Environment

You must configure Partner Manager settings for a new environment if there is no Partner Manager
configuration for any environment in a particular business group:

1.  Log in to Anypoint Platform using an account that has the `Organization Administrator`
    permission.

2.  On the main Anypoint Platform page, click **Access Management**.

3.  In the Access Management sidebar, click **Business Groups**.

4.  Click **Partner Manager** and then click **Configure new environment**.

5.  Select the environment and deployment target types.

6.  In the **Configure a Partner Manager environment** window, configure either
    [CloudHub 1.0 deployment settings](https://docs.mulesoft.com/partner-manager/latest/cloudhub-deployment-settings),
    [CloudHub 2.0 deployment settings](https://docs.mulesoft.com/partner-manager/latest/cloudhub2-deployment-settings), or
    [Runtime Fabric deployment settings](https://docs.mulesoft.com/partner-manager/latest/rtf-deployment-settings):

    - Base services sizing: Allocate enough vCores and replicas or workers for the core Partner
      Manager applications: Document Processing Service and API Replication Service.

    - Partition capacity planning: If you plan to configure custom endpoint partitions, calculate
      the total vCore requirements for each custom partition application in advance, and verify that
      your environment has enough unallocated vCores before you deploy.

## Deploy Partner Manager Runtime Apps to an Existing Environment

Follow these steps to deploy Partner Manager to an existing business group environment:

1.  Log in to Anypoint Platform using an account that has the `Organization Administrator`
    permission.

2.  On the main Anypoint Platform page, click **Access Management**.

3.  In the Access Management sidebar, click **Business Groups**.

4.  Click **Partner Manager**.

5.  In the **Configure a Partner Manager environment** window, configure
    [CloudHub 1.0 deployment settings](https://docs.mulesoft.com/partner-manager/latest/cloudhub-deployment-settings),
    [CloudHub 2.0 deployment settings](https://docs.mulesoft.com/partner-manager/latest/cloudhub2-deployment-settings), or
    [Runtime Fabric deployment settings](https://docs.mulesoft.com/partner-manager/latest/rtf-deployment-settings).

Verify that your deployment target has enough remaining vCore capacity for your base services and
any planned custom endpoint partitions. Each custom partition deploys as an independent runtime
application that consumes its own allocated worker capacity.

## Modify Partner Manager Deployment Settings

You can modify all Partner Manager deployment settings for an environment if you haven’t deployed
any message flows to that environment.

If you’ve deployed message flows to an environment, you can change the following settings:

- For CloudHub deployments, you can change all settings except for the deployment target (CloudHub
  to Runtime Fabric) and deployment region.

- For Runtime Fabric deployments, you can change all settings except for the deployment target
  (Runtime Fabric to CloudHub), application name prefix, and Anypoint MQ region.

To modify other deployment settings:

1.  Undeploy all message flows in the environment.

2.  Modify the deployment settings.

3.  Redeploy the message flows.

## See Also

- [Deploying and Testing Message Flows](https://docs.mulesoft.com/partner-manager/latest/deploy-message-flows)

- [Undeploying Message Flows](https://docs.mulesoft.com/partner-manager/latest/undeploy-message-flows)
