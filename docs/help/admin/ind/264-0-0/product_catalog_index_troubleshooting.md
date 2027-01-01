---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae86ee09bbd8c9bf3c922da0f9ef39b02f0879793fbd5d4e314170663b2c3a37
title: Product Catalog Index Errors and Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_index_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85fdee67344adebe56715c90d35dd6b96cc6c02dc60f784ea6bc30cc83ea67ef
description: Updating the index can, at times, cause errors in products or even index failures. On the Indexes page of the Index and Search Configuration tile, review the different error scenarios and the corresponding actions you can take when updating the index.
products:
  - Revenue Cloud
release: "264"
---
# Product Catalog Index Errors and Troubleshooting

Updating the index can, at times, cause errors in products or even index failures. On the Indexes page of the Index and Search Configuration tile, review the different error scenarios and the corresponding actions you can take when updating the index.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

![Review product errors and index failures on the Indexes tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_254_index_errors.png)

Check out the different error scenarios and the corresponding actions you can take when updating the search index:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.27659574468085%">
          <col style="width:36.170212765957444%">
          <col style="width:21.27659574468085%">
          <col style="width:21.27659574468085%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52658e87">Index Update Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52658e90">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52658e93">Maps To</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52658e96">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Index Update Status" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d52658e87 ">Completed</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d52658e90 ">Index completed without product errors</td>

            <td data-label="Maps To" class="slds-cell-wrap" style="vertical-align:top;" headers="d52658e93 ">Completed status in Rebuild History</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d52658e96 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d52658e90 ">Index completed with product errors</td>

            <td data-label="Maps To" class="slds-cell-wrap" style="vertical-align:top;" headers="d52658e93 ">Product error warning</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d52658e96 ">Download the CSV file and resolve the product errors. </td>

          </tr>
          <tr class="">
            <td data-label="Index Update Status" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d52658e87 ">Failed</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d52658e90 ">Index failed without product errors</td>

            <td data-label="Maps To" class="slds-cell-wrap" style="vertical-align:top;" headers="d52658e93 ">Index failure banner</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d52658e96 ">Use the information in the failure message to resolve the issue.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d52658e90 ">Index failed with product errors</td>

            <td data-label="Maps To" class="slds-cell-wrap" style="vertical-align:top;" headers="d52658e93 ">
              <ul>
                <li>Index failure banner</li>

                <li>Product error warning</li>

              </ul>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d52658e96 ">
              <ul>
                <li>Use the information in the failure message to resolve the issue.</li>

                <li>To resolve the product errors, download the CSV file in the warning message.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

The ErrorAttributeDataSizeLimitExceeded code in the CSV file indicates that you have reached the data size limit for all localized and nonlocalized attributes of a product for a single locale. Review your products to see if you can reduce the data indexed for search. For additional help, contact Salesforce Customer Support.

In case of product errors or index failures, Salesforce recommends that you rebuild the index after resolving issues.