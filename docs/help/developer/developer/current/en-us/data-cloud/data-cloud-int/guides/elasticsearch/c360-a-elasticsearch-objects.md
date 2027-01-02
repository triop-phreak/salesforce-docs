---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 847fdf6452c07c94cd48c9239393648ad48f621abd86d15c4473bcda34f07488
title: Elasticsearch Connector Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/elasticsearch/c360-a-elasticsearch-objects.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-elasticsearch-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ac3be98a0ac5128799cebec0668cb56e987f87c05acf24328dc0a7e90f90d44
products:
  - Data 360
---
# Elasticsearch Connector Objects

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Objects Supported

| Name                              | Description                                             |
| --------------------------------- | ------------------------------------------------------- |
| [IndexSettings](#indexsettings)   | General information about index settings                |
| [IndexTemplates](#indextemplates) | General information about index templates               |
| [XPackInfo](#xpackinfo)           | General information about the installed X-Pack features |

## IndexSettings

| Name                                 | Type    | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | ------- | -------- | ---------- | ---------- | ----------- |
| provided_name                        | String  | True     |            | No         |             |
| creation_date                        | String  | True     |            | No         |             |
| uuid                                 | String  | True     |            | No         |             |
| version                              | String  | True     |            | No         |             |
| routing                              | String  | True     |            | No         |             |
| lifecycle                            | String  | True     |            | No         |             |
| mode                                 | String  | True     |            | No         |             |
| routing_path                         | String  | True     |            | No         |             |
| sort                                 | String  | True     |            | No         |             |
| number_of_shards                     | String  | True     |            | No         |             |
| number_of_replicas                   | String  | True     |            | No         |             |
| number_of_routing_shards             | String  | True     |            | No         |             |
| check_on_startup                     | String  | True     |            | No         |             |
| codec                                | String  | True     |            | No         |             |
| routing_partition_size               | String  | True     |            | No         |             |
| load_fixed_bitset_filters_eagerly    | Boolean | True     |            | No         |             |
| hidden                               | Boolean | True     |            | No         |             |
| auto_expand_replicas                 | String  | True     |            | No         |             |
| merge                                | String  | True     |            | No         |             |
| search.idle.after                    | String  | True     |            | No         |             |
| refresh_interval                     | String  | True     |            | No         |             |
| max_result_window                    | Integer | True     |            | No         |             |
| max_inner_result_window              | Integer | True     |            | No         |             |
| max_rescore_window                   | Integer | True     |            | No         |             |
| max_docvalue_fields_search           | Integer | True     |            | No         |             |
| max_script_fields                    | Integer | True     |            | No         |             |
| max_ngram_diff                       | Integer | True     |            | No         |             |
| max_shingle_diff                     | Integer | True     |            | No         |             |
| max_refresh_listeners                | Integer | True     |            | No         |             |
| max_terms_count                      | Integer | True     |            | No         |             |
| max_regex_length                     | Integer | True     |            | No         |             |
| gc_deletes                           | String  | True     |            | No         |             |
| default_pipeline                     | String  | True     |            | No         |             |
| format                               | String  | True     |            | No         |             |
| final_pipeline                       | String  | True     |            | No         |             |
| analyze.max_token_count              | Integer | True     |            | No         |             |
| highlight.max_analyzed_offset        | Integer | True     |            | No         |             |
| analysis                             | String  | True     |            | No         |             |
| time_series                          | String  | True     |            | No         |             |
| unassigned.node_left.delayed_timeout | String  | True     |            | No         |             |
| priority                             | String  | True     |            | No         |             |
| blocks                               | String  | True     |            | No         |             |
| mapping                              | String  | True     |            | No         |             |
| similarity                           | String  | True     |            | No         |             |
| search                               | String  | True     |            | No         |             |
| indexing                             | String  | True     |            | No         |             |
| store                                | String  | True     |            | No         |             |
| translog                             | String  | True     |            | No         |             |
| soft_deletes                         | String  | True     |            | No         |             |
| indexing_pressure.memory.limit       | Integer | True     |            | No         |             |

[Return to Top](#objects-supported)

## IndexTemplates

| Name                             | Type    | ReadOnly | References | FilterOnly | Description                                                                                                                                                                                                                                             |
| -------------------------------- | ------- | -------- | ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name [KEY]                       | String  | False    |            | No         | Name of index template                                                                                                                                                                                                                                  |
| composed_of                      | String  | False    |            | No         | Array of index template names from which this template is composed                                                                                                                                                                                      |
| data_stream_allow_custom_routing | Boolean | False    |            | No         | Whether data stream allows custom routing                                                                                                                                                                                                               |
| data_stream_hidden               | Boolean | False    |            | No         | Whether data stream is hidden                                                                                                                                                                                                                           |
| data_stream_index_mode           | String  | False    |            | No         | Type of data stream to create                                                                                                                                                                                                                           |
| index_patterns                   | String  | False    |            | No         | Array of patterns to match index names to this template                                                                                                                                                                                                 |
| \_meta                           | String  | False    |            | No         | Optional user metadata about the index template                                                                                                                                                                                                         |
| priority                         | Long    | False    |            | No         | Priority to determine index template precedence when a new data stream or index is created. The index template with the highest priority is chosen. If no priority is specified the template is treated as though it is of priority 0 (lowest priority) |
| template_aliases                 | String  | False    |            | No         | JSON aggregate of aliases info for index or data stream.                                                                                                                                                                                                |
| template_mappings                | String  | False    |            | No         | Mapping for fields in the index                                                                                                                                                                                                                         |
| template_settings                | String  | False    |            | No         | Index settings for indices matched to templates                                                                                                                                                                                                         |
| version                          | Integer | False    |            | No         | Optional version number used to manage index templates externally                                                                                                                                                                                       |
| deprecated                       | Boolean | False    |            | No         | Optional mark of whether this template is deprecated                                                                                                                                                                                                    |

[Return to Top](#objects-supported)

## XPackInfo

| Name                           | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| build_hash                     | String   | True     |            | No         |             |
| build_date                     | Datetime | True     |            | No         |             |
| license_uid                    | String   | True     |            | No         |             |
| license_type                   | String   | True     |            | No         |             |
| license_mode                   | String   | True     |            | No         |             |
| license_status                 | String   | True     |            | No         |             |
| aggregate_metric_available     | Boolean  | True     |            | No         |             |
| aggregate_metric_enabled       | Boolean  | True     |            | No         |             |
| analytics_available            | Boolean  | True     |            | No         |             |
| analytics_enabled              | Boolean  | True     |            | No         |             |
| ccr_available                  | Boolean  | True     |            | No         |             |
| ccr_enabled                    | Boolean  | True     |            | No         |             |
| data_streams_available         | Boolean  | True     |            | No         |             |
| data_streams_enabled           | Boolean  | True     |            | No         |             |
| data_tiers_available           | Boolean  | True     |            | No         |             |
| data_tiers_enabled             | Boolean  | True     |            | No         |             |
| enrich_available               | Boolean  | True     |            | No         |             |
| enrich_enabled                 | Boolean  | True     |            | No         |             |
| eql_available                  | Boolean  | True     |            | No         |             |
| eql_enabled                    | Boolean  | True     |            | No         |             |
| frozen_indices_available       | Boolean  | True     |            | No         |             |
| frozen_indices_enabled         | Boolean  | True     |            | No         |             |
| graph_available                | Boolean  | True     |            | No         |             |
| graph_enabled                  | Boolean  | True     |            | No         |             |
| ilm_available                  | Boolean  | True     |            | No         |             |
| ilm_enabled                    | Boolean  | True     |            | No         |             |
| logstash_available             | Boolean  | True     |            | No         |             |
| logstash_enabled               | Boolean  | True     |            | No         |             |
| ml_available                   | Boolean  | True     |            | No         |             |
| ml_enabled                     | Boolean  | True     |            | No         |             |
| monitoring_available           | Boolean  | True     |            | No         |             |
| monitoring_enabled             | Boolean  | True     |            | No         |             |
| rollup_available               | Boolean  | True     |            | No         |             |
| rollup_enabled                 | Boolean  | True     |            | No         |             |
| searchable_snapshots_available | Boolean  | True     |            | No         |             |
| searchable_snapshots_enabled   | Boolean  | True     |            | No         |             |
| security_available             | Boolean  | True     |            | No         |             |
| security_enabled               | Boolean  | True     |            | No         |             |
| slm_available                  | Boolean  | True     |            | No         |             |
| slm_enabled                    | Boolean  | True     |            | No         |             |
| spatial_available              | Boolean  | True     |            | No         |             |
| spatial_enabled                | Boolean  | True     |            | No         |             |
| sql_available                  | Boolean  | True     |            | No         |             |
| sql_enabled                    | Boolean  | True     |            | No         |             |
| transform_available            | Boolean  | True     |            | No         |             |
| transform_enabled              | Boolean  | True     |            | No         |             |
| voting_only_available          | Boolean  | True     |            | No         |             |
| voting_only_enabled            | Boolean  | True     |            | No         |             |
| watcher_available              | Boolean  | True     |            | No         |             |
| watcher_enabled                | Boolean  | True     |            | No         |             |
| tagline                        | String   | True     |            | No         |             |

[Return to Top](#objects-supported)
