---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 00902b308b209d1d26e31183c42fa63bc267b4a6e6a2d489ad704e410b7021c6
title: Anypoint Code Builder Overview
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/index.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1ed881969468409ec9694ba49b43d2614f0640aecdf6eab1739c28dd154fb5a2
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Anypoint Code Builder Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use Anypoint Code Builder for your API designs, implementations, and integration development. Work
locally with Anypoint Code Builder on Microsoft Visual Studio Code (VS Code). Anypoint Code Builder
supports the development lifecycle:

- API specification design, a mocking service for testing, source control, and publication to
  Anypoint Exchange

- API implementation features for importing supported API specifications (such as OAS, RAML,
  AsyncAPI, or GraphQL) and autogenerating interfaces (scaffolding) for flows and error handlers
  within a Mule application

- Integration development to connect systems, transform data to required formats, and provide
  business logic to manage messages and events programmatically within a Mule application

- Agent network creation to build and orchestrate AI agents

Watch the Anypoint Code Builder overview video to see how to design an API, implement an API,
develop an integration, and create an agent network.

![](https://play.vidyard.com/AfgZNC92Xx4zkJsgmfhgBt.jpg)

You can share project snapshots with members of your team by using import and export features or by
using a [source control management (SCM) system](#scm) of your choice.

For an introduction to Anypoint Code Builder, see our Trailhead badge,
[Anypoint Code Builder: Quick Look](https://trailhead.salesforce.com/content/learn/modules/mulesoft-anypoint-code-builder-quick-look)
(login required). Sign up if you don’t have a Trailhead account.

## Anypoint Extension Pack

Get the Anypoint Code Builder experience through the Anypoint Extension Pack for Visual Studio Code.
The extensions require installation to VS Code. See
[Getting Started with Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb).

## Cloud Hosts

Anypoint Code Builder is available through Anypoint Platform from US, EU, Canada, Brazil, Japan,
India, Australia, United Kingdom, and MuleSoft Government Cloud Plus cloud hosts. To help your
organization meet emerging regulatory requirements that differ by region, Anypoint Platform does not
share organization information, permissions, account data, or projects between hosts.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Control Plane</th><th>Platform URL</th><th>Description</th></tr></thead><tbody><tr><td><p>US Cloud</p></td><td><p><a href="https://anypoint.mulesoft.com/login/" target="_blank" rel="noopener">anypoint.mulesoft.com</a></p></td><td><p>Non-EU region host. MuleSoft hosts this control plane within data centers in the United States.</p></td></tr><tr><td><p>EU Cloud</p></td><td><p><a href="https://eu1.anypoint.mulesoft.com/login" target="_blank" rel="noopener">eu1.anypoint.mulesoft.com</a></p></td><td><p>EU-compliant host. MuleSoft hosts this control plane within EU (Frankfurt) data centers.</p></td></tr><tr><td><p>Canada Cloud</p></td><td><p><a href="https://ca1.platform.mulesoft.com/login/" target="_blank" rel="noopener">ca1.platform.mulesoft.com</a></p></td><td><p>MuleSoft hosts this control plane within Canada (North America) data centers.</p></td></tr><tr><td><p>Brazil Cloud</p></td><td><p><a href="https://br1.platform.mulesoft.com/login/" target="_blank" rel="noopener">br1.platform.mulesoft.com</a></p></td><td><p>MuleSoft hosts this control plane within Brazil (South America) data centers.</p></td></tr><tr><td><p>Japan Cloud</p></td><td><p><a href="https://jp1.platform.mulesoft.com/login/" target="_blank" rel="noopener">jp1.platform.mulesoft.com</a></p></td><td><p>MuleSoft hosts this control plane within Japan (APAC) data centers.</p></td></tr><tr><td><p>India Cloud</p></td><td><p><a href="https://in1.platform.mulesoft.com/login/" target="_blank" rel="noopener">in1.platform.mulesoft.com</a></p></td><td><p>MuleSoft hosts this control plane within India (APAC) data centers.</p></td></tr><tr><td><p>Australia Cloud</p></td><td><p><a href="https://au1.platform.mulesoft.com/login/" target="_blank" rel="noopener">au1.platform.mulesoft.com</a></p></td><td><p>MuleSoft hosts this control plane within Australia (APAC) data centers.</p></td></tr><tr><td><p>United Kingdom Cloud</p></td><td><p><a href="https://gb1.platform.mulesoft.com/login/" target="_blank" rel="noopener">gb1.platform.mulesoft.com</a></p></td><td><p>MuleSoft hosts this control plane within United Kingdom (Europe) data centers.</p></td></tr><tr><td><p>MuleSoft Government Cloud Plus</p></td><td><p><a href="https://gprod1.platform.mulesoft.com/login/" target="_blank" rel="noopener">gprod1.platform.mulesoft.com</a></p></td><td><p>MuleSoft hosts this control plane within AWS GovCloud (US-East).</p></td></tr></tbody></table>

Anypoint Platform hosts deployment targets for managed Mule runtime versions and related data,
including data and metadata about your Mule implementations.

You can also connect Anypoint Code Builder to an Anypoint Platform Private Cloud Edition control
plane that your organization hosts. Anypoint Platform Private Cloud Edition 4.3.0 and later includes
Anypoint Code Builder. Set **Mule: Control Plane** to **Private Cloud Edition**, and set **Mule:
Control Plane _Anypoint Platform Private Cloud Edition\_URL_** to your Anypoint Platform Private
Cloud Edition control plane URL, such as `[https://pce.example.com](https://pce.example.com)`.
Anypoint Code Builder imports custom SSL certificates for that host automatically. To sign in, run
**MuleSoft: Login to Anypoint Platform** from the Command Palette. The command opens the Anypoint
Platform Private Cloud Edition sign-in page, which uses the identity provider hosted by your
Anypoint Platform Private Cloud Edition instance. For Anypoint CLI, optional MuleSoft Vibes skills,
and deployment to Runtime Manager, see
[Using Anypoint Code Builder on Private Cloud Edition](https://docs.mulesoft.com/anypoint-code-builder/start-acb-pce).

Starting with Anypoint Code Builder 1.28.0, bundled Mule runtime versions are available when you
connect to Private Cloud Edition. To use a Mule runtime version that Anypoint Code Builder does not
include, such as a version for Private Cloud Edition or GIA2H, see
[Add a Mule Runtime Version Locally](https://docs.mulesoft.com/anypoint-code-builder/start-acb#add-local-mule-runtime).

To change the host from the default (US), or to connect to an Anypoint Platform Private Cloud
Edition control plane, see
[Set Anypoint Code Builder to a Different Control Plane](https://docs.mulesoft.com/anypoint-code-builder/start-acb#change-clouds).

Use of Anypoint Code Builder requires an Anypoint Platform user account. Use of some features
requires permissions set by an organization administrator (see
[Configuring Permissions](https://docs.mulesoft.com/anypoint-code-builder/start-configure-permissions)).

If you do not have an Anypoint Platform account through your organization, you can sign up in the US
or EU cloud host for Anypoint Platform.

See [Anypoint Platform Hosting Overview](https://docs.mulesoft.com/hosting-home/) for more information.

## Get Familiar with the Basics

Some knowledge about designing an API using API specification languages (such as OAS, RAML,
AsyncAPI, or gRPC) can be helpful. API implementations and integration development require
familiarity with Mule application development, connectors, and the DataWeave transformation
language. Anypoint Code Builder [Tutorials](https://docs.mulesoft.com/anypoint-code-builder/tutorials) help you get started with these tasks.

It’s also useful to be familiar with these products and features:

- Anypoint Connectors provide operations for retrieving, modifying, and sending data to and from
  systems. Anypoint Code Builder provides [built-in connectors](https://docs.mulesoft.com/anypoint-code-builder/acb-reference#builtin-connectors)
  and access to many other connectors from Anypoint Exchange.

- Core processors (also called Core components or Mule components) are programmatic building blocks
  that provide the business logic for integration and implementation applications. Examples include
  For Each (`<foreach/>`), Transform Message (`<ee:transform/>`), and Flow (`<flow/>`). See
  [Anypoint Code Builder Components and Commands Reference](https://docs.mulesoft.com/anypoint-code-builder/acb-reference).

- DataWeave is the programming language for all expressions and data transformations in your
  integrations and implementations. The language offers function libraries and mechanisms for
  creating customizations, including your own functions, libraries, and data types. To learn the
  basics of DataWeave and experiment with DataWeave scripts, see
  [DataWeave Tutorial and Playground](https://dataweave.mulesoft.com/).

- Scaffolding is an automatic process that uses APIkit to take an API specification as input and
  autogenerate an XML-based router and endpoints that you implement within a Mule application.

- A flow is a block of components, including any connector operations, that Mule runtime engine
  (Mule) executes sequentially on an event and the message it contains. A flow can also contain an
  operation that triggers the creation of the event and initiates the execution of the flow.

  A subflow is similar to a flow but does not support the configuration of triggers (sometimes
  called message sources), which are exclusive to flows.

  A flow reference enables you to trigger execution of a flow or subflow from another flow.

- A Mule application contains one or more XML-based configuration files for your connectors,
  components, secure configuration properties, scaffolded API specifications, and other parts of
  your integrations and implementations. The application runs on Mule and is part of a project that
  contains the resources needed to configure, build, run, test, and deploy the application.

- Business groups organize APIs, Mule applications, and other resources within an Anypoint Platform
  organization. Organization administrators create and control access to business groups. For
  details about business groups, organizations, and related management features, see
  [Anypoint Platform Business Groups](https://docs.mulesoft.com/access-management/business-groups).

## Anypoint Platform Product Integrations

Anypoint Code Builder integrates with key Anypoint Platform products and features:

- Anypoint Exchange for publishing the API specifications that you create and importing API
  specifications and development resources (such as connectors, integration project templates and
  examples) into your projects

- CloudHub and CloudHub 2.0 for deploying the implementations and integrations that you build

- Runtime Manager on Anypoint Platform Private Cloud Edition for deploying a packaged JAR to a
  hybrid server. See [start-acb-pce.adoc#deploy-to-pce](https://docs.mulesoft.com/anypoint-code-builder/start-acb-pce#deploy-to-pce)

- MuleSoft VCS for importing API specification projects into Anypoint Code Builder and optionally,
  synchronizing imported projects by using the Anypoint source control management (SCM) system

The use of features provided by Anypoint Platform products requires a connection. You establish this
connection by logging in to your Anypoint Platform account from Anypoint Code Builder. For more
information, see [Sign in to Anypoint Platform from Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb#login-ide).

## Source and Version Control

Use any supported source control management (SCM) system. VS Code supports Git out-of-the-box in
addition to several extensions for popular version control and SCM systems.

For guidance with Git setup in Anypoint Code Builder, see [Controlling Source Files](https://docs.mulesoft.com/anypoint-code-builder/start-scm).

See VS Code documentation on
[Git support](https://code.visualstudio.com/docs/sourcecontrol/overview) and
[extensions for other SCM providers](https://code.visualstudio.com/docs/sourcecontrol/overview#_scm-providers).
For extension authors only, VS Code also provides a
[VS Code source control API](https://code.visualstudio.com/api/extension-guides/scm-provider).

## Anypoint Code Builder Startup

Anypoint Code Builder optimizes Maven bookkeeping and bundle-loading operations during
initialization. This behavior reduces startup overhead so workspaces can become available with less
wait time.

It also reads extension bundle directories directly from the extension path when loading workspace
assets. This initialization path reduces delays before projects are ready for development tasks.

## Feedback

To provide feedback about Anypoint Code Builder, complete the
[feedback survey](https://www.surveymonkey.com/r/acb_feedback).

For questions or general discussion about Anypoint Code Builder, see
[Trailblazer Discussion Topic](https://trailhead.salesforce.com/trailblazer-community/topics/mulesoftanypointcodebuilder?sort=LAST_MODIFIED_DATE_DESC).

## See Also

- [Access Management Overview](https://docs.mulesoft.com/access-management/)

- [Anypoint Exchange Overview](https://docs.mulesoft.com/exchange/)

- [Connectors](https://docs.mulesoft.com/connectors/)

- [DataWeave Overview](https://docs.mulesoft.com/dataweave/latest/)

- [Mule Runtime Engine Overview](https://docs.mulesoft.com/mule-runtime/latest/)

- [Using Anypoint Code Builder on Private Cloud Edition](https://docs.mulesoft.com/anypoint-code-builder/start-acb-pce)
