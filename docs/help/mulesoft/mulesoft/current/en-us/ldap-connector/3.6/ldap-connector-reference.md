---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 46e2415d2f10b6d288a20567aca0556ae25e89fe04b6a844c6add137dfe3e0de
title: LDAP Connector 3.6 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ldap-connector/3.6/ldap-connector-reference.md
canonical_url: https://docs.mulesoft.com/ldap-connector/3.6/ldap-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2e48fb594fe24c3be8f3eb08bce849f8da77404e7c7da37614d8cfe2d3d4b005
description: MuleSoft Documentation Site
products:
  - LDAP Connector
release: "3.6"
latest: false
---
---
product: LDAP Connector
version: 3.6
---

# LDAP Connector 3.6 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Lightweight Directory Access Protocol (LDAP) enables you to interface with
LDAP servers.

## Default Configuration

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><ul><li><p>Basic Configuration</p></li><li><p>SSL Configuration</p></li><li><p>TLS Configuration</p></li></ul></div></div></td><td><p>The connection types to provide to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p>ExpirationPolicy</p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></td><td></td><td></td></tr><tr><td><p>Show attributes as Objects</p></td><td><p>boolean</p></td><td><p>If set to true, the queries display the entity attributes as objects, containing the definition type, a flag to indicate wether or not the attribute is multi-value, and the value of the attribute. If set to false, the queries only display the attribute values.</p></td><td><p>false</p></td><td></td></tr></tbody></table>

## Basic Configuration Type

For the Basic Configuration Type connection, the communications are not encrypted. If LDAP Connector
runs in an instance configured with `mule.security.model=fips140-2`, attempting to use a Basic
Configuration Type connection returns the `LDAP:SECURITY` error.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Principal DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The DN (distinguished name) of the user.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password of the user.</p></td><td></td><td></td></tr><tr><td><p>Authentication</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the authentication mechanism to use. Valid values are:</p></div><div><ul><li><p><code>simple</code> - Authenticates using the user DN and password</p></li><li><p><code>none</code> - Does not authenticate</p></li></ul></div></div></td><td><p><code>simple</code></p></td><td></td></tr><tr><td><p>URL</p></td><td><div><div><p>String</p></div></div></td><td><p>The connection URL to the LDAP server.</p><p>You can configure <strong>URL</strong> to specify multiple LDAP hosts, for example, <code>ldap://ldap1.example.com ldap2.example.com/ou=intern-users,dc=acc,o=myorg</code>.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p>Reconnection</p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><p>Enumeration, one of:</p><p>** JNDI</p></td><td><p>The implementation of the connection to use.</p></td><td><p>JNDI</p></td><td></td></tr><tr><td><p>Schema Enabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set to true, the LDAP connector uses the LDAP schema (only works for LDAP v3) to define the structure of the LDAP entry or map. This must be 'true' to use DataSense because it affects the implementing class of org.mule.module.ldap.api.LDAPEntry attributes.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Referral</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>IGNORE</p></li><li><p>THROW</p></li><li><p>FOLLOW</p></li></ul></div></div></td><td><p>Constant that holds the name of the environment property for specifying how referrals encountered by the service provider are to be processed (follow, ignore, throw).</p></td><td><p>IGNORE</p></td><td></td></tr><tr><td><p>Extended Configuration</p></td><td><div><div><p>Object</p></div></div></td><td><p>This is a Map instance holding extended configuration attributes to use in the Context environment. When working with TLS connections make sure that the native LDAP pooling functionality is turned off. For example, if using JNDI, do not use attributes such as <code>com.sun.jndi.ldap.connect.pool=true</code>, which causes problems when using TLS.</p></td><td></td><td></td></tr><tr><td><p>Initial Pool Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The string representation of an integer that represents the number of connections per connection identity to create when initially creating a connection for the identity. To disable pooling, just set this value to 0 (zero).</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Max Pool Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The string representation of an integer that represents the maximum number of connections per connection identity that can be maintained concurrently.</p></td><td><p>5</p></td><td></td></tr><tr><td><p>Pool Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The string representation of an integer that represents the number of milliseconds that an idle connection may remain in the pool without being closed and removed from the pool.</p></td><td><p>60000</p></td><td></td></tr></tbody></table>

