---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47d801f72a281c07b8f6fe00ef9dee821c35d9da8989d68c6d63f49e1268d5b5
title: loadJSONFileAsync(path)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_loadjsonfileasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_loadjsonfileasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ea12793c9ba0b29138f6c96d75de2cd202c08ac1bf4d545c84c97f87477f68a
description: Test plugins that load JSON files in the reference application. The method reads the file from the given path, parses it, and returns a correctly formed JSON object. loadJSONFileAsync() is a convenience method to work with JSON objects. It uses the standard Facade method loadFileAsync(path).
products:
  - Consumer Goods
release: "264"
---
# loadJSONFileAsync(path)

Test plugins that load JSON files in the reference application. The method reads the file from the given path, parses it, and returns a correctly formed JSON object. `loadJSONFileAsync()` is a convenience method to work with JSON objects. It uses the standard Facade method `loadFileAsync(path)`.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

path

Type: ListObject

The list to save.

## Return Value

A parsed JSON object.