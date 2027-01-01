---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4489574e67ddf6ba141855de1971989baf4e00dc03de9d160c312dd5c72d58f6
title: ConnectApi.ManagedContentFailedVariants
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_failed_variants.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_failed_variants.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fef8a5096fe7a61c5072c1840390d390026c9de78f5656f5ee388706d1392cf9
description: Information about failed cloned managed content variants if cloning was partially successful.
---
# ConnectApi.ManagedContentFailedVariants

Information about failed cloned managed content variants if cloning was partially successful.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errorMessage | String | Error message for the failure. | 61.0 |
| language | String | Language of the failed translated variant. | 61.0 |
| sourceManaged​ContentVariantId | String | ID of the managed content variant that failed to clone. | 61.0 |

#### See Also

- [ConnectApi.ManagedContentDocumentClone](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_document_clone.htm "Managed content document clone.")