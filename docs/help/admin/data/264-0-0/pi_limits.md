---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 805edf59437c9b6165e3b266ffdb33260040b8506d15f32862c483561d990310
title: Limits and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8db2ef38857277c75cb6afc9f0a9da11a39cc5f2da6c8ae71b1ec4277cf4eab
description: Review the limits that apply to Apromore to plan your implementation and avoid hitting system thresholds.
products:
  - Data 360
release: "264"
---
# Limits and Considerations

Review the limits that apply to Apromore to plan your implementation and avoid hitting system thresholds.

## Data Upload, Import, ETL, and Event Logs

These limits affect how much data you can bring into Apromore, transform with extract, transform, and load (ETL) pipelines, or store in an event log.

 
| Limit | Description |
| --- | --- |
| Maximum events in one event log | Configurable per license tier. If a log is above the maximum event count (Transactions Per Log or TPL), the oldest rows (based on start and end timestamps) are ignored, and only the most recent rows are ingested. |
| Maximum upload file size | 2 GB. Files that exceed the limit are rejected. |

## Event Log Export

These limits affect how much data you can download from Apromore at one time.

 
| Limit | Description |
| --- | --- |
| Maximum rows per export | 1,000,000 rows per export, for up to 150 columns. If a log contains more rows and you don't specify a range, only the first 1,000,000 rows export, and a warning appears. Exporting a range larger than 1,000,000 rows is blocked. |
| Export row range | To export large logs in batches, specify a From row and a To row. |

## Filters

 
| Limit | Description |
| --- | --- |
| Maximum criteria in a single filter | 20 criteria. Adding a 21st criterion is blocked. Simplify or split your filter to stay within this limit. |
| Filter criteria rows in a dashboard metadata widget | 10 filter criteria rows. Adding more than 10 filter criteria rows isn't supported in the metadata widget. |
| Selected categorical values in dashboard quick filters | 50 selected categorical values. Reduce the number of selected values or use a broader filter if you exceed this limit. |

## Dashboards

 
| Limit | Description |
| --- | --- |
| Log files per dashboard | 20 log files. Adding a 21st log is blocked. |
| Data sources per widget | 5 data sources per widget. |
| Views per dashboard | 10 views per dashboard. Creating an 11th view is blocked. |
| Widgets per dashboard view | 50 widgets per view. Adding a widget after reaching 50 is blocked. |
| 3D chart axis categories | 20 categories per axis by default. Use filters or grouping if your data contains more categories. |

## Simulation

These limits prevent simulations from running indefinitely or producing unrealistic results. They're triggered when thresholds are exceeded, usually because of modeling issues such as infinite loops, incorrect arrival times, or resource overloads. To increase a limit, contact Salesforce Support.

  
| Limit | Default | Error message |
| --- | --- | --- |
| Maximum Business Process Model and Notation (BPMN) elements processed in one simulation | 2,000,000 | Maximum number of elements allowed to simulate across all process instances reached. |
| Maximum simulation duration | 5 years | The time frame for this simulation exceeds the limit (5 years). |
| Maximum period to generate new process instances | 1,000 days | Arrival rate too long – process instances started over maximum allowed period. |
| Maximum tasks in a single resource queue | 10,000 activities | Maximum task queue size limit reached for a resource. |
| Maximum process instances per scenario | 20,000 cases | — |
| Maximum resources per role | 1,000 resources | Allowed number of resources in one pool exceeded. |
| Maximum roles per scenario | 1,000 roles | — |

## Data and Metadata

 
| Limit | Description |
| --- | --- |
| Column name length | 255 bytes maximum. The UI truncates names at around 60 characters. Use concise, meaningful column names. |
| Date format string length | 64 characters maximum. Use standard date and time formats, such as ISO 8601, rather than long custom patterns. |
| Text or string cell value | 255 characters recommended. 65,500 characters maximum. Very long values affect storage and UI readability. |
| Integer value range | 8-byte signed integer range. Whole numbers outside this range can't be stored accurately. |
| Decimal value range | 8-byte double-precision floating point. Apromore rounds extremely large or highly precise decimal values. |

## Agentforce

 
| Limit | Description |
| --- | --- |
| Distinct values in a response | 10 distinct attribute values. This limit prevents long lists of distinct values in a response. |
| Number of user prompts | Up to 1,000 prompts per user per day. This limit prevents submitting too many prompts. |

## Process Discoverer Views

 
| Limit | Description |
| --- | --- |
| Process discoverer views per server | 5,000 views. Administrators archive or delete views when the inventory reaches this limit. |
| Custom property columns in the inventory | 10 columns. Prioritize the most important columns if you reach this limit. |