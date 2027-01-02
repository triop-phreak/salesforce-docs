---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 016ccd9766cde31f02a6445e4fd9ac06d4b96e8d1dbcfae905e88ffbe3352874
title: RosettaNet Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rosettanet-connector/3.1/index.md
canonical_url: https://docs.mulesoft.com/rosettanet-connector/3.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ae99c981e6cffd77ac8bc50d909c3e4553b16952f4e7e5785d0baaf040db0d17
description: MuleSoft Documentation Site
products:
  - RosettaNet Connector
release: "3.1"
latest: false
---
---
product: RosettaNet Connector
version: 3.1
---

# RosettaNet Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category: Premium

The RosettaNet connector provides B2B functionality using the RosettaNet Information Framework
(RNIF) for the information exchange of Rosetta Partner Interface Process (PIP) messages.

The RosettaNet Connector supports RNIF 2.00.01.

The following PIPs are supported:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>PIP</th><th>Version</th><th>Purpose</th></tr></thead><tbody><tr><td><p><strong>0A1</strong></p></td><td><div><div><p>v02.00</p></div></div></td><td><div><div><p>Notification of Failure</p></div></div></td></tr><tr><td><p><strong>3A4</strong></p></td><td><div><div><p>3A4MG1 v02.02, 3A4MG2 v02.02, V11.10</p></div></div></td><td><div><div><p>Request Purchase Order</p></div></div></td></tr><tr><td><p><strong>3A6</strong></p></td><td><div><div><p>3A6MG1 v02.00, v02.02, v02.03, v11.00</p></div></div></td><td><div><div><p>Distribute Order Status</p></div></div></td></tr><tr><td><p><strong>3B2</strong></p></td><td><div><div><p>3B2MG1 v01.00, v11.00</p></div></div></td><td><div><div><p>Notify of Advance Shipment</p></div></div></td></tr><tr><td><p><strong>3C3</strong></p></td><td><div><div><p>3C3MG1 v01.00, v01.11, V11.00</p></div></div></td><td><div><div><p>Notify of Invoice</p></div></div></td></tr></tbody></table>

The RosettaNet Connector always uses PIP 0A1 v02.00 for all Failure Notification messages.

