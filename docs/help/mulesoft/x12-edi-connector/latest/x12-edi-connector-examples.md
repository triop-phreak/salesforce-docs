---
product: X12 EDI Connector
version: 3.1
is-latest-version: true
---

# X12 EDI Connector 3.1 Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use this example to view the use case for business-to-business (B2B) EDI integration that uses
Anypoint X12 Connector. This example:

- Transforms XML messages into outbound EDI X12 850 purchase order transactions

An HTTPS Listener source receives the enterprise purchase order XML messages from a backend system.
DataWeave and X12 Writes translate the XML message into an X12 v4010 850 purchase order EDI message.

- Transforms Inbound EDI X12 850 purchase orders into JSON

An HTTP Listener source receives the raw EDI X12 850 purchase order message. X12 Read and DataWeave
components parse and translate the EDI data into the JSON format.

- Generates a Functional Acknowledgment (997)

The inbound flow also generates a 997 acknowledgment and sends it to the log.

## Prerequisites

1.  Open the
    [Transform XML to EDI X12 850 purchase orders and X12 850 to JSON](https://www.mulesoft.com/exchange/org.mule.examples/b2b-demo-x12-transform/)
    example in Anypoint Studio from
    [Anypoint Exchange Examples](https://www.mulesoft.com/exchange/org.mule.examples/).

2.  Install the latest version of Anypoint X12 Connector.

## Run and Test the Outbound XML to EDI X12 850

1.  Run the application in Anypoint Studio.

2.  Test the outbound flow by using a REST Client to post (POST) an XML message to the URL:

`[http://localhost:8081/x12/send/enterprise-ob-purchaseorder](http://localhost:8081/x12/send/enterprise-ob-purchaseorder)`

You see the payload location under the following directory:

`src/main/resources/outbound/Enterprise-Outbound-PO.xml`

The Mule app returns the generated EDI X12 850 transaction.

## Run and Test the Inbound EDI X12 850 to JSON

1.  Test the inbound flow using a REST Client to post a request (POST) to a raw EDI X12 850 message
    to the URL:

    `[http://localhost:8081/x12/receive/4010-850](http://localhost:8081/x12/receive/4010-850)`

    You see the payload location under the following directory:

    `src/main/resources/inbound/EDI-4010-850-NTO-to-Mythical.edi`

    The app returns the translated JSON purchase order message.

    A Functional Acknowledgment (997) is generated and sent to the log.

## See Also

- [Introduction to Anypoint Connectors](../../connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
