---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c691845145e9ba252bb5f25ec2cffef98501e6ef6d62364780601fbcfaa2955
title: Splunk Connector Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/splunk/c360-a-splunk-objects.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-splunk-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b61a4772046db5505208fe0bb5e3ed66c13e58bb084a316ad68d694bd20e71b6
products:
  - Data 360
---
# Splunk Connector Objects

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Objects Supported

| Name                                              | Description                                                                     |
| ------------------------------------------------- | ------------------------------------------------------------------------------- |
| [AlertsInInternalServer](#alertsininternalserver) | A dataset object in the example InternalServer data model.                      |
| [LookUpReport](#lookupreport)                     | An example lookup report representing a view based on a saved report in Splunk. |
| [UploadedModel](#uploadedmodel)                   | An example of a table object inside a data model.                               |

## AlertsInInternalServer

| Name                    | Type     | ReadOnly | References | FilterOnly | Description |
| ----------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| \_time                  | Datetime | False    |            | No         |             |
| component               | String   | False    |            | No         |             |
| date_hour               | Int      | False    |            | No         |             |
| date_mday               | Int      | False    |            | No         |             |
| date_minute             | Int      | False    |            | No         |             |
| date_month              | String   | False    |            | No         |             |
| date_second             | Int      | False    |            | No         |             |
| date_wday               | String   | False    |            | No         |             |
| date_year               | Int      | False    |            | No         |             |
| date_zone               | Int      | False    |            | No         |             |
| digest_mode             | Int      | False    |            | No         |             |
| dispatch_time           | Int      | False    |            | No         |             |
| host                    | String   | False    |            | No         |             |
| linecount               | Int      | False    |            | No         |             |
| log_level               | String   | False    |            | No         |             |
| priority                | String   | False    |            | No         |             |
| punct                   | String   | False    |            | No         |             |
| savedsearch_id          | String   | False    |            | No         |             |
| scheduled_time          | Int      | False    |            | No         |             |
| search_type             | String   | False    |            | No         |             |
| server_alert_actions    | String   | False    |            | No         |             |
| server_app              | String   | False    |            | No         |             |
| server_message          | String   | False    |            | No         |             |
| server_result_count     | Int      | False    |            | No         |             |
| server_run_time         | Double   | False    |            | No         |             |
| server_savedsearch_name | String   | False    |            | No         |             |
| server_sid              | String   | False    |            | No         |             |
| server_status           | String   | False    |            | No         |             |
| server_user             | String   | False    |            | No         |             |
| source                  | String   | False    |            | No         |             |
| sourcetype              | String   | False    |            | No         |             |
| splunk_server           | String   | False    |            | No         |             |
| suppressed              | Int      | False    |            | No         |             |
| thread_id               | String   | False    |            | No         |             |
| timeendpos              | Int      | False    |            | No         |             |
| timestartpos            | Int      | False    |            | No         |             |
| window_time             | Int      | False    |            | No         |             |

[Return to Top](#objects-supported)

## LookUpReport

| Name      | Type   | ReadOnly | References | FilterOnly | Description |
| --------- | ------ | -------- | ---------- | ---------- | ----------- |
| continent | String | False    |            | No         |             |
| country   | String | False    |            | No         |             |
| iso2      | String | False    |            | No         |             |
| iso3      | String | False    |            | No         |             |
| region_un | String | False    |            | No         |             |
| region_wb | String | False    |            | No         |             |
| subregion | String | False    |            | No         |             |

[Return to Top](#objects-supported)

## UploadedModel

| Name                  | Type     | ReadOnly | References | FilterOnly | Description |
| --------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| \_time                | Datetime | False    |            | No         |             |
| DEST_AIRPORT_ID       | Int      | False    |            | No         |             |
| DEST_AIRPORT_SEQ_ID   | Int      | False    |            | No         |             |
| DEST_CITY_MARKET_ID   | Int      | False    |            | No         |             |
| host                  | String   | False    |            | No         |             |
| linecount             | Int      | False    |            | No         |             |
| ORIGIN_AIRPORT_ID     | Int      | False    |            | No         |             |
| ORIGIN_AIRPORT_SEQ_ID | Int      | False    |            | No         |             |
| ORIGIN_CITY_MARKET_ID | Int      | False    |            | No         |             |
| punct                 | String   | False    |            | No         |             |
| source                | String   | False    |            | No         |             |
| sourcetype            | String   | False    |            | No         |             |
| splunk_server         | String   | False    |            | No         |             |
| timestamp             | String   | False    |            | No         |             |

[Return to Top](#objects-supported)
