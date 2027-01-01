---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a860d65282355305f414528125c34f9dde925794603548a2a4a2cd599f902f42
title: Distribution and Sync of Display Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_distribute_sync_display_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_distribute_sync_display_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17e116943b152b7b2c648070b3b282e822b3ba0ed1a27184dd117641df337a00
description: Sync the custom object and its fields to the CG Cloud offline mobile app. First add the custom object as a tracked object and then define the rules to sync object data to the mobile app.
products:
  - Consumer Goods
release: "264"
---
# Distribution and Sync of Display Object

Sync the custom object and its fields to the CG Cloud offline mobile app. First add the custom object as a tracked object and then define the rules to sync object data to the mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Use the Display object, with its sample data and permission settings, in the Salesforce org. Distribute and sync this new object to the Consumer Goods Cloud offline mobile app for sales reps to use on their mobile devices.

Identify the fields for use in the CG Cloud offline mobile app, and then define those fields as relevant for the mobile app in a field set.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_tip.png)

Tip A Salesforce org holds data for multiple countries or sales orgs. A mobile user or field rep typically works in one sales org per device per mobile app. This means that the field rep needs data only for their sales org. For this reason, the sales org field is ideal to filter records and limit the data to sync to the mobile device.

- **[Define a Sync Rule](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_define_sync_rule.htm&release=264.0.0&type=5)**  
    To distribute the Display object to the CG Cloud offline mobile app, sync the object to the mobile device by setting up a sync rule in the Sync Management app.