---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1240f45e354a4ca830940036ae9ce65519f9b09932d0624f347401e982d7c7c0
title: Save Transformed Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-save-transformed-data-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-save-transformed-data-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd68a2801eb9e2834aba7bf718881fae54d84916544e58ae4ac85bb1c82145ca
products:
  - Health
---

# Save Transformed Data

The status list outcome tracking individual upsert status records generated.

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`version`|String|The tracking layout standard configuration signature string.|
|`data`|List\<NodeResult>|A tracking structure array summarizing newly instantiated record identity mappings.|
|`errors`|List\<NodeError>|The database persistence tracking fault records listing structural block validation details.|

