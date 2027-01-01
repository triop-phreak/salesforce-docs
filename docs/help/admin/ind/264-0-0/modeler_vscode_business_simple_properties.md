---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34a94dc3a6655f1094d1278c8276fe6b1db1db23b0741a98fbfdd84bb90b423d
title: Simple Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_simple_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_simple_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42a5b57d157e4c0bc4626f5475022352039233e35249557e2b836325954a890c
description: To associate the properties of a business object to the user interface elements, bind simple properties. You can manipulate simple properties by using the getter and setter functions.
products:
  - Consumer Goods
release: "264"
---
# Simple Properties

To associate the properties of a business object to the user interface elements, bind simple properties. You can manipulate simple properties by using the getter and setter functions.

The SimpleProperties node doesn’t have any attributes, but it consists of a list of SimpleProperty sub nodes. This table lists the attributes of SimpleProperty.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Attributes for SimpleProperty">
      <caption>Attributes for SimpleProperty</caption>
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6292e46">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6292e49">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6292e52">Value/Pattern</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6292e55">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e46 ">id</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e49 ">Specifies whether the simple property is the property that identifies the business
            object. You must define one simple property as the id property.</td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e52 ">Boolean.&nbsp;Default is false.</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e55 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e46 ">name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e49 ">Specifies the unique name of the simple property.</td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e52 ">—</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e55 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e46 ">type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e49 ">
            <p>Specifies the data type or also called the domain of the simple property. The Domains
              listed here exist in the Domain.xml file which can be reused. Domains are mapped against
              Salesforce data types.</p>
            <p>There are three base domain types used in the CG Cloud offline
              app:</p>
            <ul>
              <li>String domain type<ul>
                  <li>DomText (length: 256 characters)</li>
                  <li>DomString (length: 30 characters)</li>
                  <li>DomLongText (length: 2147483647 characters) </li>
                  <li>DomLongText (length: 2147483647 characters) </li>
                </ul>
              </li>
              <li>Decimal domain type<ul>
                  <li>DomDecimal (length: 15, 6)</li>
                  <li>DomPercentage (length: 6, 2)</li>
                  <li>DomMoney (length: 19, 6)</li>
                </ul>
              </li>
              <li>Toggle domain type, similar to picklists<ul>
                  <li>DomBool</li>
                  <li>DomPrdLogisticUnit</li>
                </ul>
              </li>
              <li>DomPKey</li>
              <li>DomSysStatus</li>
              <li>DomId</li>
              <li>DomDate</li>
              <li>DomSdoPhase</li>
              <li>DomInteger</li>
              <li>DomEmail</li>
            </ul>
            <p>Every Salesforce picklist needs a mapping to a toggle defined in the Domain contract
              if it is used in mobile app.</p>
            <p style="margin-bottom:0;"> Whenever a matching domain is used, reuse the domain
              instead of adding a new domain.</p>
          </td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e52 ">—</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e55 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e46 ">storable</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e49 ">Specifies whether the property can be stored in the database.</td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e52 ">Boolean.&nbsp;Default is false.</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e55 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e46 ">dataSourceProperty</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e49 ">
            <p>Specifies the mapping to a data source attribute. Enter the attribute name from the
              data source of the business object. </p>
            <p style="margin-bottom:0;">Every simple property which should be filled through
              data source fields should be mapped to a data source property.</p>
          </td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e52 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e55 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e46 ">nullable</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e49 ">
            <p>Add a nullable attribute to a SimpleProperty and set it to true. This updates the
              SimpleProperty with a NULL or empty value, even when a value is already specified.The sample
              code describes how to set the nullable attribute for a
              SimpleProperty:</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;SimpleProperty name="discount" type="DomPercentage" storable="true" dataSourceProperty="discount" nullable="true"/&gt;</code></pre>
          </td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e52 ">Boolean.&nbsp;Default is false.</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e55 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e46 ">blobTable</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e49 ">&lt;needs info&gt;</td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e52 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e55 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e46 ">blobPkeyField</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e49 ">Dependent property of blobTable.</td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e52 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d6292e55 ">No</td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
<SimpleProperties>
   <SimpleProperty name="MyTest" type="DomPKey" id="true" dataSourceProperty="MyTest" />
   <SimpleProperty name="Street" type="DomText" id="false" dataSourceProperty="Street" >
   <Events>
      <Event name="onChanged" eventHandler="onPropertyChanged" />
   </Events>
  </SimpleProperty>
</SimpleProperties>
```