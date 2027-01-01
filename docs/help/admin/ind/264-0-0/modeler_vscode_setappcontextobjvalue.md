---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1523870cb94272732d9ebfc739448b8a974f70addcbf54c1e078603320fff93b
title: ApplicationContext.setOnGroup(<settingsGroup>, <setting>, <value>)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_setappcontextobjvalue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_setappcontextobjvalue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab6023ab4c99bdf830ae2eab3075e79db5c2d7c9f7c51b11b865d5e2baa471ac
description: The ApplicationContext.setOnGroup(<settingsGroup>, <setting>, <value>) method sets the client ID for the Google Map widget as ApplicationContext.setOnGroup("mapSettings", "client", <value>). This updates the settings of Google Maps API.
products:
  - Consumer Goods
release: "264"
---
# ApplicationContext.setOnGroup(<settingsGroup>, <setting>, <value>)

The ApplicationContext.setOnGroup(<settingsGroup>, <setting>, <value>) method sets the client ID for the Google Map widget as ApplicationContext.setOnGroup("mapSettings", "client", <value>). This updates the settings of Google Maps API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Returns

- true: if the call is successful.
- error: if setting the value isn’t possible.