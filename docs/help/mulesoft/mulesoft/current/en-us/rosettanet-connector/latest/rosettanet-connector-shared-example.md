---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b1b4cd727bf98db993c90d4b5019b633525dc67df198d406f69eb548c7f14029
title: RosettaNet Connector Listener Mode - Shared - Example
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rosettanet-connector/latest/rosettanet-connector-shared-example.md
canonical_url: https://docs.mulesoft.com/rosettanet-connector/latest/rosettanet-connector-shared-example
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9980d2d91b092f3781dd669b403c56b12d5f0a77e7d0cef45531e8e93fcd35ad
description: MuleSoft Documentation Site
products:
  - RosettaNet Connector
release: "3.2"
latest: true
---
# RosettaNet Connector Listener Mode - Shared - Example

This example uses two Mule applications. Three Buyers send purchase orders to one Seller. The Seller receives those purchase orders through one RosettaNet configuration in `SHARED` listener mode.

- `demo-multiple-buyers` hosts Buyer A, Buyer B, and Buyer C.
- `demo-shared-mode-seller` hosts the shared Seller hub.

The shared configuration is inbound-only. Every **Send action** in this example uses a `DEDICATED` listener mode configuration.

## [](#configure-external-libraries)Configure a Global Element for External Libraries

Mule applications using RosettaNet Connector must contain only one global element configuration to provide the external libraries required for the selected security mode.

To configure the global element for RosettaNet Connector and add external libraries, follow these steps:

1. In Anypoint Studio, open the Mule project.
2. Click **Global Elements**, then click **Create**.
3. Search for and select **RosettaNet External Libs - Non FIPS**.
4. Click **Configure** > **Add recommended libraries**.
5. Click **OK** to add the required dependencies and shared libraries to the application `pom.xml` file.

