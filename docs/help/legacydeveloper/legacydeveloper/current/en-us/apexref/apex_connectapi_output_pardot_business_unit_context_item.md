---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d32cd5002fdcf354887b638d15b2104dc7ccef3c0381c039899f58d680648e43
title: ConnectApi.PardotBusinessUnitContextItem
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_pardot_business_unit_context_item.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_pardot_business_unit_context_item.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 139468d51aef0174fa2ca559f49c29e41243c2f48185ff4cbbb55f9cc38774a4
description: Pardot business unit context item.
---
# ConnectApi.PardotBusinessUnitContextItem

Pardot business unit context item.

![Important](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note_important.png)

#### Important

Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| id | String | ID of the PardotTenant record. | 55.0 |
| isCurrent | Boolean | Specifies whether the business unit is selected as the context user's current business unit context in the business unit switcher of the Pardot Lightning app (true) or not (false). | 55.0 |
| name | String | Name of the Pardot business unit as it is specified in the MasterLabel of the PardotTenant record. | 55.0 |

#### See Also

- [ConnectApi.PardotBusinessUnitContextOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_pardot_business_unit_context_output.htm "Pardot business unit context.")