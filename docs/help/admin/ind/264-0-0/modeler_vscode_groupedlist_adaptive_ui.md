---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a916d8f1ea33e87125f63ea4b6352700dceaaf926b903a2793cf30c358306bc3
title: GroupedList Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_groupedlist_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_groupedlist_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3b9a1b5dcf532d8dabb8a01ee6e01e662bf91249ca1119ad736238360437556
description: GroupedList manages list presentation, categorization, dynamic header counts, mandatory indicator prefixes, and row selection markers.
products:
  - Consumer Goods
release: "264"
---
# GroupedList Control

GroupedList manages list presentation, categorization, dynamic header counts, mandatory indicator prefixes, and row selection markers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The table lists the GroupedList attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Unique identifier of the control. | string | Yes | Uniqueness within contract. |
| dataSource | Source collection or list data path providing items to the control. | string (binding path) | Yes | Validated against context data source. |
| variant | Layout styling pattern. | legacy | v2 | No | v2 applies modern card styling. Requires schemaVersion >= 2.0. |
| styledGroupRow | Adds background shading and to group headers. | boolean (true | false) | No | Defaults to false. |
| showSelectedIndicator | Displays an active selection highlight ring on selected rows. | boolean (true | false) | No | Defaults to false. |

## Header Column Attributes (Col)

Inside <ItemListLayout><Header><Col>:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e207">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e210">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e213">Value or Pattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e216">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e219">Validation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e207 ">colSpan</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e210 ">Defines how many grid columns a header cell spans.</td>

            <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e213 ">integer (1)</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e216 ">No</td>

            <td data-label="Validation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e219 ">Defaults to 1. Ignored in legacy contracts.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e207 ">suffixBindingId</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e210 ">Binds a dynamic counter or string suffix next to column header text.</td>

            <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e213 ">string</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e216 ">No</td>

            <td data-label="Validation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e219 ">
              <p>Rendered in parentheses after the header text (for example, Products (12)).</p>
              <ul>
                <li>If the bound value is empty, only the header text is shown.</li>
                <li>The value must match the target of a &lt;Binding&gt; or &lt;Resource&gt; declared within the list's item bindings.</li>
                <li>Requires schemaVersion 2.0 or later.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Data Cell Attributes (Col outside Header)

Data cells the <Col> elements declared inside <ItemListLayout> outside of <Header> define individual row layout fields:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e301">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e304">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e307">Value or Pattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e310">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e313">Validation / Behavior</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e301 ">layoutType</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e304 ">Sets the text style and typography for the data cell in Adaptive UI.</td>

            <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e307 ">itemSemiBold18Default | itemRegular16Default | itemSemiBold16Action | itemRegular14Weak | itemRegular14Default | itemSemiBold14Default | itemBold14Default | itemAction</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e310 ">No</td>

            <td data-label="Validation / Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e313 ">
              <ul>
                <li>Using any of these values on a contract that renders in legacy mode (schemaVersion below 2.0 without uxMode="lumina" or uxMode="compatibility") fails the build.</li>
                <li>On schemaVersion 2.0 or later, any other layoutType value on a Col still builds but is reported as deprecated.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## GroupedList Item Bindings

Within item bindings, the following attributes and binding capabilities are available in Adaptive UI:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e374">Attribute / Target</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e377">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e380">Value or Pattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e383">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43949e386">Validation / Behavior</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute / Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e374 ">isMandatoryBinding</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e377 ">Evaluates a boolean field path to dynamically prefix an asterisk (*) to mandatory field labels.</td>

            <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e380 ">string (binding path)</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e383 ">No</td>

            <td data-label="Validation / Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e386 ">
              <ul>
                <li>Supported only on &lt;Binding&gt; elements of type Text or DomText.</li>
                <li>Using it on any other binding type fails the build.</li>
                <li>Requires schemaVersion 2.0 or later.</li>
                <li>The bound field is evaluated per list item, so the asterisk appears only on rows where the field resolves to true.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute / Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e374 ">Comma-separated bindingId on &lt;Col&gt; / &lt;Row&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e377 ">Groups multiple Button binding targets together.</td>

            <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e380 ">string </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e383 ">No</td>

            <td data-label="Validation / Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e386 ">
              <ul>
                <li>Renders as a single grouped pill of buttons.</li>
                <li>Targets whose value is empty, or that are hidden for the user's role, are automatically omitted.</li>
                <li>Classic UI / Legacy mode: Nothing renders for this multi-target bindingId pattern.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute / Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e374 ">text attribute on &lt;Binding type="Button"&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e377 ">Displays a field value as the button label.</td>

            <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e380 ">string </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e383 ">No</td>

            <td data-label="Validation / Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d43949e386 ">
              <ul>
                <li>Resolves dynamically to show that field as the button's label.</li>
                <li>Classic UI / Legacy mode: Ignored.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Sample XML Code

```
<GroupedList name="CustomerList" dataSource="ProcessContext::Customers[]" variant="v2" showSelectedIndicator="true" styledGroupRow="true">
  <Items name="Items">
    <Bindings>
      <Resource target="nameHeader" type="Label" id="HeaderID" defaultLabel="Title" />
      <Binding target="nameHeaderSuffix" binding="ProcessContext::count" />
      <Binding target="someTarget" type="Text" binding=".someBinding" bindingMode="ONE_WAY" isMandatoryBinding=".mandatory" />
    </Bindings>
    <ItemListLayout>
      <Default>
        <Header>
          <Col bindingId="nameHeader" suffixBindingId="nameHeaderSuffix" colSpan="2" align="left" />
        </Header>
      </Default>
    </ItemListLayout>
  </Items>
</GroupedList>
```