**Note:** Example files are available for download as described in [See Also](#see-also).

## Before You Begin

This document assumes that you are familiar with RosettaNet, Mule, Anypoint Connectors, Anypoint
Studio, Mule flows, and Mule Global Elements.

See the
[RosettaNet Release Notes](https://docs.mulesoft.com/release-notes/connector/rosettanet-connector-release-notes-mule-4)
for compatibility information.

To use the RosettaNet connector in a production environment, you must have purchased a MuleSoft
license for Anypoint B2B.

## What’s New in this Connector

RosettaNet connector 3.x for Mule 4 makes several changes to the configuration and handling over
what was implemented by RosettaNet connector 2.x:

- Configure external libraries for security modes (non-FIPS, FIPS 140-2, and FIPS 140-3).

- Supports PIPs that have only XSD definitions (without DTDs).

- Allow compression of Service-Content part of S/MIME messages.

- Allow configuration of content transfer encoding for S/MIME messages.

## Install this Connector in Anypoint Studio 7

1.  In Studio, create a Mule Project.

2.  Click the Exchange **(X)** icon in the Studio task bar.

3.  In Exchange, click **Login** and supply your Anypoint Platform username and password.

4.  In Exchange, select **All assets** and search for "RosettaNet".

5.  Select RosettaNet, click **Add to project**.

6.  Follow the prompts to install the connector.

## Create a Mule Project in Anypoint Studio 7

After you install the connector you can start using the connector. The first step is to create HTTP
Listener and Request definitions for the Mule and partner endpoints used for your message exchanges.

1.  Click the Global Elements tab at the base of the canvas, and click **Create**.

2.  Under Connector Configuration, find and select HTTP Listener config, and click **OK**.

3.  In the configuration definition, enter the **Host** and **Port** to be used for receiving action
    and/or signal messages from the trading partner, then click **OK**.

4.  From the Global Elements tab, again click **Create**.

5.  Under **Connector Configuration**, find and select HTTP Request configuration, and click **OK**.

6.  In the configuration definition, enter the Host and Port to be used for sending action and/or
    signal messages to the trading partner, then click **OK**.

7.  Click the **Global Elements** tab at the base of the canvas, and click **Create**.

8.  Under **Connector Configuration**, find and select **RosettaNet Config**, and click **OK**.

9.  Fill in the references to the Global HTTP Listener and Global HTTP Request definitions you’ve
    created, along with the endpoint paths, self/partner identification information, and PIP role
    and definition path (for the standard PIP definitions provided use paths of the form
    `/{pipId}/{version}.xml`, such as `/PIP3A4/V02_02.xml`).

10. If your PIP definition uses signed messages, you also need to configure the `Keystore path` and
    `Keystore access password` values, and if you’re sending signed messages you also need the
    `Signing key password`.

11. Click **OK** to save the global connector configurations.

12. Return to the **Message Flow** tab in Studio.

13. Drag RosettaNet components into your flows, selecting the configuration to be used for each
    component.

### Connector Components

The RosettaNet connector provides three components for use in your app flows:

- Action Source - Source for processing action messages received from your partner.

- Action Sender - Sender for action messages to be transmitted to your partner.

- Acknowledge Source - Source for processing the completions (whether successful deliveries,
  exceptions, or failures) of action messages you’ve sent to your partner.

## Configuration Details

![General tab properties](/mulesoft/current/en-us/rosettanet-connector/3.1/_images/rosettanet-buyer-config.png)

All configuration properties used by the RosettaNet connector are in the Studio General tab:

<table><colgroup><col> <col></colgroup><thead><tr><th>Configuration Property</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Global HTTP Listener</strong></p></td><td><div><div><p>Name of the HTTP Listener configuration to be used for receiving messages from the partner.</p></div></div></td></tr><tr><td><p><strong>Service Endpoint Path</strong></p></td><td><div><div><p>Path relative to the HTTP Listener configuration (allowing the same HTTP Listener to be used with different paths for different partners, if desired).</p></div></div></td></tr><tr><td><p><strong>Global HTTP Request</strong></p></td><td><div><div><p>Name of the HTTP Request configuration to be used for sending messages to the partner.</p></div></div></td></tr><tr><td><p><strong>Request Endpoint Path</strong></p></td><td><div><div><p>Path relative to the HTTP Request configuration (allowing the same HTTP Request to be used with different paths, if desired).</p></div></div></td></tr><tr><td><p><strong>Require secure transport</strong></p></td><td><div><div><p>When HTTPS is active, the system verifies its usage and records the <strong>isSecureTransportRequired</strong> field in the <code>DeliveryHeader</code> as <strong>Yes</strong>. An error is generated for any insecure channels detected during messaging between partners.</p></div></div></td></tr><tr><td><p><strong>Keystore path</strong></p></td><td><div><div><p>Absolute file path or classpath relative to the project <code>/src/main/resources</code> directory for the keystore used for validating and/or signing messages (required when sending or receiving signed messages).</p></div></div></td></tr><tr><td><p><strong>Keystore access password</strong></p></td><td><div><div><p>Password used to protect the keystore (required when sending or receiving signed messages).</p></div></div></td></tr><tr><td><p><strong>Signing key password</strong></p></td><td><div><div><p>Password used to access the private signing key within the keystore (required when sending signed messages).</p></div></div></td></tr><tr><td><p><strong>Force message signing</strong></p></td><td><div><div><p>Optional override to force the use of signed messages even when not required by the PIP definition. Leave this value empty to the PIP definition for signing messages, set to <code>NEVER</code> to never sign any messages, or set to <code>ALWAYS</code> to always sign messages.</p></div></div></td></tr><tr><td><p><strong>Signing algorithm</strong></p></td><td><div><div><p>Algorithm to sign S/MIME messages. Select one:</p></div><div><ul><li><p>SHA1</p></li><li><p>SHA256</p></li></ul></div></div></td></tr><tr><td><p><strong>Content transfer encoding</strong></p></td><td><div><div><p>Encoding format to use when parts are transmitted, one of:</p></div><div><ul><li><p>BASE64</p></li><li><p>BINARY</p></li><li><p>QUOTED_PRINTABLE</p></li></ul></div></div></td></tr><tr><td><p><strong>Service-Content Compression</strong></p></td><td><div><div><p>Algorithm to compress the service-content part of an S/MIME message. Select one:</p></div><div><ul><li><p>GZIP</p></li><li><p>ZLIB</p></li><li><p>NONE</p></li></ul></div></div></td></tr><tr><td><p><strong>Global usage code</strong></p></td><td><div><div><p>Mode to run the connector, one of:</p></div><div><ul><li><p>Production</p></li><li><p>Test</p></li><li><p>Unchecked</p></li></ul></div></div></td></tr><tr><td><p><strong>Object store reference</strong></p></td><td><div><div><p>Optional reference to an object store definition to be used for storing messages awaiting acknowledgment. If not set, the connector always uses the default persistent object store to retain sent messages waiting for acknowledgments or retries. If set, the connector uses the referenced object store configuration instead.</p></div></div></td></tr><tr><td><p><strong>Mule DUNS identifier</strong></p></td><td><div><div><p>Dun &amp; Bradstreet Universal Numbering System (DUNS) ID for this organization.</p></div></div></td></tr><tr><td><p><strong>Mule location identifier</strong></p></td><td><div><div><p>Location ID of this organization. If specified, this is included in all messages sent and must be present in all messages received. If not specified, any value present in received messages will be accepted and ignored. Using the location ID also changes the alias used for your key pair in the keystore.</p></div></div></td></tr><tr><td><p><strong>Partner DUNS identifier</strong></p></td><td><div><div><p>Dun &amp; Bradstreet Universal Numbering System (DUNS) ID for your trading partner organization.</p></div></div></td></tr><tr><td><p><strong>Partner location identifier</strong></p></td><td><div><div><p>Expected location ID for partner organization. If specified, this will be included in all messages sent and must be present in all messages received. If not specified, any value present in received messages is accepted and ignored. Using the location ID also changes the alias used the partner certificate in the keystore.</p></div></div></td></tr><tr><td><p><strong>Role in PIP</strong></p></td><td><div><div><p>Role in Partner Interface Process (PIP) usage, one of:</p></div><div><ul><li><p>INITIATOR</p></li><li><p>RESPONDER</p></li></ul></div></div></td></tr><tr><td><p><strong>PIP definition path</strong></p></td><td><div><div><p>Absolute file path or classpath relative to the project <code>/src/main/resources</code> directory for the PIP definition XML file. For one of the standard PIP definitions included in the distribution this takes the form <code>/{pipId}/{version}.xml</code>, such as <code>/PIP3A4/V02_02.xml</code>.</p></div></div></td></tr></tbody></table>

### Configuration Options in XML

All values listed in the Studio configuration can be set directly in XML:

<table><colgroup><col> <col></colgroup><thead><tr><th>XML value</th><th>Studio option</th></tr></thead><tbody><tr><td><p>globalUsageCode</p></td><td><p>Global usage code</p></td></tr><tr><td><p>keystorePass</p></td><td><p>Keystore access password</p></td></tr><tr><td><p>keystorePath</p></td><td><p>Keystore path</p></td></tr><tr><td><p>listenerConfigName</p></td><td><p>Global HTTP Listener</p></td></tr><tr><td><p>objectStore</p></td><td><p>Object store reference</p></td></tr><tr><td><p>partnerBusinessIdentifier</p></td><td><p>Partner DUNS identifier</p></td></tr><tr><td><p>partnerLocationId</p></td><td><p>Partner location identifier</p></td></tr><tr><td><p>pipFile</p></td><td><p>PIP definition path</p></td></tr><tr><td><p>pipRole</p></td><td><p>Role in PIP</p></td></tr><tr><td><p>privatePass</p></td><td><p>Signing key password</p></td></tr><tr><td><p>requestPath</p></td><td><p>Request Endpoint Path</p></td></tr><tr><td><p>requesterConfigName</p></td><td><p>Global HTTP Request</p></td></tr><tr><td><p>selfBusinessIdentifier</p></td><td><p>Mule DUNS identifier</p></td></tr><tr><td><p>selfLocationId</p></td><td><p>Mule location identifier</p></td></tr><tr><td><p>servicePath</p></td><td><p>Service Endpoint Path</p></td></tr><tr><td><p>signingOverride</p></td><td><p>Force message signing</p></td></tr><tr><td><p>signingAlgorithm</p></td><td><p>Signing algorithm</p></td></tr><tr><td><p>isSecureTransportRequired</p></td><td><p>Require secure transport (HTTPS)</p></td></tr><tr><td><p>contentTransferEncoding</p></td><td><p>Content transfer encoding</p></td></tr><tr><td><p>serviceContentCompression</p></td><td><p>Service-Content compression</p></td></tr></tbody></table>

## Object Store

The default object store uses the Mule default persistent object store, which means that sent
messages may accumulate if not acknowledged, and which may cause retransmissions when you try
running again.

You can use the following to define a transient object store for testing and debugging, and
reference the object store by name from your RosettaNet configuration.

```xml
<mule xmlns:os="http://www.mulesoft.org/schema/mule/os" ...
  http://www.mulesoft.org/schema/mule/os http://www.mulesoft.org/schema/mule/os/current/mule-os.xsd" ...>
  ...
  <os:object-store name="transientStore" persistent="false"/>
  ...
  <rosetta:config name="PO_InitiatorConfig_Buyer" ...
    objectStore="transientStore"/>
```

When using a persistent object store unacknowledged messages are retained across restarts of the
Mule app and are automatically retransmitted when the app restarts (assuming the timeout has
expired). All messages are deleted from the object store if the number of retransmissions specified
in the PIP definition occurs without an acknowledgment, or after three days time. You can also force
unacknowledged messages to be discarded when the Mule app is started by setting the system property:

`com.mulesoft.connectors.rosettanet.extension.internal.delivery.DeliveryManager.deleteStore=true`

## Customize a PIP

Customizing a PIP allows two types of changes to the PIP configuration:

- Parameters: Change settings within a PIP version’s XML file.

- Advanced: Create a custom DTD from which you create an XSD file.

For both paths, put the new or changed files in a directory in your Studio project’s
src/main/resources folder.

You can used the supplied PIP configurations as a starting point. These are distributed inside the
mule-rosettanet-extension-2.0.0-mule-plugin.jar, which is downloaded by Studio and added to your
project under the `/target/repository/com/mulesoft/connectors/mule-rosettanet-extension` directory
and can also be found in the standard MuleSoft enterprise Maven repositories (under group ID
com.mulesoft.connectors). Each PIP configuration is in a separate directory (such as `PIP3A4`)
inside the jar. You can copy a PIP directory out of this jar and edit the contents to match your
specific needs.

Inside the PIP configuration directory you’ll find an XML file giving the parameters for a
particular version of the PIP (such as `V02_02.xml`). This XML file gives all the details of retry
counts, times to acknowledge, and signing requirements for the action(s) defined by the PIP. This
file also references DTD and/or XSD definitions for the actual action messages (for PIP’s that only
have DTD, a XSD file is also needed; the XSD is used to provide DataSense information inside Mule).

Copy the base PIP definition directory out of the jar and into your Studio project’s
src/main/resources folder, changing the name of the copied directory to indicate your customization
(such as `PIP3A4-custom`). Then make your desired changes and use the modified PIP directory name in
your RosettaNet Connector configuration (as the `pipFile` value).

## Keystores

RosettaNet uses X.509 certificates to authenticate messages. RosettaNet connector currently only
supports storing certificates (and the private keys used for signing) in JKS-format keystores. You
can use various tools such as Portecle for working with keystores and creating keys and
certificates.

Keystore aliases have the form: `{Partner/Self Business Identifier}[:{Partner/Self Location ID}]`

The curly braces surround values and the square brackets show the optional part that is used only
when the Location ID is defined.

### Dig Deeper

If you’re interested in seeing the details of the RosettaNet protocol exchanges you can turn on
`TRACE` logging in the `/src/main/resources/log4j2.xml` logging configuration files, adding a line
like:

```xml
<Loggers>
    ...
    <AsyncLogger name="com.mulesoft.connectors.rosettanet.extension" level="TRACE"/>
    ...
</Loggers>
```

## See Also

- [RosettaNet Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/rosettanet-connector-release-notes-mule-4)

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

Example Files:

- [sample-purchase-order-request-content.xml](https://s3-us-west-2.amazonaws.com/mulesoft-sites-vendorcontent/public-assets/sample-purchase-order-request-content.xml)

- [sample-purchase-order-confirmation-content.xml](https://s3-us-west-2.amazonaws.com/mulesoft-sites-vendorcontent/public-assets/sample-purchase-order-confirmation-content.xml)

- [partner1.jks](https://s3-us-west-2.amazonaws.com/mulesoft-sites-vendorcontent/public-assets/partner1.jks)

- [partner2.jks](https://s3-us-west-2.amazonaws.com/mulesoft-sites-vendorcontent/public-assets/partner2.jks)

- [rosetta-buyer.jar](https://s3-us-west-2.amazonaws.com/mulesoft-sites-vendorcontent/public-assets/rosetta-buyer.jar)

- [rosetta-seller.jar](https://s3-us-west-2.amazonaws.com/mulesoft-sites-vendorcontent/public-assets/rosetta-seller.jar)
