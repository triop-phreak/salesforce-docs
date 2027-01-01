---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 765fa242e8875c6f836cec6b05b84132a2601a6ef4120e1321d6a974e74cb44d
title: removeCustomDataSource(objectClassName)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_removecustomdatasource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_removecustomdatasource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 464b43dc830e2443ffb2af3bd08ff5cc867761a41d4b70534a0ea310acb4d48e
description: Custom data sources are used when the normal data source mechanism can't be applied. In the current framework, the data source name is derived from the business object name that uses this data source. Another use case could be that in certain situations a data source that differs from the default data source configured for the business object must be used. removeCustomDataSource() removes such a mapping and restores the default.
products:
  - Consumer Goods
release: "264"
---
# removeCustomDataSource(objectClassName)

Custom data sources are used when the normal data source mechanism can't be applied. In the current framework, the data source name is derived from the business object name that uses this data source. Another use case could be that in certain situations a data source that differs from the default data source configured for the business object must be used. `removeCustomDataSource()` removes such a mapping and restores the default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

objectClassName

Type: String

The name of the object class that was using a custom data source.