> [!NOTE] To see more logs related to connection pools, use
> `com.sun.jndi.ldap.connect.pool.debug=all`.

## SSL Configuration Type

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Principal DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The DN (distinguished name) of the user.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password of the user.</p></td><td></td><td></td></tr><tr><td><p>Authentication</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the authentication mechanism to use. Valid values are:</p></div><div><ul><li><p><code>simple</code> - Authenticates using the user DN and password</p></li><li><p><code>none</code> - Does not authenticate</p></li></ul></div></div></td><td><p><code>simple</code></p></td><td></td></tr><tr><td><p>URL</p></td><td><div><div><p>String</p></div></div></td><td><p>The connection URL to the LDAP server.</p><p>You can configure <strong>URL</strong> to specify multiple LDAP hosts, for example, <code>ldap://ldap1.example.com ldap2.example.com/ou=intern-users,dc=acc,o=myorg</code>.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment will fail if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JNDI</p></li></ul></div></div></td><td><p>The implementation of the connection to use.</p></td><td><p>JNDI</p></td><td></td></tr><tr><td><p>Schema Enabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set to <code>true</code>, the LDAP connector will use the LDAP schema (works only for LDAP v3) to define the structure of the LDAP entry or map. This parameter must be set to <code>true</code> to use DataSense, as it affects the implementing class of <code>org.mule.module.ldap.api.LDAPEntry</code> attributes.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Referral</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>IGNORE</p></li><li><p>THROW</p></li><li><p>FOLLOW</p></li></ul></div></div></td><td><p>A constant that consists of the name of the environment property to specify how referrals encountered by the service provider must be processed (FOLLOW, IGNORE, THROW).</p></td><td><p>IGNORE</p></td><td></td></tr><tr><td><p>Extended Configuration</p></td><td><div><div><p>Object</p></div></div></td><td><p>A map instance that consists of extended configuration attributes used in the context environment. When working with TLS connections, ensure that the native LDAP pooling functionality is turned off. For example, if using JNDI, do not use attributes such as <code>com.sun.jndi.ldap.connect.pool=true</code>, as it will cause problems when using TLS.</p></td><td></td><td></td></tr><tr><td><p>Custom TrustStore Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path to the truststore that contains the certificates for secure authentication. To be FIPS 140-2 compliant, the keystore, truststore, and any custom truststore paths you are using, must be in PKCS#12 format.</p></td><td></td><td></td></tr><tr><td><p>Custom TrustStore Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password for the custom truststore.</p></td><td></td><td></td></tr></tbody></table>

