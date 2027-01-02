---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a79430b4a3f1bee8e8b1defb25cc7e5796591cb4c66203a6f8978a216f1bb83c
title: SecurityHealthCheckResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-securityhealthcheckresult.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-securityhealthcheckresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a072f46afbacb8808f6bb3801a1d9802a5009f97fcd0adc33e3e840ae849573e
products:
  - Salesforce Platform
---

# SecurityHealthCheckResult

Stores Security Health Check results, including the baseline used and the score calculated.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SecurityHealthCheckResult](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_securityhealthcheckresult.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BaselineApiName`|Baseline API Name|string| |32| | |
|`BaselineName`|Baseline Name|string| |32| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Security Health Check Result Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Security Health Check Result Name|string| |255| | |
|`ProcessedTime`|Processed Time|datetime| | | | |
|`ResultDetails`|Result Details|textarea| |32000| | |
|`Score`|Score|double| | |18|0|
|`SystemModstamp`|System Modstamp|datetime| | | | |

