---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 100b7bdb5f280adbe6119e85407b38104a75ec33a7673f639a6e4a6ba61a13ee
title: dataSourceLinks Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_json/guides/bi-dbjson-datasourcelinksproperties.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-datasourcelinksproperties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bba4b3263a20de63c4bb1a27698aad1e255aa70f5b95f813a37ae317b42863d
products:
  - CRM Analytics
---

# dataSourceLinks Properties

The `dataSourceLinks` key defines all data source connections for the dashboard. It contains a separate node for each connection. Each connection has properties about each data source.

| Property Name | Type   | Details                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fields`      | Array  | List of data sources included in the connection. Each data source contains the following properties. <ul><li>dataSourceName: API name of the dataset or ID of the static step.</li><li>dataSourceType: The type of data source: "`dataset`" for a dataset or "`static`" for a static step.</li><li>fieldName: Name of the field used to match records between the data sources.</li></ul> Included in the Dashboard Designer's user interface. |
| `label`       | String | Display label for the data source connection. Included in the Dashboard Designer's user interface.                                                                                                                                                                                                                                                                                                                                             |
| `name`        | String | API name of the data source connection. Not included in the Dashboard Designer's user interface.                                                                                                                                                                                                                                                                                                                                               |