## TLS Configuration Type

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Principal DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The DN (distinguished name) of the user.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The password of the user.</p></td><td></td><td></td></tr><tr><td><p>Authentication</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the authentication mechanism to use. Valid values are:</p></div><div><ul><li><p><code>simple</code> - Authenticates using the user DN and password</p></li><li><p><code>none</code> - Does not authenticate</p></li></ul></div></div></td><td><p><code>simple</code></p></td><td></td></tr><tr><td><p>URL</p></td><td><div><div><p>String</p></div></div></td><td><p>The connection URL to the LDAP server.</p><p>You can configure <strong>URL</strong> to specify multiple LDAP hosts, for example, <code>ldap://ldap1.example.com ldap2.example.com/ou=intern-users,dc=acc,o=myorg</code>.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p>Reconnection</p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>JNDI</p></li></ul></div></div></td><td><p>The implementation of the connection to use.</p></td><td><p>JNDI</p></td><td></td></tr><tr><td><p>Schema Enabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set to true, the LDAP connector uses the LDAP schema (only works for LDAP v3) to define the structure of the LDAP entry (or map). This needs to be 'true' to use DataSense as it affects the implementing class of <code>org.mule.module.ldap.api.LDAPEntry</code> attributes.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Referral</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>IGNORE</p></li><li><p>THROW</p></li><li><p>FOLLOW</p></li></ul></div></div></td><td><p>Constant that holds the name of the environment property for specifying how referrals encountered by the service provider are to be processed (follow, ignore, throw).</p></td><td><p>IGNORE</p></td><td></td></tr><tr><td><p>Extended Configuration</p></td><td><div><div><p>Object</p></div></div></td><td><p>This is a Map instance holding extended configuration attributes to use in the Context environment. When working with TLS connections, you need to ensure that the native LDAP pooling functionality is turned off. For example if using JNDI, do not use attributes such as <code>com.sun.jndi.ldap.connect.pool=true</code>, which causes problems when using TLS.</p></td><td></td><td></td></tr><tr><td><p>Custom TrustStore Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path to the truststore that contains the certificates needed for secure authentication. The custom truststore feature is not FIPS-compliant.</p></td><td></td><td></td></tr><tr><td><p>Custom TrustStore Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password for the custom truststore.</p></td><td></td><td></td></tr></tbody></table>

## Supported Operations

