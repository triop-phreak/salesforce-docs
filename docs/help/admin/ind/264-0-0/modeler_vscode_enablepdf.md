---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd4f2ac0ee9ccdb73a05814e866e4bbc3b15d2059856da102c9e9cbf814f2557
title: PDF Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_enablepdf.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_enablepdf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27d7b00d9d6b3486a06d40a8ac53af176cb7de6bec30cda450a9bf2f757400f7
description: To enable the creation of a PDF report, define a PRINTV2 action in the Process contract using its attributes and child elements. For example, the process with PrintV2 Action in core contracts is Order::HeaderTabProcess.
products:
  - Consumer Goods
release: "264"
---
# PDF Creation

To enable the creation of a PDF report, define a PRINTV2 action in the Process contract using its attributes and child elements. For example, the process with PrintV2 Action in core contracts is Order::HeaderTabProcess.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

This table shows the attributes that are required when defining the PRINTV2 action.

   
| Attribute | Description | Pattern | Data Type |
| --- | --- | --- | --- |
| printId | ID of the print layout. | Binding | — |
| locale | Locale of the user that is passed to the printing engine. The page is printed in the same locale that the application user used while running the associated report in the application. Specify the 2-character string like "de" or "en" that you used while running the associated report in the application. | Binding | string |

You can include these additional attributes in the PRINTV2 action.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38970e137">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38970e140">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38970e143">Pattern</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38970e146">Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38970e149">Default Value</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e137 ">showShareButton</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e140 ">Specifies the visibility of the share button in the pdf viewer.</td>

          <td data-label="Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e143 ">Binding</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e146 ">Boolean</td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e149 ">true</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e137 ">watermark</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e140 ">
            <p>Inserts watermark into the print layout. If a watermark isn’t needed in the
              current print, pass " " or blank.</p>
            <p style="margin-bottom:0;">A fixed font size and style are used (size 120 and
              opacity 0.1) for the watermark string. If the watermark is longer than the diagonal
              length of the page, the start and end of the watermark are truncated.</p>
          </td>

          <td data-label="Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e143 ">Binding</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e146 ">string</td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e149 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e137 ">generateAndSave</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e140 ">Opens the preview page of the print layout. If true, the action doesn’t open the
            print preview. Instead a PDF is written and the path is returned to the return
            statement in the action. Depending on the encryption status of the device, the PDF is
            written encrypted or unencrypted. In this case, always set the input parameter <code>blobPKey</code>.</td>

          <td data-label="Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e143 ">Binding</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e146 ">Boolean</td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d38970e149 ">false</td>

        </tr>
      </tbody>
    </table>

Use the Parameters child element in the PRINTV2 action of a Process contract to specify the data to be passed to the print engine.

 
| Attribute | Description |
| --- | --- |
| Parameters | Specifies the list of data to be passed to the print layout using input (required) name and value. Make sure that the name of the input matches the name in the `DataDeclaration` tag and the value type matches the declared type in the `DataDeclaration` tag of the print contract. If all `DataDeclarations` in the print contract aren’t matched with Input tags, printing is aborted. The parameter names `blobPKey` and `blobTableName` are reserved and can’t be used for report layout `DataDeclarations`. |

## Sample code

This is a sample snippet of a Process Action, which calls a PrintLayoutV2. All parameters are passed as bindings. In the Process contract, the PrintId declaration contains the ID of the PrintLayout. The boolean declaration called showShareButton controls the display settings of the Share option. The locale is passed from the User Settings. The data to be printed is part of the Elements PrintPreviewHeader and PrintPreviewData.

```
<Action name="PrintPreview_Standard" actionType="PRINTV2" printId="ProcessContext::PrintId" locale="ApplicationContext::user.languageSpoken"
  showShareButton="ProcessContext::showShareButton" watermark="ProcessContext::watermark">
  <Parameters>
    <Input name="header" value="ProcessContext::PrintPreviewHeader" />
    <Input name="data" value="ProcessContext::PrintPreviewData" />
  </Parameters>
  <TransitionTo action="ShowView" />
</Action>
```