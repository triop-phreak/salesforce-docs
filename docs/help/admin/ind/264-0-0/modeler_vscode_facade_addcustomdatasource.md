---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69a3ee146699a2e3e767625979a6249aa6cdbb8db3563311ac14e001913ab2a5
title: addCustomDataSource(objectClassName, dataSource)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_addcustomdatasource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_addcustomdatasource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e97441abf88d4df93fbfcac4c1fe9adf403b4d6ddf4bd9c1aa89752950394e0d
description: Define a custom data source at runtime. Custom data sources are used when the normal data source mechanism can’t be applied. In the current framework, the data source name is derived from the business object name that uses this data source. Another use case could be that in certain situations, a data source that differs from the default data source configured for the business object must be used.
products:
  - Consumer Goods
release: "264"
---
# addCustomDataSource(objectClassName, dataSource)

Define a custom data source at runtime. Custom data sources are used when the normal data source mechanism can’t be applied. In the current framework, the data source name is derived from the business object name that uses this data source. Another use case could be that in certain situations, a data source that differs from the default data source configured for the business object must be used.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

objectClassName

Type: String

The name of the object class that uses the data source.

dataSource

Type: DataSource

An instance of the data source to be used.