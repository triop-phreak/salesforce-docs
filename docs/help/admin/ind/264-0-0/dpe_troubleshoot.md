---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b71e320891d683dcfc1ba7157d73f1af1671ef2129abb97b23794e8defa0b00
title: Troubleshoot Design Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 384c2737c97b9c4eafe77dbf5eb392f11407e3d366258da1dc22952aa332e6f9
description: A definition can fail during design or when you activate it. Learn how to resolve common design issues.
products:
  - Cross Cloud
release: "264"
---
# Troubleshoot Design Errors

A definition can fail during design or when you activate it. Learn how to resolve common design issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## Fixes for Design Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8628e62">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8628e65">Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d8628e62 ">Activating a definition, or activating a definition created from a template
              definition, returns an error.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d8628e65 ">
              <p>You don't have access to one or more objects specified as data sources or
                writeback objects. Verify these requirements: </p>
              <ul>
                <li>The required Setup objects are enabled (for example, from Setup in Order
                  Settings, the Order object must be enabled)</li>

                <li>The specified objects are available in your org; and you have Read and Create
                  permissions for the objects.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d8628e62 ">A definition can't be deactivated.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d8628e65 ">
              <p>This issue occurs when one or more of the definition's runs are in progress.
                You can't deactivate a definition while one of its runs is in progress.</p>
              <ul>
                <li>From Setup, find and select <strong class="uicontrol">Monitor Workflow
                    Services</strong>.</li>

                <li>Confirm that the definition's runs are no longer In Process.</li>

                <li>Deactivate the definition.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d8628e62 ">A definition can't be opened because a data source object doesn't
              exist.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d8628e65 ">
              <p>This issue occurs when someone deletes or renames the Salesforce object,
                dataset, or Data Lake object that's part of the data source.</p>
              <ul>
                <li>To restore a Salesforce object or dataset: add it back to the data source
                  node, and try again.</li>

                <li>To restore a Data Lake object: add a Data Lake object with the same name and
                  fields as before, and try again.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>