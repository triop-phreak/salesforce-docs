---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f336b18dc03d423ff4bd920fa22b469a7d4e20151145766896d2680429a9473
title: clmSelectableItems Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_clmselectableitems_lightning_web_component_385048.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmselectableitems_lightning_web_component_385048.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd28a28284b181e096e03715e5b925fdac773b9b5032822b214c58fcaff32ec1
description: Use this Lightning Web Component (LWC) to list all the Microsoft Word DOCX document templates or Microsoft PowerPoint PPTX document templates as a selectable item and fire an event when a template is selected.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmSelectableItems Lightning Web Component

Use this Lightning Web Component (LWC) to list all the Microsoft Word DOCX document templates or Microsoft PowerPoint PPTX document templates as a selectable item and fire an event when a template is selected.

This LWC contains additional LWCs:

- **toast**
- **lightning-datatable**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for the following users only:

- ​Salesforce Industries Communications, Media, and Energy Winter '20 and later
- Vlocity Insurance Spring '20 and later

You can include this LWC in any Omniscript with the **Custom LWC** element.

## Data Handling

The **clmSelectableItems.html** file does the following:

- Displays an error toast when **displayError** is true

- Loads the list of templates array in **Lightning-datatable**

- Allows for selection of a template
    
    if you want to change this mode, add the attribute **max-row-selection-1** to greater than one on **lightning-datatable**.

The **clmSelectableItems.css** file handles text alignment for **c**.

The **clmSelectableItems.js** file takes the following input parameters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65467e144">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65467e149">
              <p style="margin-bottom:0;">Required or Optional?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65467e154">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65467e144 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">template-list</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65467e149 ">
              <p style="margin-bottom:0;">Required</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65467e154 ">
              <p>Contains the list of templates in JSON format.</p>
              <div id="v_contracts_t_clmselectableitems_lightning_web_component_385048__t_example_385115"><a name="v_contracts_t_clmselectableitems_lightning_web_component_385048__t_example_385115"><!-- --></a>
                <p><strong>Example</strong></p>
                <div>
                  <p>The Omnistudio Data Mapper returns a JSON node called <strong class="uicontrol">DocumentTemplate</strong>, which is assigned to <strong class="uicontrol">templateList</strong> as you can see in the <strong class="uicontrol">docGenerationSample/singleDocxLwc</strong> Omniscript.</p>
                </div>
              </div>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d65467e144 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">clear-state-on-change</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65467e149 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65467e154 ">
              <p>Does the following:</p>
              <ul>
                <li>
                  <p>Clears the previously selected templates for document generation</p>
                </li>
                <li>
                  <p>Uses mapping with the name of document generation LWC</p>
                </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

You must use kebab case in the Omniscript for the property name in order to map to the global variable in the LWC.

The **clmSelectableItems.js** file does the following:

- Controls the number of columns to display on the selectable items by using the **columns** local variable. The default columns are **Name**, **Version Number** and **Template Type**.
- Checks if a template is selected before going to the next step.
- Handles the template selection event.
- Updates the Omniscript data JSON based on the template selected. The selected template details are in Omniscript data JSON under the **PickTemplate** node.
    
    ```
    "PickTemplate": {
        "SelectTemplate": [
          {
            "Name": "EmbedAcme",
            "VersionNumber": 1,
            "TemplateType": "Microsoft Word .DOCX Template",
            "Id": "a0Y4T000000oliZUAQ"
          }
        ]
      }
    ```

## Files Included

**clmSelectableItems** includes the following files:

- **clmSelectableItems.html**
- **clmSelectableItems.js**
- **clmSelectableItems.css**
- **clmSelectableItems.js-meta.xml**

## Other Vlocity and Salesforce Lightning Web Components Included

The **clmSelectablesItems** Lightning Web Component extends the Salesforce LightningElement component.

Vlocity Lightning Web Components included:

- omniscriptBaseMixin
- clmCustomLabels
- utility
- clmUtils
- pubsub

Salesforce Lightning Web Components included:

- spinner
- api
- track
- LightningElement
- lightning-layout-item

## Used in Other Vlocity CLM Lightning Web Components

None. This is a top-level component.