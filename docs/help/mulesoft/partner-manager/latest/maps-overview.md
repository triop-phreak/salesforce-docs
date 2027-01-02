---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Translation Maps

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Translation maps are DataWeave transformation files that enable Anypoint Partner Manager to convert
business transactions between your partner’s message formats and your organization’s enterprise
application message formats. These maps are essential for B2B integration, allowing seamless data
exchange between different systems and formats.

## Get Started with Translation Maps

To use translation maps in Partner Manager:

1.  Start by creating or customizing a DataWeave maps in Anypoint Studio.

2.  Import the completed map to the [Maps](maps) page in Partner Manager.

3.  Select and deploy the map in message flows.

4.  Version the map as your business requirements evolve.

5.  Apply updated versions of your translation maps without needing to individually upload the map
    file to each message flow.

## Supported Map Formats and Transformations

Partner Manager supports mapping translations between these formats:

- **Partner formats**

  CSV, EDIFACT, X12, JSON, or XML

- **Enterprise application formats**

  CSV, JSON, or XML

## See Also

- [Creating Translation Maps](partner-manager-maps)

- [Adding and Versioning Maps](maps)

- [Creating Inbound Message Flows](create-inbound-message-flow)

- [Creating Outbound Message Flows](create-outbound-message-flow)

- [DataWeave Quickstart](../../dataweave/latest/dataweave-quickstart)
