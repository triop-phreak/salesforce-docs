---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 173a6fb217da1e9ade0c73ac27737ecc2e66624ebd1a7f43907417be31819352
title: X12 EDI Connector 2.17
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/x12-edi-connector/2.17/index.md
canonical_url: https://docs.mulesoft.com/x12-edi-connector/2.17/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 82c002067e84ccd1a21eee45202a41894e79be08b9442cc2364088e4f1a357bb
description: MuleSoft Documentation Site
products:
  - X12 EDI Connector
release: "2.17"
latest: false
---
---
product: X12 EDI Connector
version: 2.17
---

# X12 EDI Connector 2.17

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for X12 EDI (X12 EDI Connector) enables you to convert X12 messages to and from
DataWeave-compatible representations by using lists and maps. All of the schema definitions you need
for [supported X12 standard transaction sets](https://docs.mulesoft.com/x12-edi-connector/2.17/x12-edi-versions-x12) are included. For complete
information about schemas, see
[X12 EDI Schema Language Reference](https://docs.mulesoft.com/x12-edi-connector/latest/x12-edi-schema-language-reference).

Many Health Insurance Portability and Accountability Act (HIPAA) document versions are also
supported, as listed separately in the [Supported HIPAA Versions](https://docs.mulesoft.com/x12-edi-connector/2.17/x12-edi-versions-hipaa). For more
information about HIPAA usage, refer to [Connector HIPAA Standards](https://docs.mulesoft.com/x12-edi-connector/2.17/x12-edi-connector-hipaa).

## Prerequisites

To use this connector, you must be familiar with:

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- Creating a Mule app using Anypoint Studio or Anypoint Code Builder

Before creating an app, you must have:

- Purchased a MuleSoft license for X12 EDI Connector.

  Contact your Account Representative about purchasing a license.

- Anypoint Studio or Anypoint Code Builder

> [!NOTE] X12 EDI Connector supports files of up to 15 MB in size, and the memory requirement is
> approximately 40 to 1. For example, a 1 MB file requires up to 40 MB of memory to process, so it’s
> important to consider this memory requirement in conjunction with your Transactions Per Second
> (TPS) needs for large X12 files. This is not an exact figure; the value varies according to the
> complexity of the mapping instructions.

## Exchange Templates and Examples

[Anypoint Exchange](https://www.mulesoft.com/exchange/) provides templates that you can use as
starting points for your apps and examples that illustrate a complete solution.

### X12 EDI Connector Templates in Exchange

X12 EDI Connector templates provide starting points that help you:

- [Map application messages to outbound X12 transactions](https://www.mulesoft.com/exchange/org.mule.examples/template-b2b-edi-outbound-x12-map/minor/1.0/)

- [Map inbound X12 transactions to the application message format](https://www.mulesoft.com/exchange/org.mule.examples/template-b2b-edi-inbound-x12-map/minor/1.0/)

- [Set up your Partner Manager content storage](https://www.anypoint.mulesoft.com/exchange/com.mulesoft.b2b/partner-manager-content-storage-service-s3/minor/1.0/)

### X12 EDI Connector Examples in Exchange

X12 EDI Connector examples in Exchange enable you to:

- [Customize an X12 EDI schema for B2B integrations](https://www.mulesoft.com/exchange/works.integration/b2b-x12-custom-schema-example/minor/1.0/)

- [Transform outbound purchase order XML messages to X12 850 transactions](https://www.mulesoft.com/exchange/org.mule.examples/example-b2b-nto-outbound-purchase-order-01/minor/1.0/)

- [Transform inbound X12 850 transactions to JSON purchase orders](https://www.mulesoft.com/exchange/org.mule.examples/example-b2b-mythical-inbound-purchase-order-01/minor/1.0/)

- [Transform outbound XML messages into X12 purchase orders, inbound X12 purchase orders into JSON, and generate a functional acknowledgement](https://www.mulesoft.com/exchange/org.mule.examples/b2b-demo-x12-transform/)

- [Implement an end-to-end order to cash workflow from the perspective of a seller](https://www.mulesoft.com/exchange/com.mulesoft.muleesb.modules/b2b-order-to-cash-mapping/minor/1.0/)

- [Implement an end-to-end B2B procure to pay workflow from the perspective of a buyer](https://www.mulesoft.com/exchange/com.mulesoft.muleesb.modules/b2b-procure-to-pay-mappings/minor/1.0/)

## Next Step

After you complete the prerequisites, you are ready to create your own app and configure the
connector using [Anypoint Studio](https://docs.mulesoft.com/x12-edi-connector/2.17/x12-edi-connector-studio).

## See Also

[Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

[Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

[Salesforce Help](https://help.salesforce.com)
