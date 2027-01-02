---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2cc43cfc6c055140658394876dc9ebeabff23cda782cdc201353a1b5ab53919d
title: EDIFACT EDI Connector 3.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/edifact-edi-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/edifact-edi-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 51131834529d50f49b52f4a28fcf5aad37753ea1902ad637910548ef401006b4
description: MuleSoft Documentation Site
products:
  - EDIFACT EDI Connector
release: "3.0"
latest: true
---
---
product: EDIFACT EDI Connector
version: 3.0
is-latest-version: true
---

# EDIFACT EDI Connector 3.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for EDIFACT EDI (EDIFACT Connector) enables you to convert EDIFACT messages to
and from DataWeave-compatible representations using lists and maps.

You can check the [supported EDIFACT versions](https://docs.mulesoft.com/edifact-edi-connector/latest/edifact-edi-versions) for supplied schema definitions
for all standard messages.

## Before You Begin

To use this connector, you must be familiar with:

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- Creating a Mule app using Anypoint Studio or Anypoint Code Builder

To use EDIFACT EDI Connector, you must have:

- A MuleSoft license for Anypoint B2B

- Anypoint Studio or Anypoint Code Builder

> [!NOTE] EDIFACT Connector supports files of up to 15 MB in size, and the memory requirement is
> approximately 40 to 1. For example, a 1-MB file requires up to 40 MB of memory to process, so it’s
> important to consider this memory requirement in conjunction with your transactions per second
> (TPS) needs for large EDIFACT files. This is not an exact figure; the value varies according to
> the complexity of the mapping instructions.

### Understanding the EDI Schema Language

The EDIFACT EDI Connector uses a YAML format called EDI Schema Language (ESL) to represent EDI
schemas. Basic ESLs define the structure of EDI messages in terms of:

- Structures, known as messages, in EDIFACT terminology

- Groups, segments, composites, and elements

You can customize the EDIFACT schema definitions to suit your data by defining an _overlay schema_.
An _overlay schema_ is a type of ESL that enables you to modify a base schema, such as an EDIFACT
D.98B ORDERS schema, with your specific conventions. You don’t need an _overlay schema_ if you’re
using the structure defined by the standard, but most EDI exchanges modify the base definitions in
an implementation convention.

You can also define your schemas, or copy and edit a base EDIFACT schema definition to suit your
data as shown in the
[EDI Schema Language Reference](https://docs.mulesoft.com/x12-edi-connector/latest/x12-edi-schema-language-reference).

## Finding Schema Locations

To use the connector, you need to know the locations of the schemas in your project. If you’re using
base EDIFACT schemas and not customizing anything, the schema location follows the
`/edifact/{version}/{message}.esl` convention. For example, using the D.98B version of the ORDERS
message, your schema location is `/edifact/d98b/ORDERS.esl`.

If you’re using one or more custom schemas, place these in the `src/main/resources` directory and
refer to the location relative to this directory. For example, if you’ve put your ORDERS schema
(either overlay or full) in `src/main/resources/mypartner/ORDERS.esl`, your schema location is
`/mypartner/ORDERS.esl`.

## The Hierarchy of EDIFACT Connector Message Structure

Use this connector to read or write EDIFACT documents in (or from) the canonical EDI message
structure. This structure is a hierarchy of Java Map and List objects. You use either DataWeave or
code to manipulate them. Each transaction has its own structure as defined in the schemas.

The message contains the following keys, some of which apply to either the Read operation or the
Write operation, as indicated:

<table><colgroup><col> <col></colgroup><thead><tr><th>Key Name</th><th>Description</th></tr></thead><tbody><tr><td><p>Delimiters</p></td><td><p>An optional set of delimiters used in the message. If used in a Read operation, the delimiters are based on the most recent interchange processed by a Read operation. If used for a Write operation, the delimiters override the values in the module configuration. The characters in the string of delimiters are interpreted based on their position in string, in the following order: data element separator, component element separator, repetition separator, segment terminator, release character.</p></td></tr><tr><td><p>Errors (read only)</p></td><td><p>A list of errors that are associated either with the input as a whole or with interchanges that have no valid transaction sets.</p></td></tr><tr><td><p>FunctionalAcksGenerated (read only)</p></td><td><p>A list of <code>CONTRL</code> acknowledgments that are generated by the module during the Read operation.</p></td></tr><tr><td><p>FunctionalAcksToSend (write only)</p></td><td><p>A list of <code>CONTRL</code> acknowledgments that are sent by the module during the Write operation.</p></td></tr><tr><td><p>Interchange (write only)</p></td><td><p>Map of UNB interchange header segment values used as defaults during an interchange Write operation.</p></td></tr><tr><td><p>Messages</p></td><td><p>A hierarchy of messages that are either read by the module during a Read operation or sent by the module during a Write operation. The value of this top-level key is a map with standard versions as keys, in the form <code>D96A</code>. For example, if you are using version <code>D96.A ORDERS</code> and <code>CUSRES</code> messages, the Messages contain a map with one key, <code>D96A</code>. The value of this key is another map, one with two keys, <code>ORDERS</code> and <code>CUSRES</code>. Each of these contains a list of individual ORDERS and CUSRES messages that are processed.</p></td></tr></tbody></table>

Individual messages have their own maps, with the following keys:

<table><colgroup><col> <col></colgroup><thead><tr><th>Key</th><th>Description</th></tr></thead><tbody><tr><td><p>Detail</p></td><td><p>Map of segments or loops from the detail section of the message. Values are maps for segments or loops that occur once. Lists of maps are for values that occur more than once.</p></td></tr><tr><td><p>Errors (read only)</p></td><td><p>A list of errors associated with the message.</p></td></tr><tr><td><p>Heading</p></td><td><p>A map of segments or loops from the heading section of the message. Values are maps for segments or loops that occur once. Lists of maps exist for values that occur more than once.</p></td></tr><tr><td><p>Id</p></td><td><p>The Message ID must match the key of the containing message list.</p></td></tr><tr><td><p>Interchange</p></td><td><p>A map of UNB interchange header segment values. For a Read message, the map is the actual data from the enclosing interchange. It is a single map linked from all messages in the interchange. For a Write message, the map value creates the enclosing interchange. For example, gathering messages with the same interchange values into a single interchange, regardless of whether the actual maps are the same. If there are no values for this map, then the default is the value taken from the Interchange map at the message level.</p></td></tr><tr><td><p>Group</p></td><td><div><div><p>A map that contains the UNG group header segment values:</p></div><div><ul><li><p>For a read message, the map consists of data from the enclosing group. The map is a single map linked from all transaction sets in the group.</p></li><li><p>For a write message, the map value creates the enclosing group. If there are no values for the map, it consists of values taken from the group map at the message level by default.</p></li></ul></div></div></td></tr><tr><td><p>MessageHeader</p></td><td><p>Map of UNH message header segment values. This provides the actual header data for a Read operation, and enables you to provide overrides for Write operation configuration settings.</p></td></tr><tr><td><p>Name</p></td><td><p>Message name</p></td></tr><tr><td><p>Summary</p></td><td><p>Map of segments or loops from the summary section of the message. Values are maps for segments or loops that occur once. Lists of maps are for values that occur more than once.</p></td></tr></tbody></table>

Generated CONTRL functional acknowledgment messages differ from Received messages in their handling
of interchange information:

<table><colgroup><col> <col></colgroup><thead><tr><th>Key name</th><th>Description</th></tr></thead><tbody><tr><td><p>Interchange</p></td><td><p>For functional acknowledgments generated by Receive processing, this map is a copy of the data for the containing interchange with Sender and Receiver identification components (UNB2.1/UNB2.2 and UNB2.1/UNB3.2). For a Write message, these values are used for creating the enclosing interchange. For example, messages are gathered with the same interchange values into a single interchange, regardless of whether the actual maps are the same. If there are no values for this map, then the default is the value taken from the Interchange map at the message level.</p></td></tr></tbody></table>

## Next Step

After you complete the prerequisites, you are ready to create your own app and configure the
connector using [Anypoint Studio](https://docs.mulesoft.com/edifact-edi-connector/latest/edifact-edi-connector-studio).

## See Also

[Salesforce Help](https://help.salesforce.com)
