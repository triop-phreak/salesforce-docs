---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d714f6a22b731a2300da3b3eb693c4fd60b17ff8f89f22fa195a81cabe3fb3b
title: Record Type Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_map_recod_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5a9789f892ab3bb794b6c744026e38a7c81ea454881b4ceeb2bda939c4d1d20
description: After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly.
products:
  - Consumer Goods
release: "264"
---
# Record Type Mapping

After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table>

The fields that need to be mapped are mentioned in the table.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note In dataloader.io, after you map an unmapped field, enable lookup to map the corresponding lookupvalue that's specified in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107098e69">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107098e71">Unmapped Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107098e73">Field To Be Mapped</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107098e75">LookupValue</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Product Assortment Template</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">recordtype.name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Record Type ID</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Name</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Product Template</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">recordtype.description</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Record Type ID</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Description</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Calculation Schema Determination</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">calculation_schema__r.name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Calculation Schema</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Calculation Schema Name</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Pricing Condition Template</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">recordtype.description</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Record Type ID</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Description</td>
          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">search_strategy__r.name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Search Strategy</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Search Strategy Name</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Calculation Schema Step</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">calculation_schema__r.name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Calculation Schema</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Calculation Schema Name</td>
          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">pricing_condition_template__r.name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Pricing Condition Template</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Pricing Condition Template Name</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Key Type</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">Key_1__r.Name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Key 1</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Key Attribute Name</td>
          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">Key_2__r.Name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Key 2</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Key Attribute Name</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Search Strategy Step</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">search_strategy__r.name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Search Strategy</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Search Strategy Name</td>
          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">key_type__r.name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Key Type</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Key Type Name</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">System Number</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">system_fallback_number__r.Usage_Validate__c</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">System Fallback Number</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Usage Validate</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">System Number Segment</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">system_number__r.Usage_Validate__c</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">System Number</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Usage Validate</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Workflow State Transition</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">workflow__r.HKey</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Workflow</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d107098e69 ">Order Template</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">recordtype.description</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Record Type ID</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Description</td>
          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">signature_template__r.name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Signature Template</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Signature Template Name</td>
          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">system_number__r.Usage_Validate__c</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Mobile Number Definition</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Usage Validate</td>
          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">workflow__r.HKey</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Workflow</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Order Template Product Selector Group</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">order_template_id__r.HKEY</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Order Template Id</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Order Item Template</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">recordtype.description</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Record Type ID</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Description</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Order Item Order Template Association</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">order_item_template__r.name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Order Item Template</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Order Item Template Name</td>
          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">order_template__r.HKEY</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Order Template</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Signature Flow Step</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">signature_template__r.name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Signature Template</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Signature Template Name</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Promotion Template Hierarchy</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">Parent_Promotion_Template__r.HKey</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Parent Promotion Template</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>
          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">Child_Promotion_Template__r.HKey</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Child Promotion Template</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Promotion Template Tactic Template</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">Promotion_Template__r.HKey</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Promotion Template</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>
          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">tactic_template__r.name</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Tactic Template</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Tactic Template Name</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Data Type</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">recordtype.recordtypename</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Record Type ID</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Record Type Name</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Data Type Option</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">data_type__r.HKey</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Data Type</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Mobile App Picklist Mapping Extension</td>
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">ParentPicklist__r.HKEY</td>
            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Mobile Picklist Mapping</td>
            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>
          </tr>

          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Contract Payment Template</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">workflow__r.HKey</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Workflow</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d107098e69 ">Contract Template</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">recordtype.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Record Type Id</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Name</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">calculation_schema__r.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Customer Contract Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Name</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">workflow__r.HKey</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Workflow</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Customer Task Template</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">workflow__r.HKey</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Workflow</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Daily Report Template</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">workflow__r.HKey</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Workflow</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">recordtype.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Record Type Id</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Daily Report Template Activity</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">user_document_template__r.Description__c</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Daily Report Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Description</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">activity__r.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Activity</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Visit Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Job Definition Template</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">data_type__r.HKey</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Data Type</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">job_template__r.HKey</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Job Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Order Template Order Payment Template</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">order_template__r.HKey</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Order Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">order_payment_template__r.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Order Payment Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Order Payment Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Template Question</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">job_definition_list_template__r.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Activity Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Name</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">job_definition_template__r.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Job Definition Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Job Definition Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d107098e69 ">Tour Template Object Reference</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">tour_template__r.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Tour Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Tour Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">order_template__r.HKey</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Order Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">HKey</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">signature_template__r.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Signature Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Signature Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">visit_template__r.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Visit Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Visit Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Tour Template Tour Check</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">tour_template__r.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Tour Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Tour Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">tour_check__r.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Tour Check</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Check Name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d107098e69 ">Route Template</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">visit_template__r.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Visit Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Visit Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">tour_template__r.name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Tour Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Tour Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e69 ">Segmentation Rule Definition Column</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">segmentation_rule_def__r</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Segmentation Rule Definition</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Segmentation Rule Definition Name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d107098e69 ">Order Item Inventory Transaction</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">Order_Item_Template__r.Name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Order Item Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Order Item Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">Inventory_Control_Template__r.Name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Inventory Control Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Inventory Control Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">Inventory_Transaction_Template__r.Name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Inventory Transaction Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Inventory Transaction Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d107098e69 ">Order Payment Inventory Transaction</td>

            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">Order_Payment_Template__r.Name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Order Payment Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Order Payment Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">Inventory_Control_Template__r.Name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Inventory Control Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Inventory Control Template Name</td>

          </tr>
          <tr class="">
            <td data-label="Unmapped Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e71 ">Inventory_Transaction_Template__r.Name</td>

            <td data-label="Field To Be Mapped" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e73 ">Inventory Transaction Template</td>

            <td data-label="LookupValue" class="slds-cell-wrap" style="vertical-align:top;" headers="d107098e75 ">Inventory Transaction Template Name</td>

          </tr>

        </tbody>
      </table>