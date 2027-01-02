---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b796029743245bd072bf7ac03c566efb2b7bf4d879607b52803541eb90b00ccf
title: Use Anypoint Studio to Configure X12 EDI Connector 3.1
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/x12-edi-connector/latest/x12-edi-connector-studio.md
canonical_url: https://docs.mulesoft.com/x12-edi-connector/latest/x12-edi-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3be216631e646cf93e147d25f80ee4e0a43da6d9a5f09835865889d238551d0e
description: MuleSoft Documentation Site
products:
  - X12 EDI Connector
release: "3.1"
latest: true
---
---
product: X12 EDI Connector
version: 3.1
is-latest-version: true
---

# Use Anypoint Studio to Configure X12 EDI Connector 3.1

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure an input source for the connector’s flow](#configure-input-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

6.  [Configure the other connector fields](#configure-other-fields).

You must change the default Anypoint configuration to use X12 Connector 2.x.

## Increasing Anypoint Studio 7.x Memory

If more than the standard memory configuration is required to use Anypoint Studio 7.x with X12
Connector 3.x, then you’ll need to change the memory setting for Studio.

Set the Anypoint Studio memory to 4 GB, as this is sufficient for the most common uses of this
connector.

1.  Edit the `Anypoint.ini` file in the Anypoint Studio installation directory and change the two
    lines starting with `-Xms` and `-Xmx` to:

```text
-Xms4096m
-Xmx4096m
```

If you are new to configuring connectors in Studio, see
[Use Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio). If,
after reading this topic, you need additional information about the connector fields, see the
[X12 EDI Reference](https://docs.mulesoft.com/x12-edi-connector/latest/x12-edi-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the connector:

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add X12 EDI (X12 Connector) to your Mule project to automatically populate the XML code with the
connector’s namespace and schema location and add the required dependencies to the project’s
`pom.xml` file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In **Add Modules to Project**, type `X12 EDI` in the search field.

3.  Click X12 Connector in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. Configure this source for use with X12
EDI Connector:

- HTTP Listener  
  Initiates a flow each time it receives a request on the configured host and port.

For example, to configure an HTTP Listener source, follow these steps:

1.  In the **Mule Palette** view, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (**+**) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of the HTTP Listener source in the app.

6.  On the **General** tab, specify connection information for the connector.

7.  On the **TLS** tab, optionally specify the TLS information for the connector.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specified server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you are specifying an action for that connector to
perform.

To add an operation for X12 EDI Connector, follow these steps:

1.  In the **Mule Palette** view, select **X12 EDI** and then select the desired operation.

2.  Drag the operation onto the Studio canvas to the right of the input source.

## Configure a Global Element for the Connector

When you configure a connector, configure a global element that all instances of that connector in
the app can use. Configuring a global element requires you to provide the authentication credentials
that the connector requires to access the target X12 EDI system.

To configure the global element for X12 EDI (X12 EDI Connector), follow these steps:

1.  Select the name of the connector in the Studio canvas.

2.  In the configuration screen for the operation, click the plus sign (**+**) next to the
    **Connector configuration** field to access the global element configuration fields.

You can reference a configuration file that contains ANT-style property placeholders (recommended),
or you can enter your authorization credentials in the global configuration properties.

For information about the benefits of using property placeholders and how to configure them, see
[Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors).

1.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

2.  Click **Test Connection** to confirm that Mule can connect with the specified server.

3.  Click **OK**.

## Configure Additional Connector Fields

After you configure a global element for X12 EDI (X12 EDI Connector), configure the other required
fields for the connector.

### General Tab

Use the **General** tab to configure settings for reading and writing X12 messages.

> [!NOTE] To use the Functional Acknowledgment schema type (997 or 999), it must match the
> **Generate 999 Functional Acknowledgments** setting on the **Parser** tab (`false` for 997, `true`
> for 999).

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p>Form and validation</p></td><td><p>X12 form and validation (standard X12, HIPAA SNIP Type 1, or HIPAA SNIP Type 2)</p></td></tr><tr><td><p>Schema definitions</p></td><td><p>Manually create or edit the list of schema definitions for the message structures to use. They all need to use the same form (either X12 or HIPAA).</p></td></tr><tr><td><p>Character encoding</p></td><td><p>X12 character encoding, used for both send and receive messages</p></td></tr><tr><td><p>Character set</p></td><td><p>X12 character set allowed in string data (BASIC, EXTENDED, or UNRESTRICTED)</p></td></tr><tr><td><p>Substitution character</p></td><td><p>String substitution character, used to replace invalid characters in string data</p></td></tr><tr><td><p>Version identifier suffix</p></td><td><p>Version identifier code suffix, specifying a value appended to the base schema version in the GS08 Version / Release / Industry Identifier Code field</p></td></tr></tbody></table>

### Identity Tab

Use the **Identity** tab to configure the Interchange Control Header (ISA) and Functional Group
Header (GS) identifier values for you and your trading partner in X12 Connector configuration. If
configured, the values are verified when reading an input message and used as defaults when writing
an output message (if no output data value is specified).

Set values for:

- Interchange ID qualifier and Interchange ID for your Mule application and partner

- Application Code for Mule and partner

The Mule values specify the Receiver fields (ISA07/ISA08, GS03) in a receive message and populate
the Sender fields (ISA05/ISA06, GS02) fields in a send message.

### Parser Tab

Set the following options to control parser validation of receive messages. Changing these options
from the default setting of true interferes with HIPAA SNIP Type 1 and Type 2 validation of
messages. Use these options with standard X12 data, not with HIPAA.

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p>Enforce length limits</p></td><td><p>Enforce minimum and maximum lengths for receive values</p></td></tr><tr><td><p>Truncate values exceeding the length limits</p></td><td><p>Truncate receive values that exceed the maximum length instead of reporting an error. Applies only when length limits aren’t enforced.</p></td></tr><tr><td><p>Enforce character set</p></td><td><p>Enforce allowed character set</p></td></tr><tr><td><p>Enforce value repeats</p></td><td><p>Enforce repetition count limits for receive values</p></td></tr><tr><td><p>Allow unknown segments</p></td><td><p>Allow unknown segments in a transaction set</p></td></tr><tr><td><p>Enforce segment order</p></td><td><p>Enforce segment order in a transaction set</p></td></tr><tr><td><p>Allow unused segments</p></td><td><p>Allow segments marked as Unused in a transaction set</p></td></tr><tr><td><p>Enforce segment repeats</p></td><td><p>Enforce segment repetition count limits in a transaction set</p></td></tr><tr><td><p>Require unique interchanges</p></td><td><p>Require unique ISA Interchange Control Numbers (ISA13)</p></td></tr><tr><td><p>Require unique groups</p></td><td><p>Enforce globally unique Group Control Numbers (GS06) for received functional groups</p></td></tr><tr><td><p>Require unique transactions</p></td><td><p>Enforce globally unique Transaction Set Control Numbers (ST02) for received transaction sets</p></td></tr><tr><td><p>Require unique transactions in group</p></td><td><p>Enforce unique Transaction Set Control Numbers (ST02) within each received functional group</p></td></tr><tr><td><p>Store time-to-live</p></td><td><p>Set the minimum number of days to store interchange, group, and transaction set numbers for checking uniqueness</p></td></tr><tr><td><p>Acknowledge every transaction</p></td><td><p>Include a separate AK2/AK5 (997) or AK2/IK5 (999) acknowledgment for every received transaction set. Instead of using implicit acknowledgments for transaction sets without errors</p></td></tr><tr><td><p>Generate 999 acknowledgments</p></td><td><p>Generate 999 Implementation Acknowledgments, rather than the 997 Functional Acknowledgments default. The support for 999 Implementation Acknowledgments does not include CTX segment generation.</p></td></tr><tr><td><p>Report segment details</p></td><td><p>Report segment error details to sender in the generated 997 or 999 acknowledgments</p></td></tr><tr><td><p>Include Acknowledgment schema</p></td><td><p>Automatically include a standard 997 or 999 schema that matches the generated acknowledgment in the configuration for received messages</p></td></tr><tr><td><p>Set acknowledgment schema by inbound message</p></td><td><p>Select the acknowledgment schema based on the inbound message instead of using a single configured schema</p></td></tr><tr><td><p>Acknowledgment schema path</p></td><td><p>Set the path to a Functional Acknowledgment schema to be used for generated acknowledgments such as <code>/hipaa/005010X231A1/999.esl</code>, that uses the standard HIPAA 005010X231A1 acknowledgment. The schema type included in the path must match the Generate 999 Functional Acknowledgments setting (<code>false</code> for 997, <code>true</code> for 999). If you do not set the path, the parser uses a hardcoded X12 997 or 999 schema, as appropriate.</p></td></tr><tr><td><p>Enforce conditional rules</p></td><td><p>Enforce conditional rules for receive values</p></td></tr><tr><td><p>Enforce code set validations</p></td><td><p>Enforce validation of receive values against the code sets defined in the schema</p></td></tr><tr><td><p>Report non-fatal errors in acknowledgments</p></td><td><p>Include non-fatal errors in the generated 997 or 999 acknowledgments</p></td></tr><tr><td><p>Include trailer segment details</p></td><td><p>Include trailer segment details in the generated acknowledgments</p></td></tr><tr><td><p>Include ignored segments</p></td><td><p>Include segments ignored by the parser in the generated acknowledgments</p></td></tr><tr><td><p>Fill IK301 segment id when empty</p></td><td><p>Populate the IK301 segment ID code in generated 999 acknowledgments when it is empty</p></td></tr></tbody></table>

### Writer Tab

Writer options let you specify the separator characters used when writing messages.

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p>Data element separator</p></td><td><p>Specify characters when writing messages</p></td></tr><tr><td><p>Component element separator</p></td><td><p>Specify characters when writing messages</p></td></tr><tr><td><p>Repetition separator</p></td><td><p>Specify characters when writing messages</p></td></tr><tr><td><p>Segment terminator</p></td><td><p>Specify characters when writing messages</p></td></tr><tr><td><p>Segment line ending</p></td><td><p>Line ending written between segments, used to make the output more readable</p></td></tr><tr><td><p>Use segment line ending in last line</p></td><td><p>Whether to also write the segment line ending after the last segment</p></td></tr><tr><td><p>Unique group numbers</p></td><td><p>Whether to generate unique GS group control numbers across interchanges</p></td></tr><tr><td><p>Unique transaction numbers</p></td><td><p>Whether to generate unique ST transaction set control numbers across groups and interchanges</p></td></tr><tr><td><p>Implementation reference</p></td><td><p>An implementation convention reference (ST03) value</p></td></tr><tr><td><p>Initial interchange number</p></td><td><p>The starting interchange control number. Only used when no current value is found in the object store</p></td></tr><tr><td><p>Initial group number</p></td><td><p>The starting group control number. Only used when no current value is found in the object store</p></td></tr><tr><td><p>Initial transaction number</p></td><td><p>The starting transaction set control number. Only used when no current value is found in the object store</p></td></tr><tr><td><p>Request acknowledgments</p></td><td><p>Whether to request interchange acknowledgments (ISA14)</p></td></tr><tr><td><p>Default usage indicator</p></td><td><p>The default interchange usage indicator (ISA15). Used when no value is present in the message data</p></td></tr><tr><td><p>Use supplied values</p></td><td><p>Whether to use supplied values for control segment information (control numbers, in particular). The default behavior is to always generate control numbers when writing. This option enables use of selected values.</p></td></tr><tr><td><p>Output mime type</p></td><td><p>Whether to use the default output MIME type <code>application/plain</code>, or the X12-specific alternative <code>application/edi-x12</code>.</p></td></tr><tr><td><p>Enforce length limits</p></td><td><p>Whether to enforce length limits on input data</p></td></tr><tr><td><p>Truncate values exceeding the length limits</p></td><td><p>Whether to truncate output values that exceed the maximum length instead of reporting an error</p></td></tr><tr><td><p>Enforce conditional rules</p></td><td><p>Whether to enforce conditional rules on input data. The default is to ignore conditional rules</p></td></tr><tr><td><p>Interchange number key</p></td><td><p>The key-value pair of the interchange control key and interchange control number</p></td></tr><tr><td><p>Group number key</p></td><td><p>The key-value pair of group control key and group control number</p></td></tr><tr><td><p>Transaction number key</p></td><td><p>The key-value pair of the transaction control key and transaction control number</p></td></tr><tr><td><p>Enforce code set validations</p></td><td><p>Whether to enforce code set validations on input data</p></td></tr><tr><td><p>Interchange control version</p></td><td><p>The interchange control version number (ISA12) to write in the interchange header</p></td></tr></tbody></table>

## Next Step

After you configure a global element and connection information, configure the other fields for the
connector. See [Additional Configuration Information](https://docs.mulesoft.com/x12-edi-connector/latest/x12-edi-connector-config-topics) for more
configuration steps.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
