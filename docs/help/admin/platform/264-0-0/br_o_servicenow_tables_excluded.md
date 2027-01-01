---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 696985b1948ac642415afc464314f45f92b3d3dfb4aaf359af66043d3f4d01e4
title: Tables Excluded from ServiceNow Backups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_tables_excluded.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_tables_excluded.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 200df7ab349f70d5031c85957f07d1617f6a8f0e51be787bb210c5e03011a297
description: When planning backups for ServiceNow, review the tables you can exclude.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Tables Excluded from ServiceNow Backups

When planning backups for ServiceNow, review the tables you can exclude.

These tables contain system data or non-mission-critical data that is not crucial to backup. Excluding these tables allows backups to complete within a reasonable time frame and reduce overloading the ServiceNow platform, preserving instance performance. The following tables are excluded from backups.

## Prefixed System Tables

- ar\_
- ecc\_
- gcf\_external\_staging
- ml\_
- nlq\_
- pa\_
- syslog
- sys\_replication\_queue
- ts\_
- v\_
- ua\_

## System Tables

- sys\_api\_stats
- sys\_api\_stats\_requestor
- sys\_app\_quota
- sys\_cache\_build\_pattern
- sys\_cluster\_node\_stats
- sys\_cluster\_state
- sys\_event\_processor
- sys\_import\_set
- sys\_import\_set\_row (and all tables that extend)
- sys\_mutex\_pattern
- sys\_notif\_stats
- sys\_number\_counter
- sys\_outbound\_http\_log
- sys\_pattern
- sys\_query\_pattern
- sys\_rate\_limit\_rules
- sys\_script\_pattern
- sys\_status
- sys\_transaction\_pattern
- sys\_trend
- sys\_trigger
- sys\_user\_session
- sysevent
- sysevent0000
- sysevent0001
- sysevent0002
- sysevent0003
- sysevent0004
- sysevent0005
- sysevent0006
- sysevent\_queue\_stats
- sysevent\_queue\_stats\_node\_detail

## Global Tables

- aa\_performance\_statistics
- asset\_job\_log
- em\_batch\_map
- import\_set\_flow\_engine\_context
- jrobin\_archive
- jrobin\_database
- jrobin\_datasource
- jrobin\_definition
- jrobin\_graph
- jrobin\_graph\_line
- jrobin\_graph\_set
- jrobin\_graph\_set\_member
- jrobin\_shard
- jrobin\_shard\_location
- plan\_execution
- plan\_mysql
- plan\_oracle
- scheduled\_import\_set
- sn\_app\_insights\_aggregates
- sn\_app\_insights\_ecc\_queue
- st\_license\_detail\_metric
- st\_sys\_design\_system\_icon
- svc\_recomputation\_log
- sys\_concurrent\_import\_set
- sys\_concurrent\_import\_set\_job
- sys\_execution\_context
- sys\_execution\_plan
- sys\_flow\_context\_chunk\_archive
- sys\_flow\_report\_doc\_chunk\_archive
- sys\_import\_set\_execution
- sys\_import\_set\_row\_error
- sys\_import\_set\_run
- sys\_multi\_import\_set
- sys\_parallel\_data\_loader\_execution\_context
- sys\_rest\_insert\_multiple
- sys\_rest\_insert\_multiple\_column\_mapping
- sys\_robust\_import\_set\_transformer
- text\_search
- ua\_app\_family
- ua\_app\_usage
- ys\_watermark

## Attachment Tables

The Attachment API is used to retrieve attachments from the ServiceNow instance.

- sys\_attachment\_doc
- sys\_attachment\_doc\_v2

## Metric Tables

- metric0
- \_metric\_

## Audit Tables

- sys\_audit
- sys\_audit\_delete

## Log Tables

- log0
- log\_entry0
- log\_message\_
- log\_rows0
- log\_transaction0

## Unauthorized Tables

These out of the box tables are not accessible via the REST API. To allow the REST APIs to read them, configure the table application access setting “Allow access to this table via web services”. More information is available at [ServiceNow](https://developer.servicenow.com/dev.do#!/learn/learning-plans/zurich/servicenow_administrator/app_store_learnv2_securingapps_zurich_application_access_web_services).

- appsec\_domain\_listing
- appsec\_hardening\_configurations
- appsec\_hardening\_guide\_categories
- appsec\_isc\_banner\_configuration
- appsec\_isc\_event\_configuration
- appsec\_security\_dashboard\_event\_logs
- appsec\_security\_notification\_list
- appsec\_security\_notification\_type
- clone\_cleanup\_script
- clone\_data\_exclude
- clone\_data\_preserver
- clone\_profile\_cleanup\_scripts
- clone\_profile\_exclusions
- clone\_profile\_preservers
- global
- gsw\_change\_log
- gsw\_content
- gsw\_content\_group
- gsw\_content\_information
- gsw\_status\_of\_content
- multi\_factor\_browser\_fingerprint
- multi\_factor\_criteria
- pa\_filters
- password\_policy
- plan\_execution
- plan\_mysql
- plan\_oracle
- sn\_appclient\_store\_outbound\_http\_quota
- sn\_appcreator\_app\_template
- sys\_coalesce\_strategy\_deferred
- sys\_geocoding\_request
- sys\_index
- sys\_index\_explain
- sys\_offline\_app
- sys\_package
- sys\_package\_dependency\_item
- sys\_package\_dependency\_m2m
- sys\_plugins
- sys\_querystat
- sys\_stage\_storage\_alias
- sys\_storage\_alias
- sys\_storage\_table\_alias
- sys\_store\_app
- sys\_table\_partition
- sys\_upgrade\_history\_log
- syslog\_app\_scope
- syslog\_email
- ua\_instance\_state\_config
- v\_expression\_cache
- v\_private\_cache
- v\_shared\_cache

## Shadow Tables

Shadow tables are created to support Rollbacks denoted with a "$" in the table name.

## Non-standard Tables

- Tables with multi primary keys.
- Tables using a non 32 character GUID primary key, instead of the default sys\_id.

## Table Rotations and Table Extensions

These tables tend to create very large data sets and contain non mission critical data.

- [Table rotations](https://www.servicenow.com/docs/bundle/xanadu-platform-administration/page/administer/platform-performance/concept/c_TableRotation.html) provide performance optimizations to manage large data sets by rotating tables in partitions or shards, allowing older data to be systematically archived while maintaining system efficiency.
- [Table extensions](https://www.servicenow.com/docs/bundle/xanadu-platform-administration/page/administer/managing-data/concept/table-extension.html) provide partitions or shards to preserve data sets for extended periods without overwriting.

## Remote Tables

[Remote tables](https://www.servicenow.com/docs/bundle/washingtondc-servicenow-platform/page/administer/remote-tables/concept/remote-tables.html) connect to third-party sources, another instance, or other tables via script definitions. Remote tables are “copies” of external data cached in memory. The external data lives in memory in read-only mode, which makes the data temporary within the remote table.