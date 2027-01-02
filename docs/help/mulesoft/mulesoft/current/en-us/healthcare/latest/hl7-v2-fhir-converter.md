---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 658de9b9cf7691a06804a22d0f96f4a1b68b6bc75066250d73b0e3bfa17024d3
title: HL7 v2 to FHIR Converter
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/healthcare/latest/hl7-v2-fhir-converter.md
canonical_url: https://docs.mulesoft.com/healthcare/latest/hl7-v2-fhir-converter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 14491abebf5674c221328b16cccc7240f2f2adb5c196498225eae164690d8a01
description: MuleSoft Documentation Site
products:
  - Healthcare
release: "2.24"
latest: true
---
---
product: Healthcare
version: 2.24
is-latest-version: true
---

# HL7 v2 to FHIR Converter

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The
[HL7 v2 to FHIR converter](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-hl7v2-to-fhir-sys-api)
comes with a ready to use template for HL7 v2 to FHIR conversion, which is based on the guidance
provided by the [HL7 v2 to FHIR Implementation Guide](https://build.fhir.org/ig/HL7/v2-to-fhir).
This template can be extended or modified to meet specific conversion requirements.

## Functional diagram

![HL7 v2 to FHIR converter functional architecture](/mulesoft/current/en-us/healthcare/latest/_images/hc-hl7v2-to-fhir-usecase-diagram.png)

## Advantages

- Removes manual work associated with HL7 v2 and FHIR conversion following
  [HL7 identified mappings](https://build.fhir.org/ig/HL7/v2-to-fhir/message_maps.html)

- Supports the most commonly used HL7 v2 message formats

- HL7 connector is preconfigured for this use case to easily read HL7 v2 messages

- Solution can be extended to support any custom fields and segments

- Highly performant with underlying DataWeave engine

## See Also

- [MuleSoft Accelerator for Healthcare](https://docs.mulesoft.com/healthcare/latest/)
