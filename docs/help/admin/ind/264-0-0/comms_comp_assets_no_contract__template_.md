---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9040e935b38453153afa784211c4914d933bfc825a0b019472a265e3322809c8
title: comp-assets-no-contract (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_comp_assets_no_contract__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7edd7ace1ba7cc6dce1b36a1d6889fd4c02db4c58981bf21ea3b7a772db03038
description: The comp-assets-no-contract template provides space for assets that are not associated with contracts on the cards-based Assets and Review Cart Visualforce pages.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# comp-assets-no-contract (template)

The comp-assets-no-contract template provides space for assets that are not associated with contracts on the cards-based Assets and Review Cart Visualforce pages.

In ​Salesforce Industries Communications, Media, and Energy Summer '18, the comp-assets-no-contract template was modified to show assets only after the data source has loaded.

**Template Type**

Cards

**Code**

HTML

**Image**

None

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following change to the HTML in the Card Designer.

In CME Winter '18, keep the following:

```
<div class="slds-grid slds-grid_vertical-align-center slds-grid_align-center" ng-if="!records || records.length === 0 ">
```

In CME Summer '18, replace the above HTML with the following HTML to use translation features:

```
<div class="slds-grid slds-grid_vertical-align-center slds-grid_align-center" ng-if="datasourceStatus.status === 'loaded' && (!records || records.length === 0 )">
```