For other security modes, see [Configure External Libraries](https://docs.mulesoft.com/rosettanet-connector/latest/rosettanet-connector-upgrade-migrate#configure-external-libraries).

## [](#buyer-app)Buyer App

Each Buyer uses `DEDICATED` listener mode configurations. One sends the Purchase Order request and receives its receipt acknowledgment. A second receives the Purchase Order Confirmation and automatically returns its receipt acknowledgment to the Seller.

The Buyer app performs the following actions:

1. Receives a purchase order document through one of the Buyer API endpoints.
2. Uses a dedicated initiator configuration to send the Purchase Order request to the Seller shared listener.
3. Receives the receipt acknowledgment for the outbound purchase order and reports its completion through the matching **Completion source**.
4. Receives the Purchase Order Confirmation through a dedicated initiator configuration and **Action source**.
5. Automatically sends the Purchase Order Confirmation receipt acknowledgment to the Seller’s matching dedicated confirmation configuration.

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The demonstration certificate aliases use the location identifiers <code>partnera</code>, <code>partnerb</code>, and <code>partnerc</code>. These are protocol identifiers only; the applications, flows, and endpoints refer to Buyer A, Buyer B, and Buyer C.</td></tr></tbody></table>

### [](#configure-the-buyer-http-global-elements)Configure the Buyer HTTP Global Elements

Configure one HTTPS listener for each Buyer and one HTTPS request configuration for the Seller:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Buyer A</th>
<th class="tableblock halign-left valign-top">Buyer B</th>
<th class="tableblock halign-left valign-top">Buyer C</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global HTTP Listener</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-a-listener</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-b-listener</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-c-listener</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Host</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.0.0.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.0.0.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.0.0.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8490</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8491</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8492</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS key store path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/partner-a-https.jks</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/partner-b-https.jks</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/partner-c-https.jks</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS key store password</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS key alias</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>demo-partner-a-https</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>demo-partner-b-https</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>demo-partner-c-https</code></p></td>
</tr>
</tbody>
</table>

Configure `buyers-api-listener` with host `0.0.0.0` and port `8083`. Configure `buyer-to-seller-request` with these values:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Value</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global HTTP Request</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-to-seller-request</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Host</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Trust store path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/hub-https-truststore.jks</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Trust store password</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Trust store type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jks</p></td>
</tr>
</tbody>
</table>

### [](#add-the-purchase-order-initiator-configurations)Add the Purchase Order Initiator Configurations

Create one dedicated initiator configuration per Buyer. Use it in the corresponding **Send action** and **Completion source** flow.

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Buyer A</th>
<th class="tableblock halign-left valign-top">Buyer B</th>
<th class="tableblock halign-left valign-top">Buyer C</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-a-purchase-order-initiator-config</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-b-purchase-order-initiator-config</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-c-purchase-order-initiator-config</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global HTTP Listener</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-a-listener</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-b-listener</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-c-listener</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Endpoint Path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/buyers/a/purchase-order-signals</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/buyers/b/purchase-order-signals</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/buyers/c/purchase-order-signals</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global HTTP Request</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-to-seller-request</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-to-seller-request</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-to-seller-request</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Request Endpoint Path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/seller/purchase-orders</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/seller/purchase-orders</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/seller/purchase-orders</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore access password</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Signing key password</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global usage code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Production</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Production</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Production</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule DUNS identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">111111111</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">222222222</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">333333333</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule location identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">partnera</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">partnerb</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">partnerc</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner DUNS identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">999999999</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">999999999</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">999999999</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner location identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">hub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">hub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">hub</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Role in PIP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">INITIATOR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">INITIATOR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">INITIATOR</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Listener mode</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DEDICATED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DEDICATED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DEDICATED</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Signing override</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NEVER</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NEVER</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NEVER</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PIP definition path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/PIP3A4/V02_02.xml</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/PIP3A4/V02_02.xml</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/PIP3A4/V02_02.xml</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/partner-a.jks</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/partner-b.jks</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/partner-c.jks</code></p></td>
</tr>
</tbody>
</table>

### [](#add-the-confirmation-receiver-configurations)Add the Confirmation Receiver Configurations

Create a second dedicated initiator configuration per Buyer. Its **Action source** receives the responder action, Purchase Order Confirmation. The connector sends the receipt acknowledgment using this configuration’s requester configuration and request endpoint path.

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Buyer A</th>
<th class="tableblock halign-left valign-top">Buyer B</th>
<th class="tableblock halign-left valign-top">Buyer C</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-a-confirmation-receiver-config</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-b-confirmation-receiver-config</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-c-confirmation-receiver-config</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global HTTP Listener</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-a-listener</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-b-listener</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-c-listener</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Endpoint Path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/buyers/a/purchase-order-confirmations</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/buyers/b/purchase-order-confirmations</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/buyers/c/purchase-order-confirmations</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global HTTP Request</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-to-seller-request</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-to-seller-request</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>buyer-to-seller-request</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Request Endpoint Path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/seller/buyer-a-confirmation-signals</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/seller/buyer-b-confirmation-signals</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/seller/buyer-c-confirmation-signals</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/partner-a.jks</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/partner-b.jks</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/partner-c.jks</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore access password</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Signing key password</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global usage code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Production</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Production</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Production</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule DUNS identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">111111111</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">222222222</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">333333333</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule location identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">partnera</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">partnerb</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">partnerc</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner DUNS identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">999999999</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">999999999</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">999999999</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner location identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">hub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">hub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">hub</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Role in PIP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">INITIATOR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">INITIATOR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">INITIATOR</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Listener mode</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DEDICATED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DEDICATED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DEDICATED</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PIP definition path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/PIP3A4/V02_02.xml</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/PIP3A4/V02_02.xml</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/PIP3A4/V02_02.xml</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Signing override</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NEVER</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NEVER</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NEVER</p></td>
</tr>
</tbody>
</table>

### [](#create-the-buyer-flows)Create the Buyer Flows

For each Buyer, create these flows:

1. An **HTTP Listener** and **Send action** flow for a purchase order request. The endpoints are `POST /api/buyers/a/purchase-orders`, `POST /api/buyers/b/purchase-orders`, and `POST /api/buyers/c/purchase-orders`.
2. An **Action source** flow with the matching confirmation receiver configuration. Log `#[attributes.messageId]` and the confirmation payload.
3. A **Completion source** flow with the matching purchase-order initiator configuration. Log `[attributes.replyAttributes.messageId]` and `[payload.completionCode]`.

#### [](#xml-for-the-buyer-app)XML for the Buyer App

Paste this XML into the Studio XML editor, then add the recommended external libraries:

```xml
<rosetta:config name="buyer-a-purchase-order-initiator-config" listenerConfigName="buyer-a-listener" servicePath="/rosettanet/buyers/a/purchase-order-signals" requesterConfigName="buyer-to-seller-request" requestPath="/rosettanet/seller/purchase-orders" selfBusinessIdentifier="111111111" selfLocationId="partnera" partnerBusinessIdentifier="999999999" partnerLocationId="hub" pipRole="INITIATOR" pipFile="/PIP3A4/V02_02.xml" listenerMode="DEDICATED" keystorePath="crypto/partner-a.jks" keystorePass="nosecret" privatePass="nosecret"/>
<rosetta:config name="buyer-b-purchase-order-initiator-config" listenerConfigName="buyer-b-listener" servicePath="/rosettanet/buyers/b/purchase-order-signals" requesterConfigName="buyer-to-seller-request" requestPath="/rosettanet/seller/purchase-orders" selfBusinessIdentifier="222222222" selfLocationId="partnerb" partnerBusinessIdentifier="999999999" partnerLocationId="hub" pipRole="INITIATOR" pipFile="/PIP3A4/V02_02.xml" listenerMode="DEDICATED" keystorePath="crypto/partner-b.jks" keystorePass="nosecret" privatePass="nosecret"/>
<rosetta:config name="buyer-c-purchase-order-initiator-config" listenerConfigName="buyer-c-listener" servicePath="/rosettanet/buyers/c/purchase-order-signals" requesterConfigName="buyer-to-seller-request" requestPath="/rosettanet/seller/purchase-orders" selfBusinessIdentifier="333333333" selfLocationId="partnerc" partnerBusinessIdentifier="999999999" partnerLocationId="hub" pipRole="INITIATOR" pipFile="/PIP3A4/V02_02.xml" listenerMode="DEDICATED" keystorePath="crypto/partner-c.jks" keystorePass="nosecret" privatePass="nosecret"/>

<rosetta:config name="buyer-a-confirmation-receiver-config" listenerConfigName="buyer-a-listener" servicePath="/rosettanet/buyers/a/purchase-order-confirmations" requesterConfigName="buyer-to-seller-request" requestPath="/rosettanet/seller/buyer-a-confirmation-signals" selfBusinessIdentifier="111111111" selfLocationId="partnera" partnerBusinessIdentifier="999999999" partnerLocationId="hub" pipRole="INITIATOR" pipFile="/PIP3A4/V02_02.xml" listenerMode="DEDICATED" keystorePath="crypto/partner-a.jks" keystorePass="nosecret" privatePass="nosecret"/>
<rosetta:config name="buyer-b-confirmation-receiver-config" listenerConfigName="buyer-b-listener" servicePath="/rosettanet/buyers/b/purchase-order-confirmations" requesterConfigName="buyer-to-seller-request" requestPath="/rosettanet/seller/buyer-b-confirmation-signals" selfBusinessIdentifier="222222222" selfLocationId="partnerb" partnerBusinessIdentifier="999999999" partnerLocationId="hub" pipRole="INITIATOR" pipFile="/PIP3A4/V02_02.xml" listenerMode="DEDICATED" keystorePath="crypto/partner-b.jks" keystorePass="nosecret" privatePass="nosecret"/>
<rosetta:config name="buyer-c-confirmation-receiver-config" listenerConfigName="buyer-c-listener" servicePath="/rosettanet/buyers/c/purchase-order-confirmations" requesterConfigName="buyer-to-seller-request" requestPath="/rosettanet/seller/buyer-c-confirmation-signals" selfBusinessIdentifier="333333333" selfLocationId="partnerc" partnerBusinessIdentifier="999999999" partnerLocationId="hub" pipRole="INITIATOR" pipFile="/PIP3A4/V02_02.xml" listenerMode="DEDICATED" keystorePath="crypto/partner-c.jks" keystorePass="nosecret" privatePass="nosecret"/>

<flow name="buyer-a-send-purchase-order">
  <http:listener config-ref="buyers-api-listener" path="/api/buyers/a/purchase-orders"/>
  <rosetta:send-action config-ref="buyer-a-purchase-order-initiator-config"/>
</flow>
<flow name="buyer-a-receive-purchase-order-confirmation">
  <rosetta:action-source config-ref="buyer-a-confirmation-receiver-config"/>
  <logger level="INFO" message="Buyer A received purchase order confirmation #[attributes.messageId] from Seller: #[payload]"/>
</flow>
<flow name="buyer-a-purchase-order-completion">
  <rosetta:completion-source config-ref="buyer-a-purchase-order-initiator-config"/>
  <logger level="INFO" message="Buyer A purchase order #[attributes.replyAttributes.messageId] completed as #[payload.completionCode]"/>
</flow>
<flow name="buyer-b-send-purchase-order"><http:listener config-ref="buyers-api-listener" path="/api/buyers/b/purchase-orders"/><rosetta:send-action config-ref="buyer-b-purchase-order-initiator-config"/></flow>
<flow name="buyer-c-send-purchase-order"><http:listener config-ref="buyers-api-listener" path="/api/buyers/c/purchase-orders"/><rosetta:send-action config-ref="buyer-c-purchase-order-initiator-config"/></flow>
<flow name="buyer-b-receive-purchase-order-confirmation"><rosetta:action-source config-ref="buyer-b-confirmation-receiver-config"/><logger level="INFO" message="Buyer B received purchase order confirmation #[attributes.messageId] from Seller: #[payload]"/></flow>
<flow name="buyer-c-receive-purchase-order-confirmation"><rosetta:action-source config-ref="buyer-c-confirmation-receiver-config"/><logger level="INFO" message="Buyer C received purchase order confirmation #[attributes.messageId] from Seller: #[payload]"/></flow>
<flow name="buyer-b-purchase-order-completion"><rosetta:completion-source config-ref="buyer-b-purchase-order-initiator-config"/><logger level="INFO" message="Buyer B purchase order #[attributes.replyAttributes.messageId] completed as #[payload.completionCode]"/></flow>
<flow name="buyer-c-purchase-order-completion"><rosetta:completion-source config-ref="buyer-c-purchase-order-initiator-config"/><logger level="INFO" message="Buyer C purchase order #[attributes.replyAttributes.messageId] completed as #[payload.completionCode]"/></flow>
```

## [](#seller-app)Seller App

The Seller receives all purchase orders through a single shared responder configuration. It stores the reply attributes separately for each Buyer, then sends each confirmation through a dedicated responder configuration.

The Seller app performs the following actions:

1. Receives Purchase Order requests from Buyer A, Buyer B, and Buyer C through one shared responder **Action source**.
2. Identifies the sending Buyer from the business identifier, location identifier, and certificate alias in the incoming delivery header.
3. Sends the receipt acknowledgment or exception signal to the matching Buyer by using that Buyer’s shared-listener partner entry.
4. Stores the reply attributes for each received Purchase Order under a Buyer-specific Object Store key.
5. Uses a dedicated responder configuration to send each Purchase Order Confirmation to its Buyer.
6. Receives the receipt acknowledgment or exception signal for each confirmation through the matching dedicated **Completion source**.

### [](#configure-seller-http-global-elements)Configure Seller HTTP Global Elements

Configure `seller-listener` with host `0.0.0.0`, port `8443`, protocol `HTTPS`, key store `crypto/hub-https.jks`, key store password `nosecret`, key password `nosecret`, and key alias `demo-hub-https`. Configure `seller-api-listener` with host `0.0.0.0` and port `8080`.

Create the following HTTPS request configurations. Each uses trust store `crypto/partners-https-truststore.jks`.

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Buyer A</th>
<th class="tableblock halign-left valign-top">Buyer B</th>
<th class="tableblock halign-left valign-top">Buyer C</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-to-buyer-a-request</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-to-buyer-b-request</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-to-buyer-c-request</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Host</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8490</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8491</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8492</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Trust store path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/partners-https-truststore.jks</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/partners-https-truststore.jks</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/partners-https-truststore.jks</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Trust store password</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Trust store type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jks</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jks</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jks</p></td>
</tr>
</tbody>
</table>

### [](#add-the-shared-seller-responder-configuration)Add the Shared Seller Responder Configuration

Configure the shared configuration as follows:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Value</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-buyers-shared-responder-config</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global HTTP Listener</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-listener</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Endpoint Path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/seller/purchase-orders</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/hub.jks</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore access password</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Signing key password</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global usage code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Production</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule DUNS identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">999999999</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule location identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">hub</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Role in PIP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RESPONDER</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PIP definition path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/PIP3A4/V02_02.xml</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Listener mode</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SHARED</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Signing override</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NEVER</p></td>
</tr>
</tbody>
</table>

Add the Buyer partner entries:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Partner name</th>
<th class="tableblock halign-left valign-top">Business identifier</th>
<th class="tableblock halign-left valign-top">Location identifier</th>
<th class="tableblock halign-left valign-top">Requester configuration</th>
<th class="tableblock halign-left valign-top">Request path</th>
<th class="tableblock halign-left valign-top">Certificate alias</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Buyer-A</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">111111111</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">partnera</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-to-buyer-a-request</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/buyers/a/purchase-order-signals</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>111111111:partnera</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Buyer-B</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">222222222</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">partnerb</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-to-buyer-b-request</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/buyers/b/purchase-order-signals</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>222222222:partnerb</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Buyer-C</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">333333333</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">partnerc</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-to-buyer-c-request</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/buyers/c/purchase-order-signals</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>333333333:partnerc</code></p></td>
</tr>
</tbody>
</table>

The shared **Action source** matches the incoming delivery header to one of these entries. It verifies the sender business ID, location ID, and certificate alias before accepting the message. The matching entry supplies the requester and path used for the automatic receipt acknowledgment.

### [](#add-dedicated-seller-confirmation-configurations)Add Dedicated Seller Confirmation Configurations

Use a dedicated responder configuration for every confirmation sent by the Seller:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Buyer A</th>
<th class="tableblock halign-left valign-top">Buyer B</th>
<th class="tableblock halign-left valign-top">Buyer C</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-to-buyer-a-confirmation-responder-config</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-to-buyer-b-confirmation-responder-config</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-to-buyer-c-confirmation-responder-config</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global HTTP Listener</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-listener</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-listener</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-listener</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Service Endpoint Path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/seller/buyer-a-confirmation-signals</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/seller/buyer-b-confirmation-signals</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/seller/buyer-c-confirmation-signals</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global HTTP Request</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-to-buyer-a-request</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-to-buyer-b-request</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>seller-to-buyer-c-request</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Request Endpoint Path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/buyers/a/purchase-order-confirmations</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/buyers/b/purchase-order-confirmations</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/rosettanet/buyers/c/purchase-order-confirmations</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/hub.jks</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/hub.jks</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>crypto/hub.jks</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore access password</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Signing key password</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nosecret</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global usage code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Production</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Production</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Production</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule DUNS identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">999999999</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">999999999</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">999999999</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule location identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">hub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">hub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">hub</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner DUNS identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">111111111</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">222222222</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">333333333</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner location identifier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">partnera</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">partnerb</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">partnerc</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Role in PIP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RESPONDER</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RESPONDER</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RESPONDER</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Listener mode</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DEDICATED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DEDICATED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DEDICATED</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PIP definition path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/PIP3A4/V02_02.xml</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/PIP3A4/V02_02.xml</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/PIP3A4/V02_02.xml</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Signing override</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NEVER</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NEVER</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NEVER</p></td>
</tr>
</tbody>
</table>

### [](#create-the-seller-flows)Create the Seller Flows

1. Add one **Action source** flow using `seller-buyers-shared-responder-config`. Store `attributes.replyAttributes.messageId`, `actionId`, and `pipInstanceId` under a Buyer-specific Object Store key.
2. Add one **HTTP Listener** and **Send action** flow for each Buyer. Retrieve the matching Object Store value and set the **Reply to** values on **Send action**.
3. Add one **Completion source** flow for each dedicated Seller confirmation configuration.

The Seller endpoints are:

- `POST /api/buyers/a/purchase-order-confirmations`
- `POST /api/buyers/b/purchase-order-confirmations`
- `POST /api/buyers/c/purchase-order-confirmations`
- `GET /api/status`

#### [](#xml-for-the-seller-app)XML for the Seller App

```xml
<rosetta:config name="seller-buyers-shared-responder-config" listenerConfigName="seller-listener" servicePath="/rosettanet/seller/purchase-orders" selfBusinessIdentifier="999999999" selfLocationId="hub" pipRole="RESPONDER" pipFile="/PIP3A4/V02_02.xml" listenerMode="SHARED" keystorePath="crypto/hub.jks" keystorePass="nosecret" privatePass="nosecret">
  <rosetta:partners>
    <rosetta:partner partnerName="Buyer-A" businessIdentifier="111111111" locationId="partnera" requesterConfigName="seller-to-buyer-a-request" requestPath="/rosettanet/buyers/a/purchase-order-signals" certificateAlias="111111111:partnera"/>
    <rosetta:partner partnerName="Buyer-B" businessIdentifier="222222222" locationId="partnerb" requesterConfigName="seller-to-buyer-b-request" requestPath="/rosettanet/buyers/b/purchase-order-signals" certificateAlias="222222222:partnerb"/>
    <rosetta:partner partnerName="Buyer-C" businessIdentifier="333333333" locationId="partnerc" requesterConfigName="seller-to-buyer-c-request" requestPath="/rosettanet/buyers/c/purchase-order-signals" certificateAlias="333333333:partnerc"/>
  </rosetta:partners>
</rosetta:config>

<rosetta:config name="seller-to-buyer-a-confirmation-responder-config" listenerConfigName="seller-listener" servicePath="/rosettanet/seller/buyer-a-confirmation-signals" requesterConfigName="seller-to-buyer-a-request" requestPath="/rosettanet/buyers/a/purchase-order-confirmations" selfBusinessIdentifier="999999999" selfLocationId="hub" partnerBusinessIdentifier="111111111" partnerLocationId="partnera" pipRole="RESPONDER" pipFile="/PIP3A4/V02_02.xml" listenerMode="DEDICATED" keystorePath="crypto/hub.jks" keystorePass="nosecret" privatePass="nosecret"/>
<rosetta:config name="seller-to-buyer-b-confirmation-responder-config" listenerConfigName="seller-listener" servicePath="/rosettanet/seller/buyer-b-confirmation-signals" requesterConfigName="seller-to-buyer-b-request" requestPath="/rosettanet/buyers/b/purchase-order-confirmations" selfBusinessIdentifier="999999999" selfLocationId="hub" partnerBusinessIdentifier="222222222" partnerLocationId="partnerb" pipRole="RESPONDER" pipFile="/PIP3A4/V02_02.xml" listenerMode="DEDICATED" keystorePath="crypto/hub.jks" keystorePass="nosecret" privatePass="nosecret"/>
<rosetta:config name="seller-to-buyer-c-confirmation-responder-config" listenerConfigName="seller-listener" servicePath="/rosettanet/seller/buyer-c-confirmation-signals" requesterConfigName="seller-to-buyer-c-request" requestPath="/rosettanet/buyers/c/purchase-order-confirmations" selfBusinessIdentifier="999999999" selfLocationId="hub" partnerBusinessIdentifier="333333333" partnerLocationId="partnerc" pipRole="RESPONDER" pipFile="/PIP3A4/V02_02.xml" listenerMode="DEDICATED" keystorePath="crypto/hub.jks" keystorePass="nosecret" privatePass="nosecret"/>

<flow name="seller-receive-buyer-purchase-orders">
  <rosetta:action-source config-ref="seller-buyers-shared-responder-config"/>
  <logger level="INFO" message="Seller received purchase order #[attributes.messageId] from #[attributes.partnerName]"/>
  <os:store key="buyer-a-purchase-order-reply-to" objectStore="seller-purchase-order-reply-attributes">
    <os:value>#[{ messageId: attributes.replyAttributes.messageId, actionId: attributes.replyAttributes.actionId, pipInstanceId: attributes.replyAttributes.pipInstanceId }]</os:value>
  </os:store>
</flow>
<flow name="seller-send-purchase-order-confirmation-to-buyer-a">
  <http:listener config-ref="seller-api-listener" path="/api/buyers/a/purchase-order-confirmations"/>
  <os:retrieve key="buyer-a-purchase-order-reply-to" objectStore="seller-purchase-order-reply-attributes" target="replyTo"/>
  <rosetta:send-action config-ref="seller-to-buyer-a-confirmation-responder-config">
    <rosetta:reply-to messageId="#[vars.replyTo.messageId]" actionId="#[vars.replyTo.actionId]" pipInstanceId="#[vars.replyTo.pipInstanceId]"/>
  </rosetta:send-action>
</flow>
<flow name="seller-buyer-a-confirmation-completion">
  <rosetta:completion-source config-ref="seller-to-buyer-a-confirmation-responder-config"/>
  <logger level="INFO" message="Seller confirmation #[attributes.replyAttributes.messageId] to Buyer A completed as #[payload.completionCode]"/>
</flow>
<flow name="seller-send-purchase-order-confirmation-to-buyer-b"><http:listener config-ref="seller-api-listener" path="/api/buyers/b/purchase-order-confirmations"/><os:retrieve key="buyer-b-purchase-order-reply-to" objectStore="seller-purchase-order-reply-attributes" target="replyTo"/><rosetta:send-action config-ref="seller-to-buyer-b-confirmation-responder-config"><rosetta:reply-to messageId="#[vars.replyTo.messageId]" actionId="#[vars.replyTo.actionId]" pipInstanceId="#[vars.replyTo.pipInstanceId]"/></rosetta:send-action></flow>
<flow name="seller-send-purchase-order-confirmation-to-buyer-c"><http:listener config-ref="seller-api-listener" path="/api/buyers/c/purchase-order-confirmations"/><os:retrieve key="buyer-c-purchase-order-reply-to" objectStore="seller-purchase-order-reply-attributes" target="replyTo"/><rosetta:send-action config-ref="seller-to-buyer-c-confirmation-responder-config"><rosetta:reply-to messageId="#[vars.replyTo.messageId]" actionId="#[vars.replyTo.actionId]" pipInstanceId="#[vars.replyTo.pipInstanceId]"/></rosetta:send-action></flow>
<flow name="seller-buyer-b-confirmation-completion"><rosetta:completion-source config-ref="seller-to-buyer-b-confirmation-responder-config"/><logger level="INFO" message="Seller confirmation #[attributes.replyAttributes.messageId] to Buyer B completed as #[payload.completionCode]"/></flow>
<flow name="seller-buyer-c-confirmation-completion"><rosetta:completion-source config-ref="seller-to-buyer-c-confirmation-responder-config"/><logger level="INFO" message="Seller confirmation #[attributes.replyAttributes.messageId] to Buyer C completed as #[payload.completionCode]"/></flow>
```

The shared action flow chooses the Object Store key from `attributes.partnerName`.

## [](#test-the-examples)Test the Examples

Start `demo-multiple-buyers` and `demo-shared-mode-seller` before testing. The Buyer API listens on port `8083` and the Seller API listens on port `8080`. Download a [sample purchase order request](https://s3-us-west-2.amazonaws.com/mulesoft-sites-vendorcontent/public-assets/sample-purchase-order-request-content.xml) and a [sample purchase order confirmation](https://s3-us-west-2.amazonaws.com/mulesoft-sites-vendorcontent/public-assets/sample-purchase-order-confirmation-content.xml), or use equivalent documents for the configured PIP.

### [](#send-a-purchase-order)Send a Purchase Order

1. Send a purchase order from each Buyer to the Seller `SHARED` listener mode:
    
    ```bash
    curl -v -H "Content-Type: application/xml" -X POST --data-binary @sample-purchase-order-request-content.xml http://localhost:8083/api/buyers/a/purchase-orders
    curl -v -H "Content-Type: application/xml" -X POST --data-binary @sample-purchase-order-request-content.xml http://localhost:8083/api/buyers/b/purchase-orders
    curl -v -H "Content-Type: application/xml" -X POST --data-binary @sample-purchase-order-request-content.xml http://localhost:8083/api/buyers/c/purchase-orders
    ```

The Seller receives each request through the shared **Action source**. Verify that the logs show the matching Buyer name and message ID, followed by the Buyer’s completion message. For example:

+

```java
INFO  ... Seller received purchase order <message-id> from Buyer-A
INFO  ... Buyer A purchase order <message-id> completed as SUCCESS
```

### [](#send-a-purchase-order-confirmation)Send a Purchase Order Confirmation

1. After a Buyer sends a purchase order, send the correlated Purchase Order Confirmation to that Buyer:
    
    ```bash
    curl -v -H "Content-Type: application/xml" -X POST --data-binary @sample-purchase-order-confirmation-content.xml http://localhost:8080/api/buyers/a/purchase-order-confirmations
    curl -v -H "Content-Type: application/xml" -X POST --data-binary @sample-purchase-order-confirmation-content.xml http://localhost:8080/api/buyers/b/purchase-order-confirmations
    curl -v -H "Content-Type: application/xml" -X POST --data-binary @sample-purchase-order-confirmation-content.xml http://localhost:8080/api/buyers/c/purchase-order-confirmations
    ```

Verify that each Buyer receives its confirmation and that the Seller completion flow logs the message ID and completion code. For example:

+

```java
INFO  ... Buyer A received purchase order confirmation <message-id> from Seller
INFO  ... Seller confirmation <message-id> to Buyer A completed as SUCCESS
```

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Send a purchase order before sending that Buyer’s confirmation. The Seller confirmation flow needs the correlated reply attributes stored by the shared purchase-order action flow.</td></tr></tbody></table>

## [](#shared-listener-mode-constraints)Shared Listener Mode Constraints

- Use a `SHARED` listener mode configuration for inbound fan-in from multiple partner identities.
- Do not use **Send action** on a `SHARED` listener mode configuration. Use a `DEDICATED` listener mode configuration for every outbound action.
- The configuration that sends an outbound message must receive its acknowledgment or exception signal because it owns the pending-message state used by **Completion source**.
- A `SHARED` listener mode selects a partner from the incoming delivery header and validates the configured business identifier, location identifier, and certificate alias.

## [](#see-also)See Also

- [RosettaNet Connector - Shared Listener Mode - Multiple Buyers Example](https://anypoint.mulesoft.com/exchange/68e53915-e89b-4e82-b794-12d37982db4c/rosettanet-multiple-buyers)
- [RosettaNet Connector - Shared Listener Mode - Seller Example](https://anypoint.mulesoft.com/exchange/68e53915-e89b-4e82-b794-12d37982db4c/rosettanet-shared-seller)
- [sample-purchase-order-request-content.xml](https://s3-us-west-2.amazonaws.com/mulesoft-sites-vendorcontent/public-assets/sample-purchase-order-request-content.xml)
- [sample-purchase-order-confirmation-content.xml](https://s3-us-west-2.amazonaws.com/mulesoft-sites-vendorcontent/public-assets/sample-purchase-order-confirmation-content.xml)