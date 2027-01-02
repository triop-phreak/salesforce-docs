---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d06f8eeb12b6bfd2f02f41e8ddcbcc1849aabe915e81038a7c27d15dcf901626
title: ServiceNow Connector 7.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/servicenow-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/servicenow-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2c97d3ddb8636d9819e9dae897d36f58f258d8d46c41b333448e1460410b0fd4
description: MuleSoft Documentation Site
products:
  - ServiceNow Connector
release: "7.0"
latest: true
---
---
product: ServiceNow Connector
version: 7.0
is-latest-version: true
---

# ServiceNow Connector 7.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for ServiceNow (ServiceNow Connector) provides connections between Mule runtime
engine (Mule) and ServiceNow apps. Use the ServiceNow operations with the custom ServiceNow tables,
along with any operations available through the installed plugins.

For compatibility information and fixed issues, see the ServiceNow Connector Release Notes.

## Before You Begin

To use this connector, you must be familiar with:

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements in a Mule flow and global elements

- How to create a Mule app using Anypoint Studio

Before creating an app, you must have access to the ServiceNow target resource and Anypoint
Platform.

## Common Use Cases for the Connector

Common use cases for ServiceNow Connector include:

- **IT Service Management (ITSM)**

  Sync ServiceNow data and extend IT service management (ITSM) capabilities to SaaS and on-premises
  applications, such as Salesforce, SAP, Workday, and Microsoft Dynamics 365, to help with data
  migration and replication, application integration, and consolidation. For example, you can
  bidirectionally sync workers data between Workday and ServiceNow or aggregate employees from
  Workday and users from ServiceNow into a CSV file.

- **Integrated Business Processes**

  Fully integrate business processes across HR, legal, procurement, operations, marketing, and
  facilities departments.

- **Record Creation and Retrieval**

  Transform enterprise IT by automating and managing IT service relationships to create a single
  system of records that you can retrieve.

For examples of these use cases, refer to
[ServiceNow Connector Examples](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-connector-examples).

## Audience

- New users, read:

  - [Using Anypoint Studio to Configure the Connector](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-connector-studio) to create your
    Mule app

- Advanced users, read:

  - [XML and Maven Support](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-connector-xml-maven)

  - [Examples](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-connector-examples), which provides one or more use cases for the
    connector

## Connection Types

The following authentication types are supported:

- Basic

- OAuth 2.0 Authorization Code

### Limitations

- Metadata does not work with OAuth 2.0 Authorization Code authentication.

## Use Exchange Templates and Examples

[Anypoint Exchange](https://www.mulesoft.com/exchange/) provides templates you can use as a starting
point for your app, as well as examples that illustrate a complete solution.

- [Workday and ServiceNow Worker Bidirectional Sync](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-worker-bidirectional-sync)

- [Workday Worker to ServiceNow Service Request Migration](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-workerservicerequest-migration/)

- [Workday and ServiceNow Employee Aggregation](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-employee-aggregation/)

- [Workday to ServiceNow Service Worker Migration](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-worker-migration/)

- [Workday Worker to ServiceNow Service Request Broadcast](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-worker2servicerequest-broadcast/)

## Next Step

After you complete the prerequisites and experiment with templates and examples, you are ready to
create an app with [Anypoint Studio](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-connector-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Anypoint Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [ServiceNow Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/servicenow-connector-release-notes-mule-4)

- [ServiceNow Connector on Exchange](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-servicenow-connector/)

- [Salesforce Help](https://help.salesforce.com)
