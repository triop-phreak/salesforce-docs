---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aae60811253c8c1ac1bc9040000bca7b3b115518aed81c5107eb6cad150f860b
title: PASMetricData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-pasmetricdata.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/map-fhir-pasmetricdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab4e25d0f535340471e77bed45b64be938fd27f6b4efac4159069ed2658d3e25
products:
  - Health
---

# PASMetricData

The PASMetricData FHIR resource maps to the CareRequestExchangeInfo object.

## FHIR V4.0 - Utilization Management Model Mapping

Here’s how the fields defined by FHIR for [PASMetricData](https://build.fhir.org/ig/HL7/davinci-pas/StructureDefinition-PASMetricData.html) map to the fields in Salesforce.

|PASMetricdata element|Salesforce Field|Type|Salesforce Cardinality|Notes|
|---------------------|----------------|----|:--------------------:|-----|
|`exchange`|`CareRequestExchangeInfo`|Object|1.M|N/A|
|`exchange.type`|`CareRequestExchangeInfo.ExchangeType`|Picklist|1.1|N/A|
|`exchange.with`|`CareRequestExchangeInfo.ExchangeTargetType`|Picklist|0.1|N/A|
|`exchange.method`|`CareRequestExchangeInfo.ExchangeMode`|Picklist|1.1|N/A|
|`exchange.requestTime`|`CareRequestExchangeInfo.RequestDateTime`|DateTime|1.1|N/A|
|`exchange.responseTime`|`CareRequestExchangeInfo.ResponseDateTime`|DateTime|0.1|N/A|
|`exchange.httpResponse`|`CareRequestExchangeInfo.ResponseStatusCode`|Integer|0.1|N/A|

