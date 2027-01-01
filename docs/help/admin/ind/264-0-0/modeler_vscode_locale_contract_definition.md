---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ead370b7204fea5f74b55e82445c9d67e422a7fedcf84c0ea4533afec764606f
title: Locale Contract Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_locale_contract_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_locale_contract_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c6ddab47ba96a12f56c81a22269bcabe6c96cae3a9e1d40acd28260da777a17
description: The locale contract in the src/Locale folder consists of simple label id-to-text mappings. The label definitions and translations in the locale contract are segregated into multiple label sections.
products:
  - Consumer Goods
release: "264"
---
# Locale Contract Definition

The locale contract in the src/Locale folder consists of simple label id-to-text mappings. The label definitions and translations in the locale contract are segregated into multiple label sections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The structure of the label entries in the locale contract is:

```
<Label id="usernameLabelId"text="Username" translationStatus="1"/>
```

For example,

```
<Label id="CustomerTitleId" text="Customers" translationStatus="7" />
```

The Label node attributes are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48059e72">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48059e75">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48059e78">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48059e81">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d48059e72 ">
            <code>id</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48059e75 ">Specifies the name of the label.</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48059e78 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d48059e81 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d48059e72 ">
            <code>text</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48059e75 ">Defines the text in the language specified by the user.</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48059e78 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d48059e81 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d48059e72 ">
            <code>translationStatus</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48059e75 ">
            <p>Specifies the translation status of the labels. The supported values and indicative
              translation status are:</p>
            <ul>
              <li><code>0</code> - Initial</li>
              <li><code>1</code> - Translation required</li>
              <li><code>6</code> - Review required</li>
              <li><code>7</code> - Translated</li>
              <li><code>9</code> - Approved</li>
            </ul>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48059e78 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d48059e81 ">Yes</td>

        </tr>
      </tbody>
    </table>

- **[Sections in a Locale Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sections_in_locale_contract.htm&release=264.0.0&type=5)**  
    This table describes the elements in the locale contract XML files.