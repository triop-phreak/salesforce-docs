---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7143de432fd7f246206b2a7978eb8360d3ae5f4ba4679cbe985d620d5357a05a
title: Creating and Deploying Mule Apps
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/control-planes/creating-and-deploying-mule-apps.md
canonical_url: https://docs.mulesoft.com/control-planes/creating-and-deploying-mule-apps
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 307708f15cfdfa23f6745914f8825822027357af32073ad4793315285c6e0012
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Control Planes
latest: true
---
---
product: Anypoint Platform Control Planes
---

# Creating and Deploying Mule Apps

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Create the Mule app in Anypoint Code Builder (with MuleSoft Vibes) or Anypoint Studio, then deploy
it through the Anypoint Platform control plane that holds your organization. Runtime Manager in that
control plane is the hub for CloudHub, CloudHub 2.0, Runtime Fabric, and Hybrid Standalone. Studio,
Anypoint Code Builder, the Mule Maven Plugin, Anypoint CLI, and REST APIs can also deploy to a
subset of those runtimes.

Which runtime you can use depends on the control plane. See
[Choose a Runtime Plane](#choosing-a-runtime-plane).

If the app uses API gateway with a non-US Cloud control plane, set control plane properties when you
deploy. See
[Configuring Mule to Access Anypoint Platform Control Planes](https://docs.mulesoft.com/control-planes/configuring-mule-control-planes).

## Sign In to the Control Plane

[Sign in to the control plane](https://docs.mulesoft.com/control-planes/#signing-in) that holds the organization. Runtime Manager, Anypoint
Studio, the Anypoint Code Builder desktop IDE, and Anypoint CLI all use that same session.

## Create the Mule App

Create the Mule app in Anypoint Code Builder with MuleSoft Vibes using natural language or use
Anypoint Studio (Studio). These IDEs run on your computer and connect to Anypoint Platform.

Optionally, design the API specification first in Anypoint Platform, publish it to Exchange, then
implement it as a Mule app in Anypoint Code Builder or Studio.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Creation process</th><th>Product</th><th>Description</th></tr></thead><tbody><tr><td><p>Design the API specification in Anypoint Platform (optional)</p></td><td><p><a href="https://docs.mulesoft.com/design-center/">API Designer</a></p></td><td><p>API Designer is the specification tool in Anypoint Design Center. You open it after you sign in to Anypoint Platform, author the RAML or OAS contract, and publish it to Exchange so Anypoint Code Builder or Studio can scaffold a Mule app from that spec.</p></td></tr><tr><td><p>Create the Mule app on your computer</p></td><td><p><a href="https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations">Anypoint Code Builder</a></p></td><td><p>Anypoint Code Builder is the VS Code IDE for API specifications, implementations, and integrations in a Mule app. Install the desktop IDE, then connect it to the same control plane as your organization. See <a href="https://docs.mulesoft.com/anypoint-code-builder/start-acb#login-ide">Sign in to Anypoint Platform from the IDE</a>.</p></td></tr><tr><td><p>Create the Mule app from natural language</p></td><td><p><a href="https://docs.mulesoft.com/anypoint-code-builder/mulesoft-vibes">MuleSoft Vibes</a></p></td><td><p>MuleSoft Vibes is the assistant in Anypoint Code Builder. You describe the outcome in the IDE. It uses your Anypoint Code Builder session to create and configure applications. MuleSoft Vibes is available on US, EU, Canada, Japan, India, Australia, United Kingdom, and MuleSoft Government Cloud Plus cloud hosts.</p></td></tr><tr><td><p>Create the Mule app on your computer</p></td><td><p><a href="https://docs.mulesoft.com/studio/">Anypoint Studio</a></p></td><td><p>Anypoint Studio is MuleSoft’s Eclipse-based desktop IDE for designing and testing Mule apps. Add your Anypoint Platform account in Studio so you can import assets from Exchange. See <a href="https://docs.mulesoft.com/studio/set-credentials-in-studio-to">Adding Anypoint Platform User Accounts</a>.</p></td></tr></tbody></table>

## Deploy Through the Control Plane

Deploy the Mule app through the Anypoint Platform control plane that holds the organization. Choose
a runtime plane that control plane supports, then deploy from Runtime Manager or from another tool
that can target that runtime.

### Choose a Runtime Plane

Choose a runtime plane that your commercial cloud supports. CloudHub is available only on US Cloud
and EU Cloud. CloudHub 2.0, Runtime Fabric, and Hybrid Standalone are available on all commercial
clouds. Follow the deploy topic for that runtime, or [deploy from a tool](#deploy-from-a-tool).

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Runtime plane</th><th>Control Planes</th><th>Where to deploy</th></tr></thead><tbody><tr><td><p>CloudHub 2.0</p></td><td><div><div><ul><li><p>US Cloud</p></li><li><p>EU Cloud</p></li><li><p>Canada Cloud</p></li><li><p>Japan Cloud</p></li><li><p>India Cloud</p></li><li><p>Australia Cloud</p></li><li><p>United Kingdom Cloud</p></li></ul></div></div></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-deploy">Deploying Mule Apps to CloudHub 2.0</a>. For DNS and URL format, see <a href="https://docs.mulesoft.com/cloudhub-2/ch2-architecture#regions-and-dns-records">Runtime Plane Regions and DNS Records</a>.</p></td></tr><tr><td><p>CloudHub</p></td><td><div><div><ul><li><p>US Cloud</p></li><li><p>EU Cloud</p></li></ul></div></div></td><td><p><a href="https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub">Deploying Mule Apps to CloudHub</a>.</p></td></tr><tr><td><p>Runtime Fabric</p></td><td><div><div><ul><li><p>US Cloud</p></li><li><p>EU Cloud</p></li><li><p>Canada Cloud</p></li><li><p>Japan Cloud</p></li><li><p>India Cloud</p></li><li><p>Australia Cloud</p></li><li><p>United Kingdom Cloud</p></li></ul></div></div></td><td><p><a href="https://docs.mulesoft.com/runtime-fabric/latest/deploy-index">Deploying Mule Apps to Runtime Fabric</a>. For Canada Cloud, Japan Cloud, India Cloud, and Australia Cloud, contact your account manager to unlock Runtime Fabric.</p></td></tr><tr><td><p>Hybrid Standalone</p></td><td><div><div><ul><li><p>US Cloud</p></li><li><p>EU Cloud</p></li><li><p>Canada Cloud</p></li><li><p>Japan Cloud</p></li><li><p>India Cloud</p></li><li><p>Australia Cloud</p></li><li><p>United Kingdom Cloud</p></li></ul></div></div></td><td><p><a href="https://docs.mulesoft.com/hybrid-standalone/deploying-apps-hybrid-standalone">Deploying Mule Apps to Hybrid Standalone Instances</a>. Register the Runtime Manager agent with the control plane that holds the organization. A Mule instance that is not registered to Runtime Manager is an on-premises runtime, not a control-plane deploy. See <a href="https://docs.mulesoft.com/on-premises/latest/">Run Mule Runtime Engine On-Premises</a>.</p></td></tr></tbody></table>

### Deploy from a Tool

Use [Anypoint Runtime Manager](https://docs.mulesoft.com/runtime-manager/) to deploy to any runtime plane the control plane
supports. Studio, Anypoint Code Builder, the Mule Maven Plugin, Anypoint CLI, and REST APIs can
deploy without opening Runtime Manager first, with these limits:

<table><colgroup><col> <col></colgroup><thead><tr><th>Tool</th><th>Deploys to</th></tr></thead><tbody><tr><td><p>Runtime Manager</p></td><td><div><div><ul><li><p><a href="https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub">Deploying Mule Apps to CloudHub</a></p></li><li><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-deploy">Deploying Mule Apps to CloudHub 2.0</a></p></li><li><p><a href="https://docs.mulesoft.com/runtime-fabric/latest/deploy-index">Deploying Mule Apps to Runtime Fabric</a></p></li><li><p><a href="https://docs.mulesoft.com/hybrid-standalone/deploying-apps-hybrid-standalone">Deploying Mule Apps to Hybrid Standalone Instances</a></p></li></ul></div></div></td></tr><tr><td><p>Anypoint Studio</p></td><td><div><div><p><a href="https://docs.mulesoft.com/studio/deploy-mule-application-task">Deploying a Mule Application to CloudHub</a>. To deploy a Studio project to CloudHub 2.0, Runtime Fabric, or Hybrid Standalone, use Runtime Manager.</p></div></div></td></tr><tr><td><p>Anypoint Code Builder</p></td><td><div><div><ul><li><p><a href="https://docs.mulesoft.com/anypoint-code-builder/int-deploy-mule-apps">Deploying Mule Apps to CloudHub and CloudHub 2.0</a></p></li></ul></div></div></td></tr><tr><td><p>Mule Maven Plugin</p></td><td><div><div><ul><li><p><a href="https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub">Deploying Mule Apps to CloudHub with the Mule Maven Plugin</a></p></li><li><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-deploy-maven">Deploying Mule Apps to CloudHub 2.0 with the Mule Maven Plugin</a></p></li><li><p><a href="https://docs.mulesoft.com/runtime-fabric/latest/deploy-maven-4.x">Deploying Mule Apps to Runtime Fabric with the Mule Maven Plugin</a></p></li></ul></div></div></td></tr><tr><td><p>Anypoint CLI</p></td><td><div><div><ul><li><p><a href="https://docs.mulesoft.com/anypoint-cli/latest/cloudhub-apps#deploy-to-cloudhub">CLI for CloudHub Applications</a></p></li><li><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-deploy-cli">Deploying Mule Apps to CloudHub 2.0 with Anypoint CLI</a></p></li><li><p><a href="https://docs.mulesoft.com/runtime-fabric/latest/deploy-to-rtf-cli">Deploying Mule Apps to Runtime Fabric Using Anypoint CLI</a></p></li><li><p><a href="https://docs.mulesoft.com/anypoint-cli/latest/standalone-apps">Locally Deployed Applications Managed by Runtime Manager</a></p></li></ul></div></div></td></tr><tr><td><p>REST APIs</p></td><td><div><div><ul><li><p><a href="https://docs.mulesoft.com/cloudhub/cloudhub-api">CloudHub API</a></p></li><li><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-api">CloudHub 2.0 API</a></p></li><li><p><a href="https://docs.mulesoft.com/runtime-manager/runtime-manager-api">Runtime Manager REST API</a></p></li></ul></div></div></td></tr></tbody></table>

## Manage the Deployed Mule App

After you deploy, you manage, monitor, and secure the Mule app in the same Anypoint Platform control
plane. Open these products from the Anypoint Platform UI. The table groups them by task. Feature
availability varies by control plane. See
[MuleSoft product features by Control Plane](https://docs.mulesoft.com/hyperforce/#features-supported-on-hyperforce).

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Category</th><th>Product</th><th>Description</th></tr></thead><tbody><tr><td><p>Application management</p></td><td><p><a href="https://docs.mulesoft.com/runtime-manager/managing-deployed-applications">Runtime Manager</a></p></td><td><p>After you deploy, use Runtime Manager to start, stop, update, and delete Mule apps. You can also view logs, set properties, manage schedules, and create alerts.</p></td></tr><tr><td rowspan="2"><p>Monitoring</p></td><td><p><a href="https://docs.mulesoft.com/monitoring/">Anypoint Monitoring</a></p></td><td><p>Anypoint Monitoring provides visibility into integrations across your app network. Use it to view metrics, configure dashboards and alerts, and search logs.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/visualizer/">API Visualizer</a></p></td><td><p>API Visualizer gives you a real-time, graphical view of your application network, including APIs, Mule applications, and the third-party systems they invoke.</p></td></tr><tr><td rowspan="3"><p>APIs</p></td><td><p><a href="https://docs.mulesoft.com/api-manager/latest/latest-overview-concept">API Manager</a></p></td><td><p>Anypoint API Manager enables you to manage, govern, and secure APIs. Apply policies, manage contracts and client applications, and track API instances that your Mule apps expose.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/api-governance/">API Governance</a></p></td><td><p>Anypoint API Governance lets you apply governance rules to services, including APIs, as part of the service lifecycle.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/api-functional-monitoring/">API Functional Monitoring</a></p></td><td><p>Monitor APIs and endpoints at scheduled intervals. Receive reports about whether tests pass or fail, and view statistics about API and endpoint performance.</p></td></tr><tr><td rowspan="2"><p>Data and messaging</p></td><td><p><a href="https://docs.mulesoft.com/object-store/">Object Store v2</a></p></td><td><p>Object Store v2 lets Mule apps store data and state. You open the Object Store v2 UI from Runtime Manager.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/mq/">Anypoint MQ</a></p></td><td><p>Anypoint MQ is a cloud-based messaging service for exchanging data asynchronously between applications. Create and monitor queues and message exchanges in the Anypoint Platform UI.</p></td></tr><tr><td rowspan="2"><p>Access and security</p></td><td><p><a href="https://docs.mulesoft.com/access-management/">Access Management</a></p></td><td><p>Access Management is the hub for users, authentication, and permissions in your Anypoint Platform organization. Use it to manage environments, business groups, and who can operate the deployed app.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/anypoint-security/index-secrets-manager">Secrets Manager</a></p></td><td><p>Anypoint Security secrets manager stores and controls access to keys, certificates, passwords, and other secrets that supported Anypoint Platform services consume.</p></td></tr><tr><td rowspan="2"><p>Catalog and usage</p></td><td><p><a href="https://docs.mulesoft.com/exchange/">Exchange</a></p></td><td><p>Anypoint Exchange is a curated catalog of reusable assets. Catalog, share, and discover APIs, connectors, and other assets in the same control plane.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/usage-home/usage-reports">Usage Reports</a></p></td><td><p>Usage reports provide monthly and daily summaries of resource use across Anypoint Platform products, including Mule runtime and CloudHub vCore.</p></td></tr></tbody></table>

## See Also

- [Anypoint Platform Control Planes Overview](https://docs.mulesoft.com/control-planes/)

- [Control Plane Hostnames and Allowlists](https://docs.mulesoft.com/control-planes/control-plane-hostnames-allowlists)

- [Configuring Mule to Access Anypoint Platform Control Planes](https://docs.mulesoft.com/control-planes/configuring-mule-control-planes)

- [Anypoint Platform Hosting Overview](https://docs.mulesoft.com/hosting-home/)

- [Salesforce Hyperforce Overview](https://docs.mulesoft.com/hyperforce/)
