---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72a88ff64735c8b804f43c875b00d18175547a03249ba5c720035c98dac6b491
title: Translate Order Template Picklist Values (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_translation_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_translation_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7b81e13a842dd6377e5533e154b7d0a24932407197773bfa4c3f3b6019b941a
description: Add translations for the picklist values in the Compute Price field in the Order Template object.
products:
  - Consumer Goods
release: "264"
---
# Translate Order Template Picklist Values (Enhanced Model)

Add translations for the picklist values in the Compute Price field in the Order Template object.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

The Order Template object is part of the Consumer Goods Cloud Enhanced Model, which is delivered as a managed package.

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42359e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42359e74 ">To configure translations for picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42359e74 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Translate**.
2. Select the language as **English**, setup component as **Picklist Value** and object as **Order Template**.
3. In the Picklist Value Label Translation column, for picklist value 4, enter Offline (Button), and for picklist value 5, enter Offline (Edit Mode) for the Compute Price field.
4. Save your changes.

To prepare the picklist definitions for the offline mobile app, run the `PicklistAttributesMappingBatch` job or run this script manually:

```
cgc_sync.PicklistAttributesMappingBatch p = new cgc_sync.PicklistAttributesMappingBatch(); 
Id batchJobId = Database.executeBatch(p, 1);
```