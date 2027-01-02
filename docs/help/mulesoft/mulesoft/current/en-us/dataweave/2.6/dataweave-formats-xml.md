---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 899ea719667a1c398ddba00a54b7711ba626eba531619d0ad51a4d9118513c2c
title: XML Format
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dataweave-formats-xml.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dataweave-formats-xml
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 11b7f3e2cb82ecd3cffda4c453925f2c6fadc1f775e60130047af03caba3e4ff
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
---
product: DataWeave
version: 2.6
keywords: format, xml, */xml, */*+xml, application/xml
---

# XML Format

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MIME type: `application/xml`

ID: `xml`

The XML data structure is mapped to DataWeave objects that can contain other objects, strings, or
`null` values. XML uses unbounded elements to represent collections, which are mapped to repeated
keys in DataWeave objects. In addition, DataWeave natively supports `namespaces`, `CData` an
`xsi:types`.

The DataWeave reader for XML input supports the following parsing strategies:

- Indexed

- In-Memory

- Streaming

To understand the parsing strategies that DataWeave readers and writers can apply to this format,
see [DataWeave Parsing Strategies](https://docs.mulesoft.com/dataweave/2.6/dataweave-formats#dw_readers_writers).

## `CData` Custom Type

`CData` is a custom DataWeave data type for XML that is used to identify a character data (CDATA)
block. The `CData` type makes the XML writer wrap content inside a `CDATA` block or to check for an
input string inside a `CDATA` block. In DataWeave, `CData` inherits from the type `String`.

## `DocType` Custom Type

`DocType` is a custom DataWeave data type for XML that is used to identify a doctype declaration
(DTD).

## Read and Write DTDs

_Introduced in DataWeave 2.5.0. Supported by Mule 4.5.0 and later._

DataWeave can read and write doctype declarations in XML files.

During the reading phase, DataWeave parses the doctype declarations and stores the content as
metadata of the root element. The `DocType` value is stored in the `docType` variable. You can use
the [metadata selector](https://docs.mulesoft.com/dataweave/latest/dataweave-selectors) (`^`) to
extract the value of that variable with an expression like this one:

- `payload.^docType`

  See examples [Example: Read DTD value](#example12), [Example: Write a DTD Value](#example13), and
  [Example: Transform DTD Value to a String Representation](#example14).

You can use the [metadata selector](https://docs.mulesoft.com/dataweave/latest/dataweave-selectors)
to access it.

NOTE

DTDs are disabled by default even if their declarations are read or written. For details, see XML
reader property `supportDtd` in [Reader Properties](#reader_properties).

## Examples

The following examples show uses of the XML format.

- [Example: Stream Input XML Data](#example1)

- [Example: Null or Empty String in XML](#example2)

- [Example: Output `null` Values for Missing XML Values](#example3)

- [Example: Output `null` Values for Missing XML Values](#example4)

- [Example: Represent XML Attributes in the DataWeave (dw) Format](#example5)

- [Example: Represent XML Namespaces in the DataWeave (dw) Format](#example6)

- [Example: Create a CDATA Element](#example7)

- [Example: Check for CDATA in a `String`](#example8)

- [Example: Use the `inlineCloseOn` Writer Property](#example9)

- [Example: Transforms Repeated JSON Keys to Repeated XML Elements](#example10)

- [Example: Transform XML Elements to JSON and Replace Characters](#example11)

- [Example: Read DTD value](#example12)

- [Example: Write a DTD Value](#example13)

- [Example: Transform DTD Value to a String Representation](#example14)

Refer to [DataWeave Formats](https://docs.mulesoft.com/dataweave/2.6/dataweave-formats) for more detail on available reader and writer
properties for various data formats.

### Example: Stream Input XML Data

This example shows how to set up XML streaming, which requires you to specify the following reader
properties:

- `streaming=true`

- `collectionPath="root.repeated"`

The `collectionPath` setting selects the elements to stream.

When streaming, the XML parser can start processing content without having all the XML content.

#### Input

The following XML serves as the input payload to the DataWeave source. Assume that it is the content
of an XML file `myXML.xml`.

myXML.xml

```xml
<root>
    <text>
        Text
    </text>
    <repeated>
        <user>
            <name>Mariano</name>
            <lastName>de Achaval</lastName>
            <age>36</age>
        </user>
        <user>
            <lastName>Shokida</lastName>
            <name>Leandro</name>
            <age>30</age>
        </user>
        <user>
            <age>29</age>
            <name>Ana</name>
            <lastName>Felissati</lastName>

        </user>
        <user>
            <age>29</age>
            <lastName>Chibana</lastName>
            <name>Christian</name>
        </user>

    </repeated>
</root>
```

#### Source

The reader property settings in the DataWeave script tell the XML reader to stream the input and
process the repeated keys. The script uses the DataWeave `map` function to iterate over the repeated
keys.

```dataweave
%dw 2.0
var myInput  readUrl('classpath://myXML.xml', 'application/xml', {streaming:true, collectionPath: "root.repeated"})
output application/dw
---
myInput.root.repeated.*user map {
    n: $.name,
    l: $.lastName,
    a: $.age
}
```

#### Output

The script transforms the mapped input XML to the DataWeave (dw) format and MIME type.

```json
[
  {
    "n": "Mariano",
    "l": "de Achaval",
    "a": "36"
  },
  {
    "n": "Leandro",
    "l": "Shokida",
    "a": "30"
  },
  {
    "n": "Ana",
    "l": "Felissati",
    "a": "29"
  },
  {
    "n": "Christian",
    "l": "Chibana",
    "a": "29"
  }
]
```

### Example: Null or Empty String in XML

Because there is no standard way to represent a `null` value in XML, the reader maps the value to
`null` when the `nil` attribute is set to `true`.

#### Input

The following XML serves as the input payload to the DataWeave source. Notice the `nil` setting in
`<xsi:nil="true"`/>.

```xml
<book xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <author xsi:nil="true"/>
</book>
```

#### Source

The DataWeave script transforms the input XML to the JSON format and MIME type.

```dataweave
%dw 2.0
output application/json
---
payload
```

#### Output

The output is in the JSON format. Notice that the `nil` value in the input is transformed to `null`.

```json
{
  "book": {
    "author": null
  }
}
```

### Example: Output `null` Values for Missing XML Values

The XML reader property `nullValueOn` accepts the value `blank` (the default) or `empty`.

This example uses the `nullValueOn` default, so it maps the values of the `title` and `author`
elements to `null`.

#### Input

The following XML serves as input to the DataWeave source. Notice that the `title` and `author`
elements lack values.

Assume that this input is content within the file, `myInput.xml`.

myXML.xml content:

```xml
<book>
    <author></author>
    <title>

</title>
</book>
```

#### Source

The DataWeave script transforms the XML input to JSON. Note that it explicitly sets the
`nullValueOn` default, `blank`, for demonstration purposes.

```dataweave
%dw 2.0
var myInput readUrl('classpath://myXML.xml', 'application/xml', {nullValueOn: "blank"})
output application/json
---
myInput
```

#### Output

The `title` and `author` keys in the JSON output are assigned `null` values.

```json
{
  "book": {
    "author": null,
    "title": null
  }
}
```

### Example: Output `null` Values for Missing XML Values

The XML reader property `nullValueOn` accepts the value `blank` (the default) or `empty`.

The example maps the value of the `title` element to a `String` and value of the `author` element to
`null` because the XML reader property `nullValueOn` is set to `empty`.

#### Input

The following XML serves as input to the DataWeave source. Notice that the `title` and `author`
elements lack values. The difference between the two elements is the space between the starting and
ending tags. The tags of the `title` element are separated by line breaks (the hidden characters,
`\n`), while the tags of the `author` element are not separated by any characters.

Assume that this input is content within the file, `myInput.xml`.

myXML.xml content:

```xml
<book>
    <author></author>
    <title>

</title>
</book>
```

#### Source

The DataWeave script uses a DataWeave variable to input the content of `myXML.xml` and applies the
`nullValueOn: "empty"` to it. The script transforms the XML input to JSON.

```dataweave
%dw 2.0
var myInput readUrl('classpath://myXML.xml', 'application/xml', {nullValueOn: "empty"})
output application/json
---
myInput
```

#### Output

The JSON output maps the value of the `author` element to `null` and value of the `title` element to
the `String` value `"\n\n"`, which is for the new line characters.

```json
{
  "book": {
    "author": null,
    "title": "\n\n"
  }
}
```

### Example: Represent XML Attributes in the DataWeave (dw) Format

This example maps XML attributes to a canonical DataWeave representation, the `application/dw`
format and MIME type.

#### Input

The XML serves as the input payload to the DataWeave source. Notice that the input contains XML
attributes.

```xml
<users>
  <company>MuleSoft</company>
  <user name="Leandro" lastName="Shokida"/>
  <user name="Mariano" lastName="Achaval"/>
</users>
```

#### Source

The DataWeave script transforms the XML input payload to the DataWeave (dw) format and MIME type.

```dataweave
%dw 2.0
output application/dw
---
payload
```

#### Output

The output shows how the DataWeave (dw) format represents the XML input. Notice how the attributes
from the XML input and the empty values are represented.

```dataweave
{
  users: {
    company: "MuleSoft",
    user @(name: "Leandro",lastName: "Shokida"): "",
    user @(name: "Mariano",lastName: "Achaval"): ""
  }
}
```

### Example: Represent XML Namespaces in the DataWeave (dw) Format

This example maps XML namespaces to a canonical DataWeave representation, the `application/dw`
format and MIME type.

#### Input

The XML serves as the input payload to the DataWeave source. Notice that the input contains XML
namespaces.

```xml
<root>
    <h:table xmlns:h="http://www.w3.org/TR/html4/">
      <h:tr>
        <h:td>Apples</h:td>
        <h:td>Bananas</h:td>
      </h:tr>
    </h:table>

    <f:table xmlns:f="https://www.w3schools.com/furniture">
      <f:name>African Coffee Table</f:name>
      <f:width>80</f:width>
      <f:length>120</f:length>
    </f:table>
</root>
```

#### Source

The DataWeave script transforms the XML input payload to the DataWeave (dw) format and MIME type.

```dataweave
%dw 2.0
output application/dw
---
payload
```

#### Output

The output shows how the DataWeave (dw) format represents the XML input. Notice how the namespaces
from the XML are represented.

```dataweave
ns h http://www.w3.org/TR/html4/
ns f https://www.w3schools.com/furniture
---
{
  root: {
      h#table: {
        h#tr: {
          h#td: "Apples",
          h#td: "Bananas"
        }
      },
      f#table: {
        f#name: "African Coffee Table",
        f#width: "80",
        f#length: "120"
      }
  }
}
```

### Example: Create a CDATA Element

This example shows how to use the `CData` type to create a CDATA element in the XML output.

#### Source

The body of the DataWeave script coerces the `String` value to the `CData` type.

```dataweave
%dw 2.0
output application/xml
---
{
    test: "A text <a>" as CData
}
```

#### Output

The output encloses the input `String` value in a CDATA block, which contains the special
characters, `<` and `>`, from the input.

```xml
<?xml version='1.0' encoding='UTF-8'?>
<test><![CDATA[A text <a>]]></test>
```

### Example: Check for CDATA in a `String`

This example indicates whether a given `String` value is CDATA.

#### Input

The XML serves as the input payload to the DataWeave source. Notice that the `test` element contains
a CDATA block.

```xml
<?xml version='1.0' encoding='UTF-8'?>
<test><![CDATA[A text <a>]]></test>
```

#### Source

The DataWeave script uses the `is CData` expression to determine whether the `String` value is
CDATA.

```dataweave
%dw 2.0
output application/json
---
{
    test: payload.test is CDATA
}
```

#### Output

The JSON output contains the value `true`, which indicates tha the input `String` value is CDATA.

```json
{
  "test": true
}
```

### Example: Use the `inlineCloseOn` Writer Property

This example uses the `inlineCloseOn` writer property with the value `none` to act on the key-value
pairs from the input.

#### Source

The DataWeave script transforms the body content to XML. Notice that values of the `emptyElement`
keys are `null`.

```dataweave
%dw 2.0
output application/xml inlineCloseOn="none"
---
{
  someXml: {
    parentElement: {
      emptyElement1: null,
      emptyElement2: null,
      emptyElement3: null
    }
  }
}
```

#### Output

The `emptyElement` elements are empty. They do not contain the value `null`.

```xml
<?xml version='1.0' encoding='UTF-8'?>
<someXml>
  <parentElement>
    <emptyElement1></emptyElement1>
    <emptyElement2></emptyElement2>
    <emptyElement3></emptyElement3>
  </parentElement>
</someXml>
```

### Example: Transforms Repeated JSON Keys to Repeated XML Elements

XML encodes collections using repeated (unbounded) elements. DataWeave represents unbounded elements
by repeating the same key.

This example shows how to convert the repeated keys in a JSON array of objects into repeated XML
elements.

#### Input

The JSON input serves as the payload to the DataWeave source. Notice that the `name` keys in the
array are repeated.

```json
{
  "friends": [{ "name": "Mariano" }, { "name": "Shoki" }, { "name": "Tomo" }, { "name": "Ana" }]
}
```

#### Source

The DataWeave script selects the value of the `friends` key.

```dataweave
%dw 2.0
output application/xml
---
friends: {
    (payload.friends)
}
```

#### Output

The output represents the `name` keys as XML elements.

```xml
<?xml version='1.0' encoding='UTF-8'?>
<friends>
  <name>Mariano</name>
  <name>Shoki</name>
  <name>Tomo</name>
  <name>Ana</name>
</friends>
```

See also,
[Example: Outputting Self-closing XML Tags](https://docs.mulesoft.com/dataweave/2.6/dataweave-cookbook-output-self-closing-xml-tags).

### Example: Transform XML Elements to JSON and Replace Characters

This example iterates over an XML file that contains details of employees, such as the `Id`, `Name`,
and `Address`, and converts the file into JSON format. The DataWeave script uses the `replace`
function to iterate over each `Address` element and replace the characters `-` and `/` with blank
space.

#### Input

The XML input serves as the payload to the DataWeave source. Notice that the `Address` element
contains `-` and `/` characters.

```xml
<?xml version='1.0' encoding='UTF-8'?>
<root>
  <employees>
    <Id>1</Id>
    <Name>Mule</Name>
    <Address>MuleSoft Avenue - 123</Address>
  </employees>
  <employees>
    <Id>2</Id>
    <Name>Max</Name>
    <Address>MuleSoft Avenue-456/5/e</Address>
  </employees>
</root>
```

#### Source

The following DataWeave script iterates over the payload elements and performs a mapping to an
object. The instruction `payload01.Address replace /([\-\,\/])/ with " "` replaces the `-` and `/`
characters with blank spaces.

```dataweave
%dw 2.0
output application/json
---
payload.root.*employees map ((payload01 , indexOfPayload01) ->
  {
     Id: payload01.Id as String,
     Name: payload01.Name as String,
     Address: payload01.Address replace /([\-\,\/])/ with " "
  }
)
```

#### Output

The output represents the transformed XML elements into JSON.

```JSON
[
  {
    "Id": "1",
    "Name": "Mule",
    "Address": "MuleSoft Avenue   123"
  },
  {
    "Id": "2",
    "Name": "Max",
    "Address": "MuleSoft Avenue 456 5 e"
  }
]
```

### Example: Read DTD value

The following DataWeave script transforms the XML input payload that contains a `DocType` value into
JSON. Notice that extracts the value of that doctype directive using the expression
`payload.^docType`.

#### Input

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE cXML SYSTEM "http://xml.cxml.org/schemas/cXML/1.2.014/cXML.dtd">
<cXML xml:lang="en-US" payloadID="1615232861.000506@prd327utl1.int.coupahost.com" timestamp="2021-03-08T11:47:42-08:00">
    <Header>
        <From>
            <Credential domain="NetworkID">
                <Identity>TestIdentity</Identity>
            </Credential>
        </From>
        <To>
            <Credential domain="TEST">
                <Identity>Identity</Identity>
            </Credential>
        </To>
    </Header>
</cXML>
```

#### Source

```dataweave
%dw 2.0
output application/json
---
{
    header: {
        senderId: payload.cXML.Header.From.Credential.Identity,
        receiverId: payload.cXML.Header.To.Credential.Identity,
        docType: payload.^docType
    }
}
```

#### Output

```json
{
  "header": {
    "senderId": "Identity",
    "receiverId": "TestIdentity",
    "docType": {
      "rootName": "cXML",
      "systemId": "http://xml.cxml.org/schemas/cXML/1.2.014/cXML.dtd"
    }
  }
}
```

### Example: Write a DTD Value

This example shows how to use the `docType` metadata to create a `DocType` value in the XML output.

#### Source

```dataweave
%dw 2.0
output application/xml
ns xml http://www.w3.org/XML/1998/namespace

var cXmlObj = {
  cXML @(payloadID: "9949494", xml#lang: "en-US", timestamp: "2002-02-04T18:39:09-08:00"): {
      Header: {
        From: {
          Credential @(domain: "NetworkId"): {
            Identity: "Identity"
          }
        }
    }
  }
} as Object {
    docType: { rootName: "cXML", systemId: "http://xml.cXML.org/schemas/cXML/1.2.014/cXML.dtd" }
}
---
cXmlObj
```

#### Output

```xml
<?xml version='1.0' encoding='UTF-8'?>
<!DOCTYPE cXML SYSTEM "http://xml.cXML.org/schemas/cXML/1.2.014/cXML.dtd">
<cXML payloadID="9949494" xml:lang="en-US" timestamp="2002-02-04T18:39:09-08:00">
  <Header>
    <From>
      <Credential domain="NetworkId">
        <Identity>Identity</Identity>
      </Credential>
    </From>
  </Header>
</cXML>
```

### Example: Transform DTD Value to a String Representation

This example uses [Dtd Module (dw::xml::Dtd)](https://docs.mulesoft.com/dataweave/2.6/dw-dtd) to transform a `DocType` value that includes a
`systemId` to a string representation.

#### Input

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE cXML SYSTEM "http://xml.cxml.org/schemas/cXML/1.2.014/cXML.dtd">
<cXML xml:lang="en-US" payloadID="1615232861.000506@prd327utl1.int.coupahost.com" timestamp="2021-03-08T11:47:42-08:00">
    <Header>
        <From>
            <Credential domain="NetworkID">
                <Identity>Identity</Identity>
            </Credential>
        </From>
        <To>
            <Credential domain="TEST">
                <Identity>Identity</Identity>
            </Credential>
        </To>
    </Header>
</cXML>
```

#### Source

```dataweave
%dw 2.0
output application/json
import * from dw::xml::Dtd
---
docTypeAsString(payload.^docType)
```

#### Output

```JSON
"cXML SYSTEM http://xml.cxml.org/schemas/cXML/1.2.014/cXML.dtd"
```

## Configuration Properties

DataWeave supports the following configuration properties for this format.

### Reader Properties

This format accepts properties that provide instructions for reading input data.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Type</th><th>Default</th><th>Description</th></tr></thead><tbody><tr><td><p><code>collectionPath</code></p></td><td><p><code>String</code></p></td><td><p><code>null</code></p></td><td><div><div><p>Sets the path to the location in the document where the collection is located. Accepts a path expression that identifies the location of the elements to stream.</p></div></div></td></tr><tr><td><p><code>externalEntities</code></p></td><td><p><code>Boolean</code></p></td><td><p><code>false</code></p></td><td><div><div><p>Indicates whether to process external entities. Disabled by default to avoid XML External Entity (XXE) attacks.</p></div><div><p>Valid values are <code>true</code> or <code>false</code>.</p></div></div></td></tr><tr><td><p><code>indexedReader</code></p></td><td><p><code>Boolean</code></p></td><td><p><code>true</code></p></td><td><div><div><p>Uses the indexed reader by default when reaching the threshold. Supports US-ASCII, UTF-8 and ISO-8859-1 encodings only. For other encodings, DataWeave uses the in-memory reader.</p></div><div><p>Valid values are <code>true</code> or <code>false</code>.</p></div></div></td></tr><tr><td><p><code>maxAttributeSize</code></p></td><td><p><code>Number</code></p></td><td><p><code>-1</code></p></td><td><div><div><p>Sets the maximum number of characters accepted in an XML attribute. <em>Available since Mule 4.2.1.</em></p></div></div></td></tr><tr><td><p><code>maxEntityCount</code></p></td><td><p><code>Number</code></p></td><td><p><code>1</code></p></td><td><div><div><p>Sets the maximum number of entity expansions. The limit helps avoid Billion Laughs attacks.</p></div></div></td></tr><tr><td><p><code>nullValueOn</code></p></td><td><p><code>String</code></p></td><td><p><code>'blank'</code></p></td><td><div><div><p>Indicates whether to read an element with empty or blank text as a <code>null</code> value.</p></div><div><p>Valid values are <code>empty</code> or <code>none</code> or <code>blank</code>.</p></div></div></td></tr><tr><td><p><code>optimizeFor</code></p></td><td><p><code>String</code></p></td><td><p><code>'speed'</code></p></td><td><div><div><p>Configures the type of optimization for the XML parser to use.</p></div><div><p>Valid values are <code>speed</code> or <code>memory</code>.</p></div></div></td></tr><tr><td><p><code>streaming</code></p></td><td><p><code>Boolean</code></p></td><td><p><code>false</code></p></td><td><div><div><p>Streams input when set to <code>true</code>. Use only if entries are accessed sequentially. The input must be a top-level array. See the <a href="#example2">streaming example</a>, and see <a href="https://docs.mulesoft.com/dataweave/latest/dataweave-formats#dw_readers_writers">DataWeave Readers</a>.</p></div><div><p>Valid values are <code>true</code> or <code>false</code>.</p></div></div></td></tr><tr><td><p><code>supportDtd</code></p></td><td><p><code>Boolean</code></p></td><td><p><code>false</code></p></td><td><div><div><p>Enable or disable DTD support. Disabling skips (and does not process) internal and external subsets. You can also enable this property by setting the Mule system property <code>com.mulesoft.dw.xml.supportDTD</code>. Note that the default for this property changed from <code>true</code> to <code>false</code> in Mule version 4.3.0-20210601, which includes the June 2021 patch of DataWeave version 2.3.0.</p></div><div><p>Valid values are <code>true</code> or <code>false</code>.</p></div></div></td></tr></tbody></table>

### Writer Properties

This format accepts properties that provide instructions for writing output data.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Type</th><th>Default</th><th>Description</th></tr></thead><tbody><tr><td><p><code>bufferSize</code></p></td><td><p><code>Number</code></p></td><td><p><code>8192</code></p></td><td><div><div><p>Size of the buffer writer, in bytes. The value must be greater than <code>8</code>.</p></div></div></td></tr><tr><td><p><code>defaultNamespace</code></p></td><td><p><code>String</code></p></td><td><p><code>null</code></p></td><td><div><div><p>Specifies the default namespaces of the output XML.</p></div></div></td></tr><tr><td><p><code>deferred</code></p></td><td><p><code>Boolean</code></p></td><td><p><code>false</code></p></td><td><div><div><p>Generates the output as a data stream when set to <code>true</code>, and defers the script’s execution until the generated content is consumed.</p></div><div><p>Valid values are <code>true</code> or <code>false</code>.</p></div></div></td></tr><tr><td><p><code>doubleQuoteInDeclaration</code></p></td><td><p><code>Boolean</code></p></td><td><p><code>false</code></p></td><td><div><div><p>Escapes double quotes in the XML declaration when set to <code>true</code>.</p></div><div><p>Valid values are <code>true</code> or <code>false</code>.</p></div></div></td></tr><tr><td><p><code>encoding</code></p></td><td><p><code>String</code></p></td><td><p><code>null</code></p></td><td><div><div><p>The encoding to use for the output, such as UTF-8.</p></div></div></td></tr><tr><td><p><code>escapeCR</code></p></td><td><p><code>Boolean</code></p></td><td><p><code>false</code></p></td><td><div><div><p>Escapes <code>CR</code> characters when set to <code>true</code>.</p></div><div><p>Valid values are <code>true</code> or <code>false</code>.</p></div></div></td></tr><tr><td><p><code>escapeGT</code></p></td><td><p><code>Boolean</code></p></td><td><p><code>false</code></p></td><td><div><div><p>Escapes '&gt;' characters when set to <code>true</code>.</p></div><div><p>Valid values are <code>true</code> or <code>false</code>.</p></div></div></td></tr><tr><td><p><code>indent</code></p></td><td><p><code>Boolean</code></p></td><td><p><code>true</code></p></td><td><div><div><p>Write indented output for better readability by default, or compress output into a single line when set to <code>false</code>.</p></div><div><p>Valid values are <code>true</code> or <code>false</code>.</p></div></div></td></tr><tr><td><p><code>inlineCloseOn</code></p></td><td><p><code>String</code></p></td><td><p><code>'empty'</code></p></td><td><div><div><p>Write an inline close tag, or explicitly open and close tags when the value is <code>null</code>.</p></div><div><p>Valid values are <code>empty</code> or <code>none</code>.</p></div></div></td></tr><tr><td><p><code>onInvalidChar</code></p></td><td><p><code>String</code></p></td><td><p><code>null</code></p></td><td><div><div><p>Valid values are <code>base64</code> or <code>ignore</code> or <code>none</code>.</p></div></div></td></tr><tr><td><p><code>skipNullOn</code></p></td><td><p><code>String</code></p></td><td><p><code>null</code></p></td><td><div><div><p>Skips <code>null</code> values in the specified data structure. By default, DataWeave does not skip the values.</p></div><div><ul><li><p><code>elements</code> + Ignore and omit <code>null</code> elements inside XML output, for example, with <code>output application/xml skipNullOn="arrays"</code>.</p></li><li><p><code>attributes ` + Ignore and omit `null</code> attributes inside XML, for example, with <code>output application/xml skipNullOn="objects"</code>.</p></li><li><p><code>everywhere</code> + Apply <code>skipNullOn</code> to elements and attributes, for example, <code>output application/xml skipNullOn="everywhere"</code>.</p></li></ul></div><div><p>Valid values are <code>elements</code> or <code>attributes</code> or <code>everywhere</code>.</p></div></div></td></tr><tr><td><p><code>writeDeclaration</code></p></td><td><p><code>Boolean</code></p></td><td><p><code>true</code></p></td><td><div><div><p>Writes the XML header declaration when set to <code>true</code>.</p></div><div><p>Valid values are <code>true</code> or <code>false</code>.</p></div></div></td></tr><tr><td><p><code>writeDeclaredNamespaces</code></p></td><td><p><code>String</code></p></td><td><p><code>null</code></p></td><td><div><div><p>Marks the namespaces to declare in the root element of the XML:</p></div><div><ul><li><p><code>All</code>: Write all declared namespaces in the root element.</p></li><li><p><code>ids:&lt;comma separated namespace id&gt;</code>: Write only the specified namespaces.</p></li><li><p><code>regex:&lt;regex&gt;</code>: Write only the matching namespaces.</p></li></ul></div></div></td></tr><tr><td><p><code>writeNilOnNull</code></p></td><td><p><code>Boolean</code></p></td><td><p><code>false</code></p></td><td><div><div><p>Writes the <code>nil</code> attribute for a <code>null</code> value when this property is set to <code>true</code>.</p></div><div><p>Valid values are <code>true</code> or <code>false</code>.</p></div></div></td></tr></tbody></table>

## Supported MIME Types

This format supports the following MIME types.

<table><colgroup><col></colgroup><thead><tr><th>MIME Type</th></tr></thead><tbody><tr><td><p><code>*/xml</code></p></td></tr><tr><td><p><code><strong>/</strong>+xml</code></p></td></tr></tbody></table>
