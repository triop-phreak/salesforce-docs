---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a26b2d8656c2be53f019f64bada42ed3ec9647332be9983f6e7cf1dc3e04b39
title: Industries Common Component Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-industries-common-components-metadata.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-industries-common-components-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0ae9b09d37363860ab45786653a142f8538f185858b4f5998e54c1c878abcda
products:
  - Revenue Cloud
---

# Industries Common Component Metadata

This table provides the metadata deployment reference for Industries common components in Revenue Management, including setup paths and configuration details.

|Type|Label|Setup Path|Details|
|----|-----|----------|-------|
|Setup|Context Service|Context Service > Context Service Settings|Enable|
|Permission Sets|Permission Sets|Setup > Users > Permission Sets|Data Pipeline User|
|Permission Sets|Permission Sets|Setup > Users > Permission Sets|Data Cloud Admin|
|Data Processing Engine (DPE) Definition|datasources -> sourceName|v{}/tooling/sobjects/BatchCalcJobDefinition|Read permission to the user who is creating the Data Processing Engine (DPE) with the data sources and fields.|
|Data Processing Engine (DPE) Definition|datasources -> sourceName|v{}/tooling/sobjects/BatchCalcJobDefinition|Read permission to the Analytics Integration User with the data sources and fields.|
|Data Processing Engine (DPE) Definition|writebacks -> targetObjectName|v{}/tooling/sobjects/BatchCalcJobDefinition|Create, update, or delete permission on the targetObjectName object based on the operationType value defined in the writebacks.|
|Data Processing Engine (DPE) Definition|writebacks -> writebackUser|v{}/tooling/sobjects/BatchCalcJobDefinition|Delete this value if it exists.|

