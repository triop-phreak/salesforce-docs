---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5a6495cd64ff0adb737e6d2533cc882832aa84569d49dcd9d4442421209c79b7
title: ConnectApi.SpellCorrectionInfo
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_spell_correction_inf.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_spell_correction_inf.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ea751751f4ea2218bd079787579cbefce706e5becbe75a65c00f84c0bf1e044
description: Spell correction information for object search.
---
# ConnectApi.SpellCorrectionInfo

Spell correction information for object search.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| correctedQuery | String | Specifies corrected query. | 63.0 |
| hasNonCorrected​Results | Boolean | Specifies whether some non-corrected results were returned (true) or not (false). | 63.0 |

#### See Also

- [ConnectApi.ObjectQueryInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_object_query_inf.htm "Search query metadata related to the object.")
- [ConnectApi.SearchObject](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_search_objec.htm "Record results for the keyword search.")