- [Add Entry](#add)

- [Add Multi Value Attribute](#addMultiValueAttribute)

- [Add Single Value Attribute](#addSingleValueAttribute)

- [Bind](#bind)

- [Delete Entry](#delete)

- [Delete Multi Value Attribute](#deleteMultiValueAttribute)

- [Delete Single Value Attribute](#deleteSingleValueAttribute)

- [Exists](#exists)

- [LDAPEntry To LDIF](#ldapEntryToLdif)

- [Lookup](#lookup)

- [Modify Entry](#modify)

- [Modify Multi Value Attribute](#modifyMultiValueAttribute)

- [Modify Single Value Attribute](#modifySingleValueAttribute)

- [Paged Result Search](#pagedResultSearch)

- [Rename entry](#rename)

- [Search](#ldapsearch)

- [Search One](#searchOne)

- [Unbind](#unbind)

## Operations

## Add Entry

`<ldap:add>`

Creates a new LDAPEntry in the LDAP server. The entry should contain the distinguished name (DN),
the objectClass attributes that define its structure and at least a value for all the required
attributes. Required attributes depend on the object classes assigned to the entry. Refer to RFC
4519 for standard object classes and attributes.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entry</p></td><td><div><div><p>Object</p></div></div></td><td><p>The LDAPEntry that should be added.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Structural Object Class</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entry to add. If the entry doesn’t have the objectClass attribute set, then this one is used to retrieve the whole objectClass hierarchy. If performance is a requirement, don’t rely on this functionality, as several calls to the LDAP server are done to traverse the object class hierarchy.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Add Multi Value Attribute

`<ldap:add-multi-value-attribute>`

Adds all the values for an attribute in an existing LDAP entry. If the entry already contains a
value (or values) for an attributeName, then these values are added. The attribute should allow
multiple values, or an exception is raised.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The DN of the LDAP entry to modify.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attribute Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the attribute to add values to.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attribute Values</p></td><td><div><div><p>Array of Any</p></div></div></td><td><p>The values for the attribute.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Ignore Invalid Attribute</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If the attribute value to add is already present, then don’t throw the INVALID_ATTRIBUTE error.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Add Single Value Attribute

`<ldap:add-single-value-attribute>`

Adds a value for an attribute in an existing LDAP entry. If the entry already contains a value for
the given attributeName, then this value is added (only if the attribute is multi value and the
entry didn’t have the value already). If you want to add a value with a type different than String,
then you can use the add-multi-value-attribute operation and define a single element list with the
value.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The DN of the LDAP entry to modify.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attribute Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the attribute to add a value to.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attribute Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The value for the attribute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Ignore Invalid Attribute</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If the attribute value to add is already present, then don’t throw InvalidAttributeException.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Bind

`<ldap:bind>`

Performs an LDAP bind (login) operation. After login there will be an LDAP connection pool ready to
use for other operations using the authenticated user. If no values are provided to override authDn
and authPassword then using this operation will just re-bind (re-authenticate) the user/password
defined in the config element. If new values are provided for authDn and authPassword, then
authentication will be performed. Re-authenticating and returning the LDAP entry using config level
credentials (authDn & authPassword).

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Principal DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The Principal DN of the user.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The Password for Principal DN.</p></td><td></td><td></td></tr><tr><td><p>Authentication</p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the authentication mechanism to use. Valid values are:</p></div><div><ul><li><p><code>simple</code> - Authenticates using the user DN and password</p></li><li><p><code>none</code> - Does not authenticate</p></li></ul></div></div></td><td><p><code>simple</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable in which the operation’s output is placed</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and the outcome of that expression stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Object</p></div></div></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Delete Entry

`<ldap:delete>`

Deletes the LDAP entry represented by the provided distinguished name (DN). The entry should not
have child entries, in which case a CONTEXT\_NOT\_EMPTY error is thrown. This operation is
idempotent. The operations succeeds even if the terminal atomic name is not bound in the target
context, but throws NAME\_NOT\_FOUND error if any of the intermediate contexts do not exist.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The DN of the LDAP entry to delete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Delete Multi Value Attribute

`<ldap:delete-multi-value-attribute>`

Deletes all the values matching attributeValues of the attribute defined by attributeName. Values
that are not present in the entry are ignored. If no values are specified, then the whole attribute
is deleted from the entry.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The DN of the LDAP entry to modify.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attribute Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the attribute to delete its values.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attribute Values</p></td><td><div><div><p>Array of Any</p></div></div></td><td><p>The values that should be deleted.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Ignore Invalid Attribute</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If the attribute or value to delete is not present, then don’t throw the INVALID_ATTRIBUTE error.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Delete Single Value Attribute

`<ldap:delete-single-value-attribute>`

Deletes the value matching attributeValue of the attribute defined by attributeName. If the entry
didn’t have the value, then the entry stays the same. If no value is specified, then the whole
attribute is deleted from the entry. If you want to delete a value with a type different than
String, then you can use the delete-multi-value-attribute operation and define a single element list
with the value.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The DN of the LDAP entry to modify.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attribute Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the attribute to delete its value.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attribute Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The value that should be deleted.</p></td><td></td><td></td></tr><tr><td><p>Ignore Invalid Attribute</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If the attribute or value to delete is not present, then don’t throw the INVALID_ATTRIBUTE error.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Exists

`<ldap:exists>`

Checks whether an LDAP entry exists in the LDAP server or not.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The DN of the LDAP entry to retrieve.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable in which the operation’s output is placed.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and the outcome of that expression stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Boolean</p></div></div></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## LDAPEntry To LDIF

`<ldap:ldap-entry-to-ldif>`

Transforms an LDAPEntry to a String in LDIF representation (RFC 2849).

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entry</p></td><td><div><div><p>Object</p></div></div></td><td><p>The LDAPEntry to transform to LDIF.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable in which the operation’s output is placed.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and the outcome of that expression stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Lookup

`<ldap:lookup>`

Retrieves an entry from the LDAP server based on its distinguished name (DN). Distinguished Names
are the unique identifiers of an LDAP entry, so this method performs a search based on this ID and
returns a single entry as the result, or throws an exception if the DN is invalid or doesn’t exist.

When you know the DN of the object you want to retrieve, use this operation:

`#searchOne(LDAPConfiguration, LDAPConnectionWrapper, String, String, List, SearchScope, int, long, boolean, String)`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The DN of the LDAP entry to retrieve.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attributes</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>A list of the attributes to return in the result. If the attributes list is empty or null, then by default all LDAP entry attributes are returned.</p></td><td></td><td></td></tr><tr><td><p>Structural Object Class</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entry to return. This is used for DataSense in Anypoint Studio IDE and has no impact on Mule.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable in which the operation’s output is placed.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and the outcome of that expression stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Object</p></div></div></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Modify Entry

`<ldap:modify>`

Updates an existing LDAPEntry in the LDAP server. The entry should contain an existing distinguished
name (DN), and at least a value for all the required attributes. Required attributes depend on the
object classes assigned to the entry. You can refer to RFC 4519 for standard object classes and
attributes.

When updating an LDAP entry, only the attributes in the entry passed as parameters are updated or
added. If you need to delete an attribute, you should use the delete attribute operation.

Example: Updating one attribute and adding another.

Original LDAP server entry:

```text
dn: cn=entry,ou=group,dc=company,dc=org
cn: entry
attr1: Value1
attr2: Value2
multi1: Value3
multi1: Value4
objectclass: top
objectclass: myentry
```

Entry map passed as a parameter:

```text
dn: cn=entry,ou=group,dc=company,dc=org
attr1: NewValue
attr3: NewAttributeValue `
```

Resulting LDAP server entry:

```text
dn: cn=entry,ou=group,dc=company,dc=org
cn: entry
attr1: NewValue
attr2: Value2
multi1: Value3
multi1: Value4
attr3: NewAttributeValue
objectclass: top
objectclass: myentry
```

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entry</p></td><td><div><div><p>Object</p></div></div></td><td><p>The LDAPEntry that should be updated.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Structural Object Class</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entry to update. This is used for DataSense in Anypoint Studio IDE and has no impact on Mule.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Modify Multi Value Attribute

`<ldap:modify-multi-value-attribute>`

Updates (replaces) the value or values of the attribute defined by attributeName with the new values
defined by attributeValues. If the attribute is not present in the entry, then the value is added.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The DN of the LDAP entry to modify.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attribute Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the attribute to update its values.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attribute Values</p></td><td><div><div><p>Array of Any</p></div></div></td><td><p>The new values for the attribute.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Ignore Invalid Attribute</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If the attribute value to modify is already present, then don’t throw the INVALID_ATTRIBUTE error.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Modify Single Value Attribute

`<ldap:modify-single-value-attribute>`

Updates (replaces) the value or values of the attribute defined by attributeName with the new value
defined by attributeValue. If the attribute is not present in the entry, then the value is added. To
update a value with a type different than String, use the update-multi-value-attribute operation and
define a single element list with the value.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The DN of the LDAP entry to modify.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attribute Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the attribute to update its value.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attribute Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The new value for the attribute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Ignore Invalid Attribute</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If the attribute value to modify is already present, then don’t throw the INVALID_ATTRIBUTE error.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Paged Result Search

`<ldap:paged-result-search>`

Performs an LDAP search and streams the result to the rest of the flow.

This means that if the LDAP server supports paging, this operation chunks the LDAP search request in
pages, and then returns a list with all the results to the rest of the flow.

For queries returning large results, it is best to use pagination, however, not all LDAP servers
support this or are configured to support it.

To use pagination, provide a page size value that’s less than or equal to the **Max Results** (count
limit). If you get a size limit exceeded exception, ensure that the authenticated user has
sufficient privileges, or that the LDAP server is not limited by its configuration, in which case,
you should reduce the value of the fetch size.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Base DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The base DN of the LDAP search.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Filter</p></td><td><div><div><p>String</p></div></div></td><td><p>A valid LDAP filter. LDAP connector supports LDAP search filters as defined in RFC 2254.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attributes</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>A list of the attributes to return in the result. If the attributes list is empty or null then, by default, all LDAP entry attributes are returned.</p></td><td></td><td></td></tr><tr><td><p>Scope</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>OBJECT</p></li><li><p>ONE_LEVEL</p></li><li><p>SUB_TREE</p></li></ul></div></div></td><td><p>The scope of the search. Valid attributes are:</p><p>* OBJECT: Searches only the entry at the base DN so that only results from that entry are returned. This must meet the search filter criteria. * ONE_LEVEL: Searches all entries one level under the base DN and does not include entries in the base DN or any entries one level under the base DN. * SUB_TREE: Searches all entries at all levels under and including the specified base DN.</p></td><td><p>ONE_LEVEL</p></td><td></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Search timeout in milliseconds. If the value is 0, this means to wait indefinitely.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Max Results</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of entries to return as a result of the search. 0 indicates to return all entries.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Return Object</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables or disables returning objects that are returned as part of the result. If disabled, only the name and class of the object is returned. If enabled, the object is returned.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>If the LDAP server supports paging results, set this attribute to the size of the page. If the pageSize is less than or equal to 0, paging is disabled.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Order by attribute</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the LDAP attribute used to sort results.</p></td><td></td><td></td></tr><tr><td><p>Ascending order?</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If orderBy is set, indicates whether to sort in ascending or descending order.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Structural Object Class</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entry to return. This is used for DataSense in Anypoint Studio IDE and has no impact on Mule.</p></td><td></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of LDAP entries retrieved at once per page.</p></td><td><p>200</p></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p>repeatable-in-memory-iterable</p></li><li><p>repeatable-file-store-iterable</p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in <strong>Target Variable</strong>.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Array of Object</p></div></div></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:UNKNOWN

## Rename entry

`<ldap:rename>`

Renames an existing LDAP entry (moves an entry from a DN to another one).

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Current DN</p></td><td><div><div><p>String</p></div></div></td><td><p>DN of the existing entry to rename.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>New DN</p></td><td><div><div><p>String</p></div></div></td><td><p>Destination DN</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Search

`<ldap:search>`

Performs an LDAP search that returns a list of all resulting LDAP entries. For queries returning
large results, use pagination; however, not all LDAP servers support this or are configured to
support it. To use pagination, provide a page size value that’s less than or equal to the max
results (count limit). If you get a size limit exceeded exception, ensure that the authenticated
user has sufficient privileges, or that the LDAP server is not limited by its configuration.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Base DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The base DN of the LDAP search.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Filter</p></td><td><div><div><p>String</p></div></div></td><td><p>A valid LDAP filter. The LDAP connector supports LDAP search filters as defined in RFC 2254.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attributes</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>A list of the attributes to return in the result. If the attributes list is empty or null, by default all LDAP entry attributes are returned.</p></td><td></td><td></td></tr><tr><td><p>Scope</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>OBJECT</p></li><li><p>ONE_LEVEL</p></li><li><p>SUB_TREE</p></li></ul></div></div></td><td><p>The scope of the search. Valid attributes are:</p><p>* OBJECT: This value is used to indicate searching only the entry at the base DN, resulting in only that entry being returned (keeping in mind that it also has to meet the search filter criteria) * ONE_LEVEL: This value is used to indicate searching all entries one level under the base DN - but not including the base DN and not including any entries under that one level under the base DN. * SUB_TREE: This value is used to indicate searching of all entries at all levels under and including the specified base DN.</p></td><td><p>ONE_LEVEL</p></td><td></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Search timeout in milliseconds. If the value is 0, this means to wait indefinitely.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Max Results</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of entries to return as a result of the search. 0 indicates to return all entries.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Return Object</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables or disables objects returned as part of the result. If disabled, only the name and class of the object is returned. If enabled, the object is also returned.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Page Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>If the LDAP server supports paging results, set this attribute to the size of the page. If the pageSize is less than or equal to 0, then paging is disabled.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Structural Object Class</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entry to return. This is used for DataSense in Anypoint Studio IDE and has no impact on Mule.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable in which the operation’s output is placed.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and the outcome of that expression stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Array of Object</p></div></div></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Search One

`<ldap:search-one>`

Performs an LDAP search that is supposed to return a unique result. If the search returns more than
one result, a warning log message is generated and the first element of the result is returned. Use
this operation over `#lookup(LDAPConfiguration, LDAPConnectionWrapper, String, List, String)` when
you don’t know the DN of the entry you need to retrieve but have a set of attributes that you know
should return a single entry (for example an email address).

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Base DN</p></td><td><div><div><p>String</p></div></div></td><td><p>The base DN of the LDAP search.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Filter</p></td><td><div><div><p>String</p></div></div></td><td><p>A valid LDAP filter. The LDAP connector supports LDAP search filters as defined in RFC 2254.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Attributes</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>A list of the attributes to return in the result. If the attributes list is empty or null, then by default all LDAP entry attributes are returned.</p></td><td></td><td></td></tr><tr><td><p>Scope</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>OBJECT</p></li><li><p>ONE_LEVEL</p></li><li><p>SUB_TREE</p></li></ul></div></div></td><td><p>The scope of the search. Valid attributes are:</p><p>* OBJECT: Indicates to search only for the entry at the base DN, resulting in only that entry being returned (keep in mind that it also has to meet the search filter criteria). * ONE_LEVEL: Indicates to search for all entries one level under the base DN - but not including the base DN and not including any entries under that one level under the base DN. * SUB_TREE: Indicates to search for all entries at all levels under and including the specified base DN.</p></td><td><p>ONE_LEVEL</p></td><td></td></tr><tr><td><p>Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Search timeout in milliseconds. If the value is 0, this means to wait indefinitely.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Max Results</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of entries to return as a result of the search. 0 indicates to return all entries.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Return Object</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables or disables returning objects returned as part of the result. If disabled, only the name and class of the object is returned. If enabled, the object also returns.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Structural Object Class</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of entry to return. This is used for DataSense in Anypoint Studio IDE and has no impact on Mule.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable in which the operation’s output is placed.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and the outcome of that expression stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Object</p></div></div></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Unbind

`<ldap:unbind>`

Closes the current connection, forcing the login operation (bind) the next time it is used.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- config

### Throws

- LDAP:COMMUNICATION

- LDAP:CONNECTIVITY

- LDAP:SECURITY

- LDAP:CONTEXT\_NOT\_EMPTY

- LDAP:INVALID\_ATTRIBUTE

- LDAP:INVALID\_ENTRY

- LDAP:NAME\_ALREADY\_BOUND

- LDAP:NAME\_NOT\_FOUND

- LDAP:OPERATION\_NOT\_SUPPORTED

- LDAP:OPERATION\_NOT\_COMPLETED

- LDAP:PERMISSION

- LDAP:RETRY\_EXHAUSTED

- LDAP:UNKNOWN

## Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Fails Deployment</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p>reconnect</p></li><li><p>reconnect-forever</p></li></ul></div></div></td><td><p>The reconnection strategy to use.</p></td><td></td><td></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many reconnection attempts to make.</p></td><td></td><td></td></tr><tr><td><p>blocking</p></td><td><p>Boolean</p></td><td><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td><p>true</p></td><td></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>blocking</p></td><td><p>Boolean</p></td><td><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td><p>true</p></td><td></td></tr></tbody></table>

## Expiration Policy Type

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration.</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the maxIdleTime attribute.</p></td><td></td><td></td></tr></tbody></table>

## Repeatable In-Memory Iterable Type

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The amount of instances to initially allow to be kept in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize. Default value is 100 instances.</p></td><td></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, and to raise a STREAM_MAXIMUM_SIZE_EXCEEDED error when the buffer gets full. Default value is 100 instances.</p></td><td></td><td></td></tr><tr><td><p>Max Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum amount of memory to use. If more than that is used, then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></td><td></td><td></td></tr></tbody></table>

## Repeatable File Store Iterable Type

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max In Memory Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum amount of instances to keep in memory. If more than that is required, then it starts to buffer the content on disk.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which maxInMemorySize is expressed.</p></td><td></td><td></td></tr></tbody></table>

## See Also

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [Salesforce Help](https://help.salesforce.com)
