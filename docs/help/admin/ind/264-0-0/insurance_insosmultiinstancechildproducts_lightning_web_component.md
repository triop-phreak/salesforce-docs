---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68981637d60e516bfaca225dc36ce6aa0f64a605059633a2af51f66fb1f8d1d7
title: insOsMultiInstanceChildProducts Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insosmultiinstancechildproducts_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insosmultiinstancechildproducts_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 705a9e10bd395f7bc33dd22368494cfb147a49085cc6f125da1950106dfb920a
description: The insOsMultiInstanceChildProducts Lightning web component displays two levels of insured items, and coverages for the second level of insured items, in a quote OmniScript.
products:
  - Insurance
release: "264"
---
# insOsMultiInstanceChildProducts Lightning Web Component

The insOsMultiInstanceChildProducts Lightning web component displays two levels of insured items, and coverages for the second level of insured items, in a quote OmniScript.

For example, for a commercial quote, this component displays:

- All the Location insured items (such as 500 Maple Drive and 123 Elm Street)
- For each Location, all the related Building insured items (such as Warehouse and Factory)
- For each Building, all the related eligible coverages (such as Earthquake and Wildfire)

Here's a preview of the OmniScript step for configuring buildings:

- Location insured items (1)
- Building insured item (2)
- Building coverages (3)

The component lets users edit attributes configured with "Is Configurable" selected, and it hides attributes configured with "Is Hidden" selected.

![Preview of OmniScript step to configure buildings in a commercial quote](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/os_commrootgrandchild_configbldgs_800.png)

Here's a closer look at the OmniScript step for configuring buildings:

![Properties of OmniScript step for configuring buildings in a commercial quote](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/os_commrootgrandchild_configbldgs_props_800.png)

## insOsMultiInstanceChildProducts Custom Lightning Web Component Properties

A guided flow that walks users through the configuration of a commercial root product typically uses enableEdit, initJSON, initAction, and rePriceAction custom Lightning web component properties.

For commercial product quote flows, you typically use initAction to configure the getRatedProducts service. This service fetches the product JSON to feed into insOsMultiInstanceProducts. In OmniScript steps:

- An initAction configures the `InsProductService: getRatedProducts` service to fetch product JSON and feed it into insOsMultiInstanceProducts.
- insOsMultiInstanceProducts displays the root, parent, and child insured items, as well as the parent insured item coverages. A user configures and reprices the _parent_ insured item coverages and attributes in this LWC. The user's changes are passed to the next step of the flow as initJSON.
- insOsMultiInstanceChildProducts uses the product JSON passed in from the previous step as initJSON to display the child insured items and their coverages. Here is where a user configures and reprices the _child_ insured item coverages.

When you configure the insOsMultiInstanceChildProducts Lightning web component, configure the reprice method and its options in the JSON Editor in custom Lightning web component properties.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d394151e154">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d394151e160">
              <p style="margin-bottom:0;">Details</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d394151e154 ">
              <p style="margin-bottom:0;">enableEdit</p>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d394151e160 ">
              <p>Use enableEdit to enable insured item and insured party attribute edits in insOsMultiInstanceProducts.</p>
              <p>Note:
              </p>
              <ul>
                <li>
                  <p>Attribute rules for insured item attribute and insured party attribute changes are not currently supported.</p>
                </li>

                <li>
                  <p>insOsMultiInstanceChildProducts does not support enableEdit.</p>
                </li>

              </ul>
              <p style="margin-bottom:0;">In an OmniScript step that calls insOsMultiInstanceProducts, add enableEdit as a custom Lightning web component property using the format <kbd>enable-edit</kbd>, and define it as <kbd>true</kbd>.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d394151e154 d394151e160 ">
              <div>
                <img style="width:800px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/os_commrootgrandchild_configlocs_800.png" alt="Configure Locations OmniScript step with enable-edit property">
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d394151e154 ">
              <p style="margin-bottom:0;">initJSON</p>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d394151e160 ">
              <p>Use initJSON as an alternative to remote calls. It passes the entire product JSON structure as the data source to a Lightning web component. </p>
              <p>The insOsMultiInstanceChildProducts Lightning web component often uses initJSON.</p>
              <p style="margin-bottom:0;">Add initJSON as a custom Lightning web component property using the format <kbd>init-json</kbd>. In this example, insOsMultiInstanceChildProducts takes the product JSON passed to it from the previous step.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d394151e154 d394151e160 ">
              <div>
                <img style="width:800px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/os_commrootgrandchild_configbldgs_initjson_800.png" alt="Configure Buildings OmniScript step with init-json property">
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d394151e154 ">
              <p style="margin-bottom:0;">initAction and rePriceAction</p>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d394151e160 ">
              <p>For initAction, configure the optionsMap and inputMap that get passed to <code>InsProductService: getRatedProducts</code>. This method gets called on the first load to fetch product data.</p>
              <p>For rePriceAction, configure the optionsMap and inputMap for <code>InsProductService: rePriceProduct</code>. This method gets called every time a user makes a change to product attributes and reprices the product.</p>
              <p style="margin-bottom:0;">In the Custom Lightning Web Component Properties pane, click Edit Properties as JSON to configure initAction and rePriceAction.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d394151e154 d394151e160 ">
              <div>
                <img style="width:800px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/os_commrootgrandchild_configlocs_initrepriceactions_800.png" alt="Configure Locations OmniScript step with initAction and rePriceAction JSON highlighted">
              </div>
            </td>

          </tr>
        </tbody>
      </table>