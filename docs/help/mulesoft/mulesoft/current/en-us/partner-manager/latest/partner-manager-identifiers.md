---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 603a612e8d852fe63ead53691585b44fc4766134792b5c933e49373288c6cd2a
title: Sender and Receiver Identifiers
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/partner-manager-identifiers.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/partner-manager-identifiers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f823e705e284bf4a5ecbf4db375f99a3847a3f37a9dc406cba389d833e089909
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Sender and Receiver Identifiers

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

AS2, EDIFACT, and X12 transactions use identifiers in messages to identify the senders and receivers
of the messages. For X12 messages, the identifiers in the ISA and GS headers provide valuable
information that enables identification of the appropriate flow to use to process the transaction.

Add identifiers and configure their values in the **<host>** page.

## Add and Configure a New Identifier

1.  Access the **<host> page**.

2.  In the **Identifiers** section, click **New**.

3.  In the **New Identifier** dialog, select the identifier type from the drop-down list:

    - [AS2 Identity](#as2-identifier)

    - [EDIFACT-UNB](#edifact-unb)

    - [Reference ID](#reference-id)

    - [X12 - GS](#x12-gs)

    - [X12 - ISA](#x12-isa)

4.  In **Identifier Value**, enter a value to uniquely name your identifier.

5.  If you selected **EDIFACT-UNB** or **X12-ISA** as the **Type** value, also select a
    **Qualifier** from the list, or select a [custom qualifier](#custom-qualifiers).

6.  Click **Create identifier**.

## Custom Identifier Qualifiers

Use custom identifier qualifiers to define specialized or proprietary interchange qualifier codes
for X12 ISA and EDIFACT UNB interchange envelopes. After you configure custom qualifiers in your
host, you can select them in the **Identifiers** section when you create identifiers for the host or
your partners.

### Add a Custom Identifier Qualifier

1.  In the sidebar, select your host.

2.  In the **Custom identifier qualifiers** section, click **New**.

3.  In the **New qualifier** window, configure these settings:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th></tr></thead><tbody><tr><td><p>Identifier Type</p></td><td><div><div><p>Interchange standard for the qualifier:</p></div><div><ul><li><p><strong>X12 - ISA</strong>: Creates a qualifier for the X12 interchange control header, in the ISA05 and ISA07 elements.</p></li><li><p><strong>EDIFACT - UNB</strong>: Creates a qualifier for the EDIFACT interchange header, in the UNB identification code qualifier.</p></li></ul></div></div></td></tr><tr><td><p>Qualifier Code</p></td><td><p>Code used in the EDI interchange envelope, for example, <code>PR</code> for X12 or <code>ABC</code> for EDIFACT.</p></td></tr><tr><td><p>Qualifier Label</p></td><td><p>Descriptive label that Partner Manager shows when you select the qualifier, for example, <code>PR - Customer code</code> or <code>ABC EDIFACT Customer Qualifier</code>.</p></td></tr><tr><td><p>Description (Optional)</p></td><td><p>Additional business or technical context about when and how to use the qualifier.</p></td></tr></tbody></table>

4.  Click **Create Qualifier**.

The custom qualifier appears in the **Custom identifier qualifiers** list with its code, label, and
identifier type.

### Use Custom Qualifiers in Identifiers

After you create a custom identifier qualifier:

1.  In the **Identifiers** section of the host or a partner, click **New**.

2.  From the **Type** dropdown menu, select your custom qualifier, which appears under its standard,
    for example, **X12 - ISA: PR - Customer code** or **EDIFACT - UNB: ABC EDIFACT Customer
    Qualifier**.

3.  Enter the host’s or partner’s identifier value and click **Save**.

## EDIFACT UNB Identifier Values

Use the following values to configure the EDIFACT UNB identifier type:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Qualifier</p></td><td><p>Select the qualifier type for the partner’s EDIFACT UNB identifier from the dropdown menu, or select a <a href="#custom-qualifiers">custom qualifier</a>, for example, <code>BA - Billing Account Number</code>, if the partner uses a scheme outside the standard published lists.</p></td><td><p>Yes</p></td></tr><tr><td><p>Identifier value</p></td><td><p>Specify the EDIFACT-UNB ID for your partner, which can be up to 15 characters. Your partner supplies you with the proper EDIFACT Interchange Sender and Receiver IDs during onboarding.</p></td><td><p>Yes</p></td></tr></tbody></table>

## AS2 Identifier Values

To use AS2 transport to exchange B2B transactions with your partner, first configure the AS2
identifier for your organization and for your partner.

Use the following values to configure the AS2 identifier:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Identifier value</p></td><td><p>The AS2 identity for your partner. Your partner supplies you with the corresponding Sender and Receiver AS2 IDs during the onboarding process.</p></td><td><p>Yes</p></td></tr></tbody></table>

## X12 ISA Identifier Values

Use the following values to configure the X12 ISA identifier type:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Qualifier</p></td><td><div><div><p>Select the qualifier type for the partner’s X12-ISA identifier from the dropdown menu, or select a <a href="#custom-qualifiers">custom qualifier</a>, for example, <code>BA - Billing Account Number</code>.</p></div></div></td><td><p>Yes</p></td></tr><tr><td><p>Identifier value</p></td><td><p>EDI X12-ISA ID for your partner, which can be up to 15 characters. Your partner supplies you with the proper EDI X12 Interchange Sender and Receiver IDs during onboarding.</p></td><td><p>Yes</p></td></tr></tbody></table>

## X12 GS Identifier Values

Use the following values to configure the X12 GS identifier type:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Identifier value</p></td><td><p>EDI X12-GS ID for your partner, which can be up to 15 characters. Your partner supplies you with the proper EDI X12 Group Sender and Receiver IDs during onboarding.</p></td><td><p>Yes</p></td></tr></tbody></table>

## Outbound Message Flow Partner Reference Identifiers

Outbound message flows that transform your back-end application messages to EDI format use the
partner Reference ID when sending data to your partners.

Unlike EDI transactions that have well-defined standards for how sender, receiver, and document type
information is presented in the data, the source messages for outbound B2B data exchange originating
from your enterprise back-end systems typically follow schemas. These schemas are usually defined by
your back-end application teams according to your organization’s data models.

The receiving partner information about the application message from the back-end application might
not necessarily be the same as the name of the partner in Partner Manager. This scenario is similar
to how ISA and GS identifiers on an inbound EDI message might not be the same as the profile name of
the partner.

The Partner Manager outbound message processing framework makes a dynamic lookup to determine the
receiving partner based on the content in the application message received from the backend systems.

### Example

In this example, an outbound purchase order XML message from your ERP system to your partner,
Mythical Supplier, has the following content in the payload:

`<VendorName>MYTHICAL SUPPLIER, LLC</VendorName>`

An outbound payment remittance advice JSON message from your Financials system to the same partner
contains the following content in the payload:

`"PayeeName": "MYTHICAL ENTERPRISES"`

For Partner Manager to route these outbound transactions to the appropriate message flows for
Mythical Supplier, you must add these values as Partner Reference IDs from the partner’s profile
page. To do this [create a new identifier](#create-identifier) and select the type as **Reference
ID**.

If your back-end application sends outbound transactions to partners on behalf of more than one
internal line of business, thus requiring you to set different X12 ISA and X12 GS sender identifiers
on the transformed outbound data (depending on which line of business is sending the transaction),
you can configure partner reference identifiers on your host profile, with the value in the
application message’s payload that uniquely identifies the sending LoB.

The actual usage of partner reference identifiers and how outbound message routing is determined, is
explained in the outbound message documentation.

## See Also

- [Delete Identifiers](https://docs.mulesoft.com/partner-manager/latest/delete-identifiers)

- [Message Flows](https://docs.mulesoft.com/partner-manager/latest/message-flows)

- [Outbound Message Routing](https://docs.mulesoft.com/partner-manager/latest/outbound-message-routing)
