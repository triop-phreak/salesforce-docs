---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e73a6b95b26b2e85512905981bc193e5ed8703c990b119ba67e30e415d821431
title: Oracle EBS 12.1 Connector Reference 6.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/oracle-ebs-connector/latest/oracle-ebs-connector-reference.md
canonical_url: https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 15e15a01f4be50e9e2057d80c0c668354d0e5a4b043f637343e595311e85cdd6
description: MuleSoft Documentation Site
products:
  - Oracle EBS 12.1 Connector
release: "6.0"
latest: true
---
---
product: Oracle EBS 12.1 Connector
version: 6.0
is-latest-version: true
---

# Oracle EBS 12.1 Connector Reference 6.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Oracle EBS 12.1 (Oracle EBS 12.1 Connector) Version 6.0

## Configurations

---

### JMS

Default configuration for Oracle EBS operations.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><ul><li><p><a href="#jms-config_jms-parameter-config">JMS Parameter Config</a></p></li><li><p><a href="#jms-config_jms-url-config">JMS URL Config</a></p></li></ul></div></div></td><td><div><div><p>The connection types to provide to this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Read Receive Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div><div><p>30000</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the platform expires the instance at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Connection Types

##### JMS Parameter Configuration

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>1521</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Database SID</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

##### JMS URL Configuration

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>URL</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Sources

