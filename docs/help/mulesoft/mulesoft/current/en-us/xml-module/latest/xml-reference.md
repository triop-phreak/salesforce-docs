---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7b62af719877dfdf7a38b6b5c2fe60af1caaa958c8fcd6715a81f3728d24ede7
title: XML Module Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/xml-module/latest/xml-reference.md
canonical_url: https://docs.mulesoft.com/xml-module/latest/xml-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c3528275851cd76ec3b3ec0b4ba649c169ab33cfdc18b024e3933f1e52ee6a82
description: MuleSoft Documentation Site
products:
  - XML Module
release: "1.4"
latest: true
---
---
product: XML Module
version: 1.4
is-latest-version: true
---

# XML Module Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

XML Module v1.4

The XML Module can process and extract data from an XML document. This module should be used for
advanced use cases or use cases associated with XML standards such as XSLT, XPath, and XQuery or
XSD. DataWeave is not only perfectly capable to handle most of those use cases and can replace those
standards the majority of the times, but it’s also our recommended approach.

Release Notes: [XML Module Release Notes](https://docs.mulesoft.com/release-notes/mule-runtime/module-xml)

## Configurations

---

### Default Configuration

Default configuration

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Namespaces</p></td><td><div><div><p>Array of <a href="#namespace">Namespace</a></p></div></div></td><td><p>Allows to globally map prefixes to namespace URIs. On this version, the xpath-extract operation is the only one to consume these mappings</p></td><td></td><td></td></tr><tr><td><p>Expand Entities</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NEVER</p></li><li><p>INTERNAL</p></li><li><p>ALL</p></li></ul></div></div></td><td><p>Defines how to treat entity expansion. Setting a value different than NEVER renders the application vulnerable to XXE and/or DoS attacks</p></td><td><p>NEVER</p></td><td></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before the runtime considers it eligible for expiration. This does not mean that the platform expires the instance at the exact moment that it becomes eligible. The runtime actually purges the instances when it sees fit.</p></td><td></td><td></td></tr></tbody></table>

## Operations

- [Validate Schema](#validateSchema)

- [XPath Extract](#xpathExtract)

- [XQuery Transform](#xqueryTransform)

- [XSLT Transform](#xsltTransform)

### Validate Schema

`<xml-module:validate-schema>`

Validates that the input content is compliant with a given schema. This operation supports
referencing many schemas (using comma as a separator) which include each other.

> [!NOTE] To add your schema content, you only provide either schema or schema content, but not
> both. You can either upload your file in the **Schemas** field, or manually add the direct schema
> text content in the **Schema contents** field.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Schemas</p></td><td><div><div><p>String</p></div></div></td><td><p>The path to the schema file. You can specify multiple schema locations by using a comma separator</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Schema Contents</p></td><td><div><div><p>Array of <a href="#SchemaContent">Schema Content</a></p></div></div></td><td><p>Schema text content for performing a schema validation.</p></td><td></td><td></td></tr><tr><td><p>Schema Language</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>W3C</p></li><li><p>RELAXNG</p></li></ul></div></div></td><td><p>The schema language to use.</p></td><td><p>W3C</p></td><td></td></tr><tr><td><p>Content</p></td><td><div><div><p>Binary</p></div></div></td><td><p>the XML content to validate</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Expand Entities</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NEVER</p></li><li><p>INTERNAL</p></li><li><p>ALL</p></li></ul></div></div></td><td><p>Set to NEVER to prevent XXE and DoS attacks</p></td><td></td><td></td></tr></tbody></table>

#### For Configurations

[Default Configuration](#config)

#### Throws

- XML-MODULE:INVALID\_INPUT\_XML

- XML-MODULE:INVALID\_SCHEMA

- XML-MODULE:SCHEMA\_NOT\_FOUND

- XML-MODULE:SCHEMA\_NOT\_HONOURED

- XML-MODULE:TRANSFORMATION

- XML-MODULE:SCHEMA\_INPUT\_ERROR

### XPath Extract

`<xml-module:xpath-extract>`

Evaluates an XPath expression the input content and returns the result. <p> Because XPath
expressions can match any number of individual elements, this operation returns a List of Strings.
If no element matched the expression, an empty list will be returned. <p> XPath expressions are also
namespace aware, which is why this operation allows setting namespace mappings. These mappings will
be merged with those optionally defined in the referenced namespace-directory, meaning that the
evaluation will combine both sets of namespace mappings.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Content</p></td><td><div><div><p>Binary</p></div></div></td><td><p>the XML content on which the XPath is evaluated</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Xpath</p></td><td><div><div><p>String</p></div></div></td><td><p>the XPath script</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Context Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>Properties that will be made available to the transform context.</p></td><td></td><td></td></tr><tr><td><p>Namespaces</p></td><td><div><div><p>Array of <a href="#namespace">Namespace</a></p></div></div></td><td><p>namespace mappings that will be used in this evaluation. They will be combined with the ones in the config element</p></td><td></td><td></td></tr><tr><td><p>Namespace Directory</p></td><td><div><div><p><a href="#namespaceDirectory">Namespace Directory</a></p></div></div></td><td><p>the namespace directory from which take base namespace mappings</p></td><td></td><td></td></tr><tr><td><p>Expand Entities</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NEVER</p></li><li><p>INTERNAL</p></li><li><p>ALL</p></li></ul></div></div></td><td><p>Set to NEVER to prevent XXE and DoS attacks</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable on which the operation’s output will be placed</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that will be evaluated against the operation’s output and the outcome of that expression will be stored in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Array of String</p></div></div></td></tr></tbody></table>

#### For Configurations

[Default Configuration](#config)

#### Throws

- XML-MODULE:INVALID\_INPUT\_XML

- XML-MODULE:INVALID\_XPATH\_EXPRESSION

- XML-MODULE:NULL\_CONTEXT\_PROPERTY

- XML-MODULE:TRANSFORMATION

### XQuery Transform

`<xml-module:xquery-transform>`

Uses XQuery to transform the input content. You can set transformation context properties which will
be made available on the XQuery execution

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Content</p></td><td><div><div><p>Binary</p></div></div></td><td><p>the XML content to transform</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Xquery</p></td><td><div><div><p>String</p></div></div></td><td><p>The XQuery script definition</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Context Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>Properties that will be made available to the transform context.</p></td><td></td><td></td></tr><tr><td><p>Expand Entities</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NEVER</p></li><li><p>INTERNAL</p></li><li><p>ALL</p></li></ul></div></div></td><td><p>Set to NEVER to prevent XXE and DoS attacks</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable on which the operation’s output will be placed</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that will be evaluated against the operation’s output and the outcome of that expression will be stored in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Array of String</p></div></div></td></tr></tbody></table>

#### For Configurations

[Default Configuration](#config)

#### Throws

- XML-MODULE:INVALID\_INPUT\_XML

- XML-MODULE:NULL\_CONTEXT\_PROPERTY

- XML-MODULE:TRANSFORMATION

### XSLT Transform

`<xml-module:xslt-transform>`

Uses XSLT to transform the input content. You can set transformation context properties which will
be made available on the stylesheet.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Content</p></td><td><div><div><p>Binary</p></div></div></td><td><p>the XML content to transform</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Xslt</p></td><td><div><div><p>String</p></div></div></td><td><p>the XSLT script definition</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Context Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>Properties that will be made available to the transform context.</p></td><td></td><td></td></tr><tr><td><p>Expand Entities</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NEVER</p></li><li><p>INTERNAL</p></li><li><p>ALL</p></li></ul></div></div></td><td><p>Set to NEVER to prevent XXE and DoS attacks</p></td><td></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable on which the operation’s output will be placed</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that will be evaluated against the operation’s output and the outcome of that expression will be stored in the target variable</p></td><td><p>#[payload]</p></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

#### For Configurations

[Default Configuration](#config)

#### Throws

- XML-MODULE:INVALID\_INPUT\_XML

- XML-MODULE:NULL\_CONTEXT\_PROPERTY

- XML-MODULE:TRANSFORMATION

## Types

### Namespace

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Prefix</p></td><td><div><div><p>String</p></div></div></td><td><p>The prefix used in the XML document</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Uri</p></td><td><div><div><p>String</p></div></div></td><td><p>The namespace URI</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the maxIdleTime attribute</p></td><td></td><td></td></tr></tbody></table>

### Schema Content

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Schema Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Schema name content to define.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Schema Text</p></td><td><div><div><p>String</p></div></div></td><td><p>Schema text content to define.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Namespace Directory

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Namespaces</p></td><td><div><div><p>Array of <a href="#namespace">Namespace</a></p></div></div></td><td><p>Globally maps prefixes to namespace uris. On this version, the xpath-extract operation is the only one to consume these mappings</p></td><td></td><td></td></tr></tbody></table>

## See Also

[Salesforce Help](https://help.salesforce.com)
