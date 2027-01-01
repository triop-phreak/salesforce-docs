---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1ec9135ec0be34d8844fe0b496866958df150dc83fce9929c0edcb425daf167
title: Standard Format
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_standard_datasource_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_standard_datasource_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77927870c95a07c0e0b2512eef7bc533edcbe5bd02b29c85b8e2747f9bb20a5c
description: Use the standard format for all new datasource contracts. To use the standard format, set the external attribute in the <DataSource> tag to False.
products:
  - Consumer Goods
release: "264"
---
# Standard Format

Use the standard format for all new datasource contracts. To use the standard format, set the external attribute in the `<DataSource>` tag to False.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited Editions</strong></td></tr></tbody></table>

These element descriptions reflect the structure and attributes of the underlying XML.

```
<!-- Each data source has a name that acts as a unique identifier.-->
<DataSource Name="DsBoCall" businessObjectClass="BoCall" external="False" editableEntity="ClbMain" schemaVersion="2.0">
<!-- Each data source has a number of attributes used for selecting columns.-->
 <Attributes>
<!--Each attribute has a name that acts as a unique identifier, the name of the table of the attribute as well as the corresponding column of the table.-->
    <Attribute name="PKey" table="ClbMain" column="PKey" />
    <Attribute name="BpaMainPKey" table="ClbMain" column="BpaMainPKey" />
    <Attribute name="VisitType" table="ClbMeta" column="MetaType" />
    <DerivedAttribute name="isChanged" Type="Boolean" value="False" />
    <Attribute name="Longitude" table="SysLocation" column="Longitude" />
    <Attribute name="Latitude" table="SysLocation" column="Latitude" />
 </Attributes>

<!-- Each data source has a number of entities used for selecting tables.-->
 <Entities>
<!--Each entity is a table having a name that acts as a unique identifier and might have an alias, too. Additionally the primary table has an idAttribute. →
    <Entity name="ClbMain" alias="" idAttribute="PKey"/>
    <Entity name="ClbMeta" alias="">
<!--An entity that has no idAttribute needs to have a join-statement.-->
      <Join Type="inner">
<!--Join statements could either be defined as SimpleJoin or ComplexJoin.-->
        <SimpleJoin>
<!--A SimpleJoin has a number of simple conditions.There are different comparators which can be used in these conditions:
"eq" (equal), ==
"ne" (not equal), <>
"lt" (lower than), <
"le" (lower or equal), <=
"gt" (greater than), >
"ge" (greater or equal), >=
-->
          <Condition leftSideValue="ClbMain.ClbMetaPKey" comparator="eq" rightSideType="Attribute" rightSideValue="ClbMeta.PKey"/>
          <Condition leftSideValue="ClbMeta.SalesOrg" comparator="eq" rightSideType="Parameter" rightSideValue="#SalesOrg#"/>
        </SimpleJoin>
<!--A ComplexJoin defines the join-statement directly as a text.-->
        <ComplexJoin><![CDATA[
         ClbMain.ClbMetaPKey =ClbMeta.PKey
        ]]></ComplexJoin>
      </Join>
    </Entity>
      <Entity name="SysLocation" alias ="">
        <Join Type="left outer">
        <ComplexJoin><![CDATA[
          ClbMain.PKey =SysLocation.ReferencePKey
        ]]></ComplexJoin>
      </Join>
    </Entity>
 </Entities>
<!--A data source could also have some QueryConditions which are directly defined as a text.-->
 <QueryCondition><![CDATA[
  ClbMain.PKey = #callPKey#
 ]]></QueryCondition>
<!-- A data source could have some OrderCriteria.-->
 <OrderCriteria>
<!--OrderCriteria contains a number of OrderCriterions. Each OrderCriterion has an Entity (table), an attribute which has to be defined as an attribute, as well as the direction of ordering (e.g. ASC =Ascending). →
    <OrderCriterion entity="ClbMeta" attribute="VisitType" direction="ASC"/>
    <OrderCriterion entity="SysLocation" attribute="Longitude" direction="DESC"/>
 </OrderCriteria>
 <Parameters>
    <Parameter name="callPKey" type="TEXT"/>
 </Parameters>
</Datasource>
```