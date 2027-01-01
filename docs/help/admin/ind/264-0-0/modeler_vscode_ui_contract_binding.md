---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1f7aa379643236dc62a2a120769ec0c9064455dcb731cab73154d8ceec9a051
title: Binding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_contract_binding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_binding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 199e5e41bc6cb079e8cc1590bf98503b0c45f751a64cf10d8a7b0cd1bdf06fb4
description: You can use the Binding to bind values from the objects to the UI. Different binding modes are used to control the updating process of the values in the UI and objects.
products:
  - Consumer Goods
release: "264"
---
# Binding

You can use the `Binding` to bind values from the objects to the UI. Different binding modes are used to control the updating process of the values in the UI and objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Attributes

These attributes are available for the `Binding` element.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40744e79">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40744e82">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40744e85">Values</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40744e88">Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">target</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 ">Describes the actual UI element.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">Depends on the UI element, that is, title, Info, Text, Image.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 ">Defines how the resource is shown.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">Info, Text, Label, Image.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">binding</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 "> Source of the binding.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">For example, "ProcessContext::luOrderItemMeta.text"</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">yes (no if target="DataSource" and the desired data source is a toggle -- see
              toggleId)</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">bindingMode</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 ">Binding mode used to control the updating process.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">ONE_TIME, ONE_WAY, TWO_WAY</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">No, defaults to ONE_TIME</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">toggleId</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 ">
              <p>Identifier of a domain. Note that domains are typically synchronized from the
                Web model via the &lt;DomainRepository&gt; contract. The corresponding target is often
                (but not always) "DataSource".</p>
              <p style="margin-bottom:0;">If type="Dynamic", the toggleId is the data source
                attribute, which specifies the actual toggleId. If the actual type isn’t a domain,
                then the toggleId attribute in the corresponding data source record is
                empty.</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">For example, "CountryState" for DomCountryState</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">format</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 "> Only applies if type="Decimal". Number of places both sides of the
              decimal.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">[n].[n]</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">typeField</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 ">Applies to lists. If type="Dynamic", the typeField is the data source
              attribute, which specifies the actual type.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">A data source attribute</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">minBinding</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 ">Applies to lists. If type="Dynamic", Indicates the field in the data structure
              that contains the minimum allowed value. Only used for date and numeric
              fields.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">string</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">maxBinding</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 ">Applies to lists. If type="Dynamic". Indicates the field in the data structure
              that contains the maximum allowed value. Only used for date and numeric
              fields.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">string</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">stepSizeBinding</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 "> Applies to lists. If type="Dynamic". Indicates the field in the data structure
              that contains the step size value. Only used for numeric fields.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">string</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">formatBinding</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 ">Applies to lists. If type="Dynamic". Indicates the field in the data structure
              that contains the format information.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">string</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">stepperEnabledBinding</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 ">Applies to lists. If type="Dynamic". Indicates the field in the data structure
              that contains the information, if the stepper controls are shown. Only used for
              numeric fields.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">string</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e79 ">stepperCorrelationId</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e82 ">Applies to lists. Links the input areas of the two lists shown in the
              UI.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e85 ">string</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d40744e88 ">No</td>

          </tr>
        </tbody>
      </table>

## bindingModes

 
| bindingMode | Description |
| --- | --- |
| ONE\_WAY | Updates the value shown in the UI, if the value in the object changes. |
| TWO\_WAY | Updates both (the value shown in the UI and the value in the object) if one of the values changes. |
| ONE\_TIME | The value in the object is written once into the UI. Nothing is updated if one of the values changes. |

This code sample shows the usual XML syntax.

```
<Bindings>
<Bindingtarget="Value"binding="ProcessContext::luOrderItemMeta.text"bindingMode="TWO_WAY"/>
</Bindings>
```