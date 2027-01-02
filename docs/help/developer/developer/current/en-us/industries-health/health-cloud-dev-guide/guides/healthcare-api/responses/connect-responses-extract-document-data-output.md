---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a46fc27a0739ed0cbc897fba29ccf23113be3dbec08b89fdbc2b9ca45107458
title: Extract Document Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-extract-document-data-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-extract-document-data-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2c5ce9268ea518fa913beb3d4c45582cd36004df7e6e73331141dadc55947dc
products:
  - Health
---

# Extract Document Data

The response representation containing stringified extraction payload details.

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`version`|String|The schema mapping version model used (for example, V1).|
|`data`|String|A stringified JSON payload detailing raw extracted key-value parameters.|
|`errors`|List\<ExtractionErrorDetail>|A collection of structural extraction tracking errors.|

