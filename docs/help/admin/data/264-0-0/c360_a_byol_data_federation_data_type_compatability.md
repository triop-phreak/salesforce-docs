---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cdf5f41968ddfeb240bf19c094a122c1f0de4dde9a6603a5e80828f38141def
title: Data Type Compatibility in Data Federation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_byol_data_federation_data_type_compatability.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation_data_type_compatability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab20b9c800c5485d7e4c274af612682dd79537657b4fcddf971c2cc305ff7e17
description: When federating data from external sources, the source data is converted to the corresponding Data 360 data types. If the source data contains a data type that's not supported in Data 360, the column is ignored. During data stream creation, fields whose data types aren’t supported in Data 360 are listed under the Unsupported Fields tab. Array, struct, and other nested datatypes are not supported in data federation.
products:
  - Data 360
release: "264"
---
# Data Type Compatibility in Data Federation

When federating data from external sources, the source data is converted to the corresponding Data 360 data types. If the source data contains a data type that's not supported in Data 360, the column is ignored. During data stream creation, fields whose data types aren’t supported in Data 360 are listed under the Unsupported Fields tab. Array, struct, and other nested datatypes are not supported in data federation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Data federation doesn't support timestamp values from before January 1, 1990.

## Mapping Snowflake Data Types with Data 360 Data Types

 
| Snowflake Data type | Data 360 Data Type |
| --- | --- |
| NUMBER, DECIMAL, NUMERIC | Number |
| INT, INTEGER, SMALLINT, TINYINT, BYTEINT | Number |
| BIGINT | Number |
| FLOAT, FLOAT4, FLOAT8, DOUBLE, DOUBLE PRECISION, REAL | Number |
| VARCHAR, CHAR, CHARACTER, STRING, TEXT | Text |
| DATETIME, TIMESTAMP, TIMESTAMP\_LTZ, TIMESTAMP\_NTZ, TIMESTAMP\_TZ | DateTime |
| DATE | Date |
| BOOLEAN | Boolean |
| TIME | Not supported |
| VARIANT, OBJECT, ARRAY, GEOGRAPHY, GEOMETRY | Not supported |
| BINARY, VARBINARY | Not supported |

## Mapping Google BigQuery Data Types with Data 360 Data Types

 
| Google BigQuery Data type | Data 360 Data Type |
| --- | --- |
| BIGNUMERIC | Number |
| FLOAT64 | Number |
| INT64 | Number |
| NUMERIC | Number |
| STRING | Text |
| DATE | Date |
| DATETIME | DateTime |
| TIMESTAMP | DateTime |
| BOOL | Boolean |
| BYTES | Not Supported |
| TIME | Not Supported |

## Mapping Redshift Data Types with Data 360 Data Types

 
| Redshift Data type | Data 360 Data Type |
| --- | --- |
| SMALLINT | Number |
| INTEGER | Number |
| BIGINT | Number |
| DECIMAL | Number |
| REAL | Number |
| DOUBLE PRECISION | Number |
| CHAR | Text |
| VARCHAR | Text |
| DATE | Date |
| TIMESTAMP | DateTime |
| TIMESTAMPZ | DateTime |
| BOOL | Boolean |
| GEOMETRY | Not Supported |
| GEOGRAPHY | Not Supported |
| HLLSKETCH | Not Supported |
| TIME | Not Supported |
| TIMETZ | Not Supported |
| VARBYTE | Not Supported |

## Mapping Databricks Data Types with Data 360 Data Types

 
| Databricks Data type | Data 360 Data Type |
| --- | --- |
| BIGINT | Number |
| SMALLINT | Number |
| INT | Number |
| TINYINT | Number |
| DECIMAL(p,s) | Number |
| DOUBLE | Number |
| FLOAT | Number |
| STRING | Text |
| DATE | Date |
| DATETIME | DateTime |
| TIMESTAMP | DateTime |
| INTERVAL | Not Supported |
| ARRAY | Not Supported |
| BOOL | Boolean |
| STRUCT | Not Supported |
| MAP | Not Supported |

#### See Also

- [_Salesforce Help_: Zero Copy Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&release=264.0.0&type=5 "The Data 360 zero copy data federation is the process of querying data from multiple, physically distinct data sources. This approch allows users to treat disparate systems as a single logical system, called a federation, while maintaining the autonomy of each system. Importantly, data federation avoids duplicating data across system boundaries.")