- [Business Events Listener](#BusinessEventsListener)

- [XML Gateway Outbound Listener](#XmlGatewayOutboundListener)

---

### PL-SQL Configuration

Default configuration for Oracle EBS operations.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p><a href="#plsql-config_plsql">Plsql</a></p></div></div></td><td><div><div><p>The connection types to provide to this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the platform expires the instance at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Connection Types

##### PLSQL Connection Type

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time that the client waits for a response before it times out. <code>0</code> specifies that the client waits indefinitely.</p></div></div></td><td><div><div><p>30</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Read Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time that the client waits to establish a connection. <code>0</code> specifies that the client waits indefinitely.</p></div></div></td><td><div><div><p>30</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Idle Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time that a connection can remain idle before it’s closed. <code>0</code> specifies no idle timeout.</p></div></div></td><td><div><div><p>30</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Idle Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Idle Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom PL/SQL name list</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Names of custom PL/SQL packages.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Context</strong></p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><div><div><p>TLS configuration for secure connectivity.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>8000</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>SSL</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Fix url end point</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Appends the lowercase PL/SQL package name and a trailing <code>/</code> to the SOAP endpoint address.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Responsibility name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Responsibility application name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Security group name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>STANDARD</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>NLS language</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>AMERICAN</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Org. ID</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>204</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Hostname of the HTTP proxy. If you set this field, also set <strong>Port</strong>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Port number of the HTTP proxy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username to send to the HTTP proxy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password to send to the HTTP proxy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Non proxied hosts</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Comma-separated list of hosts that don’t use the proxy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Supported Operations

- [Invoke PL SQL](#invokePlSql)

---

### Web Services Configuration

Default configuration for Oracle EBS operations.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p><a href="#web-services-config_web-services">Web Services</a></p></div></div></td><td><div><div><p>The connection types to provide to this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the platform expires the instance at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Connection Types

##### Web Services Connection Type

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time that the client waits for a response. <code>0</code> specifies that the client waits indefinitely.</p></div></div></td><td><div><div><p>30</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Read Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time that the client waits to establish a connection. <code>0</code> specifies that the client waits indefinitely.</p></div></div></td><td><div><div><p>30</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Idle Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time that a connection can remain idle before it’s closed. <code>0</code> specifies no idle timeout.</p></div></div></td><td><div><div><p>30</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Idle Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Idle Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Context</strong></p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><div><div><p>TLS configuration for secure connectivity.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>8000</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>SSL</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Fix url end point</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Overrides the URL to use the URL of the WSDL file.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Responsibility name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Responsibility application name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Security group name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>STANDARD</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>NLS language</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>AMERICAN</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Org. ID</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>204</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Operations

- [Create Email](#createEmail)

- [Create Location](#createLocation)

- [Create Organization](#createOrganization)

- [Create Organization Contact](#createOrganizationContact)

- [Create Organization Customer](#createOrganizationCustomer)

- [Create Party Site](#createPartySite)

- [Create Person](#createPerson)

- [Create Person Customer](#createPersonCustomer)

- [Create Phone](#createPhone)

- [Create Relationship](#createRelationship)

- [Create Web](#createWeb)

- [Find Parties](#findParties)

- [Get Created Organization Customers](#getCreatedOrganizationCustomers)

- [Get Email](#getEmail)

- [Get Location](#getLocation)

- [Get Organization](#getOrganization)

- [Get Organization Contact](#getOrganizationContact)

- [Get Organization Customer](#getOrganizationCustomer)

- [Get Organizations Created](#getOrganizationsCreated)

- [Get Organizations Updated](#getOrganizationsUpdated)

- [Get Party Site](#getPartySite)

- [Get Person](#getPerson)

- [Get Person Customer](#getPersonCustomer)

- [Get Person Customers Created](#getPersonCustomersCreated)

- [Get Person Customers Updated](#getPersonCustomersUpdated)

- [Get Persons Created](#getPersonsCreated)

- [Get Persons Updated](#getPersonsUpdated)

- [Get Phone](#getPhone)

- [Get Relationship](#getRelationship)

- [Get Updated Organization Customers](#getUpdatedOrganizationCustomers)

- [Get Web](#getWeb)

- [Invoke PL SQL](#invokePlSql)

- [Save Email](#saveEmail)

- [Save Location](#saveLocation)

- [Save Organization](#saveOrganization)

- [Save Organization Contact](#saveOrganizationContact)

- [Save Organization Customer](#saveOrganizationCustomer)

- [Save Party Site](#savePartySite)

- [Save Person](#savePerson)

- [Save Person Customer](#savePersonCustomer)

- [Save Phone](#savePhone)

- [Save Relationship](#saveRelationship)

- [Save Web](#saveWeb)

- [Update Email](#updateEmail)

- [Update Location](#updateLocation)

- [Update Organization](#updateOrganization)

- [Update Organization Contact](#updateOrganizationContact)

- [Update Organization Customer](#updateOrganizationCustomer)

- [Update Party Site](#updatePartySite)

- [Update Person](#updatePerson)

- [Update Person Customer](#updatePersonCustomer)

- [Update Phone](#updatePhone)

- [Update Relationship](#updateRelationship)

- [Update Web](#updateWeb)

- [XML Gateway](#xmlGateway)

### Create Email

`<oracle-ebs:create-email>`

Creates a EmailDTO business object. You pass object data to the operation, packaged within an object
type defined specifically for the business operation.

In addition to the object’s business object attributes, the object type also includes lower-level
embedded child entities or objects that can be simultaneously created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>The EmailDTO business object (in json format) to be created</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Create Location

`<oracle-ebs:create-location>`

Creates a LocationDTO business object. You pass object data to the operation, packaged within an
object type defined specifically for the business operation. In addition to the object’s business
object attributes, the object type also includes lower-level embedded child entities or objects that
can be simultaneously created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>The Location to create.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Create Organization

`<oracle-ebs:create-organization>`

Creates a OrganizationDTO business object. You pass object data to the operation, packaged within an
object type defined specifically for the business operation. In addition to the object’s business
object attributes, the object type also includes lower-level embedded child entities or objects that
can be simultaneously created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Create Organization Contact

`<oracle-ebs:create-organization-contact>`

Creates a OrgContactDTO business object. You pass object data to the operation, packaged within an
object type defined specifically for the business operation. In addition to the object’s business
object attributes, the object type also includes lower-level embedded child entities or objects that
can be simultaneously created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Create Organization Customer

`<oracle-ebs:create-organization-customer>`

Creates an OrganizationDTO Customer business object. You pass object data to the operation, packaged
within an object type defined specifically for the business operation. In addition to the object’s
business object attributes, the object type also includes lower-level embedded child entities or
objects that can be simultaneously created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Create Party Site

`<oracle-ebs:create-party-site>`

Creates a Party Site business object. You pass object data to the operation, packaged within an
object type defined specifically for the business operation. In addition to the object’s business
object attributes, the object type also includes lower-level embedded child entities or objects that
can be simultaneously created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Create Person

`<oracle-ebs:create-person>`

Creates a PersonDTO business object. You pass object data to the operation, packaged within an
object type defined specifically for the business operation. In addition to the object’s business
object attributes, the object type also includes lower-level embedded child entities or objects that
can be simultaneously created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Create Person Customer

`<oracle-ebs:create-person-customer>`

Creates a PersonDTO Customer business object. You pass object data to the operation, packaged within
an object type defined specifically for the business operation. In addition to the object’s business
object attributes, the object type also includes lower-level embedded child entities or objects that
can be simultaneously created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Create Phone

`<oracle-ebs:create-phone>`

Creates a PhoneDTO business object. You pass object data to the operation, packaged within an object
type defined specifically for the business operation. In addition to the object’s business object
attributes, the object type also includes lower-level embedded child entities or objects that can be
simultaneously created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Create Relationship

`<oracle-ebs:create-relationship>`

Creates a RelationshipDTO business object. You pass object data to the operation, packaged within an
object type defined specifically for the business operation. In addition to the object’s business
object attributes, the object type also includes lower-level embedded child entities or objects that
can be simultaneously created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Create Web

`<oracle-ebs:create-web>`

Creates a WebDTO business object. You pass object data to the operation, packaged within an object
type defined specifically for the business operation. In addition to the object’s business object
attributes, the object type also includes lower-level embedded child entities or objects that can be
simultaneously created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Find Parties

`<oracle-ebs:find-parties>`

Takes a list of Search Party objects and returns a list of Matched Party objects based on the search
criteria and match rule id.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Criteria</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>The request</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Created Organization Customers

`<oracle-ebs:get-created-organization-customers>`

Extracts a particular OrganizationDTO Customer object from Oracle Trading Community Architecture
(TCA). You pass the Oracle Business Event System event’s identification information to the
operation, and it returns the identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Event Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the OrganizationDTO Customer business object</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Email

`<oracle-ebs:get-email>`

Extracts a particular EmailDTO business object from Oracle Trading Community Architecture (TCA). You
pass the object’s identification information to the operation, and it returns the identified
business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the EmailDTO business object</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Orig Sys</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>EmailDTO original system name</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Orig Sys Ref</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>EmailDTO original system reference</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Location

`<oracle-ebs:get-location>`

Extracts a particular LocationDTO business object from Oracle Trading Community Architecture (TCA).
You pass the object’s identification information to the operation, and it returns the identified
business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the LocationDTO business object.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Orig Sys</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>LocationDTO original system name.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Orig Sys Ref</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>LocationDTO original system reference.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Organization

`<oracle-ebs:get-organization>`

Extracts a particular OrganizationDTO business object from Oracle Trading Community Architecture
(TCA). You pass the object’s identification information to the operation, and it returns the
identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the OrganizationDTO business object</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Orig Sys</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>OrganizationDTO original system name</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Orig Sys Ref</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>OrganizationDTO original system reference</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Organization Contact

`<oracle-ebs:get-organization-contact>`

Extracts a particular OrgContactDTO business object from Oracle Trading Community Architecture
(TCA). You pass the object’s identification information to the operation, and it returns the
identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the OrganizationDTO Contact business object</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Orig Sys</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>OrganizationDTO Contact original system name</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Orig Sys Ref</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>OrganizationDTO Contact original system reference</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Organization Customer

`<oracle-ebs:get-organization-customer>`

Extracts a particular OrgCustomerDTO business object from Oracle Trading Community Architecture
(TCA). You pass the object’s identification information to the operation, and it returns the
identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the OrganizationDTO Customer business object</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Orig Sys</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Parent object original system name.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Orig Sys Ref</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Parent object original system reference.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Organizations Created

`<oracle-ebs:get-organizations-created>`

Extracts a particular OrganizationDTO business object from Oracle Trading Community Architecture
(TCA). You pass the Oracle Business Event System event’s identification information to the
operation, and it returns the identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Event Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>ID of BES event’s raised when this business object was created.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Organizations Updated

`<oracle-ebs:get-organizations-updated>`

Extracts a particular OrganizationDTO business object from Oracle Trading Community Architecture
(TCA). You pass the Oracle Business Event System event’s identification information to the
operation, and it returns the identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Event Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>ID of BES event’s raised when this business object was updated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Party Site

`<oracle-ebs:get-party-site>`

Extracts a particular Party Site business object from Oracle Trading Community Architecture (TCA).
You pass the object’s identification information to the operation, and it returns the identified
business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the Party Site business object</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Orig Sys</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Party Site original system name</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Orig Sys Ref</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Party Site original system reference</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Person

`<oracle-ebs:get-person>`

Extracts a particular PersonDTO business object from Oracle Trading Community Architecture (TCA).
You pass the object’s identification information to the operation, and it returns the identified
business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the PersonDTO business object</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Orig Sys</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>PersonDTO original system name</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Orig Sys Ref</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>PersonDTO original system reference</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Person Customer

`<oracle-ebs:get-person-customer>`

Extracts a particular PersonCustomerDTO business object from Oracle Trading Community Architecture
(TCA). You pass the object’s identification information to the operation, and it returns the
identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the PersonDTO Customer business object</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Orig Sys</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>PersonDTO Customer original system name</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Orig Sys Ref</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>PersonDTO Customer original system reference</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Person Customers Created

`<oracle-ebs:get-person-customers-created>`

Extracts a particular PersonDTO Customer Created business object from Oracle Trading Community
Architecture (TCA). You pass the object’s identification information to the operation, and it
returns the identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Event Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>ID of BES event’s raised when this object was created.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Person Customers Updated

`<oracle-ebs:get-person-customers-updated>`

Extracts a particular PersonDTO Customer Updated business object from Oracle Trading Community
Architecture (TCA). You pass the object’s identification information to the operation, and it
returns the identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Event Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>ID of BES event’s raised when this object was updated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Persons Created

`<oracle-ebs:get-persons-created>`

Extracts a particular PersonDTO Created business object from Oracle Trading Community Architecture
(TCA). You pass the object’s identification information to the operation, and it returns the
identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Event Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>ID of BES event’s raised when this business object was created</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Persons Updated

`<oracle-ebs:get-persons-updated>`

Extracts a particular PersonDTO Updated business object from Oracle Trading Community Architecture
(TCA). You pass the object’s identification information to the operation, and it returns the
identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Event Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>of BES event’s raised when this business object was updated</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Phone

`<oracle-ebs:get-phone>`

Extracts a particular PhoneDTO business object from Oracle Trading Community Architecture (TCA). You
pass the object’s identification information to the operation, and it returns the identified
business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the PhoneDTO business object</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Orig Sys</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>PhoneDTO original system name</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Orig Sys Ref</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>PhoneDTO original system reference</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Relationship

`<oracle-ebs:get-relationship>`

Extracts a particular RelationshipDTO business object from Oracle Trading Community Architecture
(TCA). You pass the object’s identification information to the operation, and it returns the
identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the RelationshipDTO business object</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Updated Organization Customers

`<oracle-ebs:get-updated-organization-customers>`

Extracts a particular OrganizationDTO customers object from Oracle Trading Community Architecture
(TCA). You pass the Oracle Business Event System event’s identification information to the
operation, and it returns the identified business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Event Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the OrganizationDTO Customer business object</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Get Web

`<oracle-ebs:get-web>`

Extracts a particular WebDTO business object from Oracle Trading Community Architecture (TCA). You
pass the object’s identification information to the operation, and it returns the identified
business object as it exists in TCA.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>TCA identifier for the WebDTO business object</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Orig Sys</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>WebDTO original system name</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sys Ref</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>WebDTO original system reference</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Invoke PL SQL

`<oracle-ebs:invoke-pl-sql>`

Calls a PL/SQL web service.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Input</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>Content to be processed. Cannot be null.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In-Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>PL/SQL</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Operation</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [PL-SQL Configuration](#plsql-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Save Email

`<oracle-ebs:save-email>`

Saves a EmailDTO business object. You pass new or modified object data to the operation, packaged
within an object type defined specifically for the business operation. The service then determines
if the object exists in TCA, based upon the provided identification information, and creates or
updates the object.

For either case, the object type that you provide will be processed as if the respective API
procedure is being called (createEmail or updateEmail). See those operations for more details.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>The EmailDTO business object (in json format) to be saved</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Save Location

`<oracle-ebs:save-location>`

Saves a LocationDTO business object. You pass new or modified object data to the operation, packaged
within an object type defined specifically for the business operation. The service then determines
if the object exists in Oracle Trading Community Architecture (TCA), based upon the provided
identification information, and creates or updates the object.

For either case, the object type that you provide will be processed as if the respective API
procedure is being called (createLocation or updateLocation). See those operations for more details.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>The LocationDTO business object (in json format) to be saved.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Save Organization

`<oracle-ebs:save-organization>`

Saves a OrganizationDTO business object. You pass new or modified object data to the operation,
packaged within an object type defined specifically for the business operation. The service then
determines if the object exists in TCA, based upon the provided identification information, and
creates or updates the object.

For either case, the object type that you provide will be processed as if the respective API
procedure is being called (createOrganization or updateOrganization). See those operations for more
details.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Save Organization Contact

`<oracle-ebs:save-organization-contact>`

Saves a OrgContactDTO business object. You pass new or modified object data to the operation,
packaged within an object type defined specifically for the business operation. The service then
determines if the object exists in TCA, based upon the provided identification information, and
creates or updates the object.

For either case, the object type that you provide will be processed as if the respective API
procedure is being called (createOrgContact or updateOrgContact). See those operations for more
details.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Save Organization Customer

`<oracle-ebs:save-organization-customer>`

Saves a OrgCustomerDTO business object. You pass new or modified object data to the operation,
packaged within an object type defined specifically for the business operation. The service then
determines if the object exists in TCA, based upon the provided identification information, and
creates or updates the object.

For either case, the object type that you provide will be processed as if the respective API
procedure is being called (createOrgCustomer or updateOrgCustomer). See those operations for more
details.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Save Party Site

`<oracle-ebs:save-party-site>`

Saves a Party Site business object. You pass new or modified object data to the operation, packaged
within an object type defined specifically for the business operation. The service then determines
if the object exists in TCA, based upon the provided identification information, and creates or
updates the object.

For either case, the object type that you provide will be processed as if the respective API
procedure is being called (createPartySite or updatePartySite). See those operations for more
details.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Save Person

`<oracle-ebs:save-person>`

Saves a PersonDTO business object. You pass new or modified object data to the operation, packaged
within an object type defined specifically for the business operation. The service then determines
if the object exists in TCA, based upon the provided identification information, and creates or
updates the object.

For either case, the object type that you provide will be processed as if the respective API
procedure is being called (createPerson or updatePerson). See those operations for more details.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Save Person Customer

`<oracle-ebs:save-person-customer>`

Saves a PersonDTO Customer business object. You pass new or modified object data to the operation,
packaged within an object type defined specifically for the business operation. The service then
determines if the object exists in TCA, based upon the provided identification information, and
creates or updates the object. For either case, the object type that you provide will be processed
as if the respective API procedure is being called (createPersonCustomer or updatePersonCustomer).
Please see those operations for more details. In addition to the object’s business object
attributes, the object type also includes embedded child business entities or objects that can be
simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Save Phone

`<oracle-ebs:save-phone>`

Saves a PhoneDTO business object. You pass new or modified object data to the operation, packaged
within an object type defined specifically for the business operation. The service then determines
if the object exists in TCA, based upon the provided identification information, and creates or
updates the object. For either case, the object type that you provide will be processed as if the
respective API procedure is being called (createPhone or updatePhone). Please see those operations
for more details. In addition to the object’s business object attributes, the object type also
includes embedded child business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Save Relationship

`<oracle-ebs:save-relationship>`

Saves a RelationshipDTO business object. You pass new or modified object data to the operation,
packaged within an object type defined specifically for the business operation. The service then
determines if the object exists in TCA, based upon the provided identification information, and
creates or updates the object.

For either case, the object type that you provide will be processed as if the respective API
procedure is being called (createRelationship or updateRelationship). See those operations for more
details.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Save Web

`<oracle-ebs:save-web>`

Saves a PhoneDTO business object. You pass new or modified object data to the operation, packaged
within an object type defined specifically for the business operation. The service then determines
if the object exists in TCA, based upon the provided identification information, and creates or
updates the object.

For either case, the object type that you provide will be processed as if the respective API
procedure is being called (createWeb or updateWeb). See those operations for more details.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Update Email

`<oracle-ebs:update-email>`

Updates a EmailDTO business object. You pass any modified object data to the operation, packaged
within an object type defined specifically for the business operation.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>The EmailDTO business object (in json format) to be updated</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Update Location

`<oracle-ebs:update-location>`

Updates a LocationDTO business object. You pass any modified object data to the operation, packaged
within an object type defined specifically for the business operation.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>The LocationDTO business object (in json format) to be updated.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Update Organization

`<oracle-ebs:update-organization>`

Updates a OrganizationDTO business object. You pass any modified object data to the operation,
packaged within an object type defined specifically for the business operation.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Update Organization Contact

`<oracle-ebs:update-organization-contact>`

Updates a OrgContactDTO business object. You pass any modified object data to the operation,
packaged within an object type defined specifically for the business operation.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Update Organization Customer

`<oracle-ebs:update-organization-customer>`

Updates a OrgCustomerDTO business object. You pass any modified object data to the operation,
packaged within an object type defined specifically for the business operation.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Update Party Site

`<oracle-ebs:update-party-site>`

Updates a Party Site business object. You pass any modified object data to the operation, packaged
within an object type defined specifically for the business operation.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Update Person

`<oracle-ebs:update-person>`

Updates a PersonDTO business object. You pass any modified object data to the operation, packaged
within an object type defined specifically for the business operation.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Update Person Customer

`<oracle-ebs:update-person-customer>`

Updates a PersonDTO Customer business object. You pass any modified object data to the operation,
packaged within an object type defined specifically for the business operation.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Update Phone

`<oracle-ebs:update-phone>`

Updates a PhoneDTO business object. You pass any modified object data to the operation, packaged
within an object type defined specifically for the business operation.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Update Relationship

`<oracle-ebs:update-relationship>`

Updates a RelationshipDTO business object. You pass any modified object data to the operation,
packaged within an object type defined specifically for the business operation.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### Update Web

`<oracle-ebs:update-web>`

Updates a WebDTO business object. You pass any modified object data to the operation, packaged
within an object type defined specifically for the business operation.

In addition to the object’s business object attributes, the object type also includes embedded child
business entities or objects that can be simultaneously created or updated.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

### XML Gateway

`<oracle-ebs:xml-gateway>`

Enqueues a message via XML gateway inbound.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Message Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Payload message format. This defaults to XML. Oracle XML Gateway currently supports only XML.</p></div></div></td><td><div><div><p>XML</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Standard</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Message format standard as displayed in the Define Transactions form and entered in the Define XML Standards form. This defaults to OAG.</p></div></div></td><td><div><div><p>OAG</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Transaction Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>External Transaction Type for the business document from the Trading Partner table.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Transaction Subtype</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>External Transaction Subtype for the business document from the Trading Partner table.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Document Number</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The document identifier used to identify the transaction, such as a purchase order or invoice number. This parameter is not used by the XML Gateway, but it may be passed on inbound messages. Optional.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Party Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The party identifier. Optional.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Party Site Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The party site identifier for the inbound XML document.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Body</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>The payload to be enqueued.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Web Services Configuration](#web-services-config)

#### Throws

- ORACLE-EBS:CANNOT\_REACH

- ORACLE-EBS:CONNECTIVITY

- ORACLE-EBS:ILLEGAL\_ARGUMENT

- ORACLE-EBS:INVALID\_CREDENTIALS

- ORACLE-EBS:INVALID\_WSDL

- ORACLE-EBS:IO\_EXCEPTION

- ORACLE-EBS:PASSWORD

- ORACLE-EBS:RETRY\_EXHAUSTED

- ORACLE-EBS:SERVICE\_ERROR

- ORACLE-EBS:TRANSFORMATION

- ORACLE-EBS:UNSUPPORTED\_OPERATION

## Sources

### Business Events Listener

`<oracle-ebs:business-events-listener>`

Subscribes to the `WF_JMS_JMS_OUT` topic and retrieves any business event enqueued to it.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Durable Subscription</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Subscription Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Durable subscription name. Defaults to <code>muleBusinessEvents</code> when unset.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether this source should only be executed on the primary node when running in Cluster</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In-Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Defines a policy for processing the redelivery of the same message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- [JMS](#jms-config)

### XML Gateway Outbound Listener

`<oracle-ebs:xml-gateway-outbound-listener>`

Subscribes to the `ECX_OUTBOUND` queue and retrieves any messages enqueued to it.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether this source should only be executed on the primary node when running in Cluster</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In-Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Defines a policy for processing the redelivery of the same message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- [JMS](#jms-config)

## Types

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>The reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to reconnect (in milliseconds)</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of reconnection attempts to make</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy runs in a separate, non-blocking thread</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy runs in a separate, non-blocking thread</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the maxIdleTime attribute</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In-Memory Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of memory that will be allocated to consume the stream and provide random access to it. If the stream contains more data than can be fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which all these attributes are expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Stream

Configures the repeatable file-store streaming strategy by which Mule keeps a portion of the stream
content in memory. If the stream content is larger than the configured buffer size, Mule backs up
the buffer’s content to disk and then clears the memory.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum amount of memory that the stream can use for data. If the amount of memory exceeds this value, Mule buffers the content to disk. To optimize performance:</p></div><div><ul><li><p>Configure a larger buffer size to avoid the number of times Mule needs to write the buffer on disk. This increases performance, but it also limits the number of concurrent requests your application can process, because it requires additional memory.</p></li><li><p>Configure a smaller buffer size to decrease memory load at the expense of response time.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for the <strong>In Memory Size</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy

Configures the redelivery policy for executing requests that generate errors. You can add a
redelivery policy to any source in a flow.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Redelivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of times that a redelivered request can be processed unsuccessfully before returning a REDELIVERY_EXHAUSTED error.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Digest Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secure hashing algorithm to use if the <strong>Use Secure Hash</strong> field is <code>true</code>. If the payload of the message is a Java object, Mule ignores this value and returns the value that the payload’s <code>hashCode()</code> returned.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Identifier</strong></p></td><td><div><div><p><a href="#RedeliveryPolicyMessageIdentifier">Redelivery Policy Message Identifier</a></p></div></div></td><td><div><div><p>One or more expressions that determine if a message was redelivered. This property can be set only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><p>ObjectStore</p></div></div></td><td><div><div><p>Configures the object store that stores the redelivery counter for each message.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy Message Identifier

Configures how to identify a redelivered message and how to find out when the message was
redelivered.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Use Secure Hash</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, Mule uses a secure hash algorithm to identify a redelivered message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>One or more expressions that determine when a message was redelivered. You can set this property only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### TLS

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Enabled Protocols</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Comma-separated list of enabled protocols.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled Cipher Suites</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Comma-separated list of enabled cipher suites.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trust Store</strong></p></td><td><div><div><p><a href="#TrustStore">Trust Store</a></p></div></div></td><td><div><div><p>Truststore configuration for validating server certificates.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p><a href="#KeyStore">Key Store</a></p></div></div></td><td><div><div><p>Keystore configuration for client certificates.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Revocation Check</strong></p></td><td><div><div><ul><li><p><a href="#StandardRevocationCheck">Standard Revocation Check</a></p></li><li><p><a href="#CustomOcspResponder">Custom OCSP Responder</a></p></li><li><p><a href="#CrlFile">CRL File</a></p></li></ul></div></div></td><td><div><div><p>Certificate revocation checking configuration.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Trust Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Truststore location, resolved against the classpath and file system when possible.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password that protects the truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Truststore type.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Truststore algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Insecure</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, disables certificate validation and makes connections vulnerable to attacks.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Key Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Keystore location, resolved against the classpath and file system when possible.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Keystore type.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the private key to use. If unset, uses the first key in the file.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password that protects the private key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password that protects the keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Keystore algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Only End Entities</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Verifies only the last certificate in the chain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefer Crls</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Tries CRL checking before OCSP.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Fallback</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Disables the secondary checking method.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Soft Fail</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Allows validation when the revocation server is unavailable or busy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Custom OCSP Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>OCSP responder URL.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cert Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the OCSP response signing certificate in the truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### CRL File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to the CRL file.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Error Mapping

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Source</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ANY</p></li><li><p>REDELIVERY_EXHAUSTED</p></li><li><p>TRANSFORMATION</p></li><li><p>EXPRESSION</p></li><li><p>SECURITY</p></li><li><p>CLIENT_SECURITY</p></li><li><p>SERVER_SECURITY</p></li><li><p>ROUTING</p></li><li><p>CONNECTIVITY</p></li><li><p>RETRY_EXHAUSTED</p></li><li><p>TIMEOUT</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

## See Also

[Salesforce Help](https://help.salesforce.com)
