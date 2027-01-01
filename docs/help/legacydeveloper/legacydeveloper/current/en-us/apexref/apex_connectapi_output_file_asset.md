---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4da37be8eec9b8f4e03205cc68f7dbc3484cb61941537a9fdbcf11e95b18c9bd
title: ConnectApi.FileAsset
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_file_asset.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_file_asset.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c745f40a0e0997d46e8982c2181091692148e7730b45a510247abe43bfe77f4
description: An asset file.
---
# ConnectApi.FileAsset

An asset file.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| baseAssetUrl | String | Base download URL of the asset. | 45.0 |
| baseUnauthenticated​AssetUrl | String | Base download URL of the asset for unauthenticated users if isVisibleByExternalUsers is true, otherwise null. | 45.0 |
| id | String | ID of the asset. | 45.0 |
| isVisibleBy​ExternalUsers | Boolean | Indicates whether unauthenticated users can see the asset file (true) or not (false). | 45.0 |
| masterLabel | String | Label of the asset. | 45.0 |
| name | String | Unique name of the asset. | 45.0 |
| namespacePrefix | String | Namespace prefix of the package containing the asset. | 45.0 |
| type | String | Type of asset. | 45.0 |

#### See Also

- [ConnectApi.Recommendation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_proposition.htm "A Next Best Action recommendation object.")
- [ConnectApi.NBANativeRecommendation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_proposition_recommendation.htm "A record the user is recommended to take action on.")