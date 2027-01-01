---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29c40dfa02be2a7dbbae121421e9ec8e9c02912540795ad81275bd1bcb06d2c0
title: Entities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_entities_datasource_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_entities_datasource_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b18a434f38b13bac68ecc32a94f9e20b64511cd809a69aba2fcdc11d0069f548
description: Use entities to specify the tables to fetch the data columns from.
products:
  - Consumer Goods
release: "264"
---
# Entities

Use entities to specify the tables to fetch the data columns from.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

You can use one or more entities in a datasource contract but you can specify only one of the entities as the main or editable entity in the DataSource element. Then, you can use the `Join` element to define additional entities.

To map object properties to the columns of the editable entities, you can also define `editableEntity` in the root node of external datasource contracts.

```
<Entities>
   <Entity name="PrdProduct" alias="" idAttribute="PKey" />
</Entities>
```

The `Entities` element has no attributes, it contains only the `Entity` element. Use these attributes to define an `Entity` element.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59783e84">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59783e87">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59783e90">Value</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59783e93">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d59783e84 ">
            <code>name</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59783e87 ">Specifies the unique name of the entity or database table.</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d59783e90 ">—</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d59783e93 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d59783e84 ">
            <code>alias</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59783e87 ">When you use the same entity or database table more than once in the datasource
            contract, use the alias attribute to distinguish the specific usages from each
            other.</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d59783e90 ">—</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d59783e93 ">Yes, if the same database table is usedmore than once.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d59783e84 ">
            <code>idAttribute</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59783e87 ">
            <p>If the entity is an editable entity, use this attribute to specify the column to
              make this a unique record in the database, such as id or pKey. For example,
            </p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;Entity name="ClbMain" alias="" idAttribute="PKey"/&gt;</code></pre>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d59783e90 ">Name of a table attribute.</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d59783e93 ">Yes, if the entity is specified in <code>editableEntity</code> in DataSource.</td>

        </tr>
      </tbody>
    </table>

Within an `Entity` element, use the `Join` element to specify the type of join clause between two entities. Supported types of join clauses are inner, left, and outer. For example,

```
<Entity name="PrdProposalAuthListBpaCategoryModule" alias="" >
   <Join Type="inner">
   </Join>
</Entity>
```

To define additional relations between entities in a `Join` element, you can use `SimpleJoin` with conditions and `ComplexJoin` nodes.

- `SimpleJoin` - Use to specify one or more modeled relations between entities that are matched using a comparison operator.
    
    For example,
    
    ```
    <Join Type="inner">
       <SimpleJoin>
         <Condition leftSideValue="PrdProposalAuthListPrdRel.Category" comparator="eq" rightSideType="Attribute" rightSideValue="PrdProposalAuthListBpaCategoryModule.Category" />
         <Condition leftSideValue="PrdProposalAuthListPrdRel.ListingModule" comparator="eq" rightSideType="Attribute" rightSideValue="PrdProposalAuthListBpaCategoryModule.ListingModule" />
         <Condition leftSideValue="PrdProduct.PKey" comparator="eq" rightSideType="Attribute" rightSideValue="PrdLogisticAbstract.ProductPKey" />
       </SimpleJoin>
    </Join>
    ```
- `ComplexJoin` - Use to specify the relation between entities with a SQL code snippet. ComplexJoin nodes contain only a CDATA section with the SQL code.
    
    Example 1
    
    ```
    <Join Type="inner">
      <ComplexJoin>
        <![CDATA[
        PrdSales.#criterionAttribute# = PrdGroup.Id #addCond_criterionFilterValue#
        ]]>
      </ComplexJoin>
    </Join>
    ```
    
    Example 2
    
    ```
    <ComplexJoin>
        <![CDATA[
        (IvcTAMeta.TaControl <> 'Neutral' OR IvcTAMeta.TaType = 'Balance')
        ]>
    </ComplexJoin>
    ```