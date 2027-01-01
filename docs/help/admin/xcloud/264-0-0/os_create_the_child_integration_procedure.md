---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e060131ead03f05fb44222fda0af5d1186b3f9f60bf639f041eb0e4d83e0a548
title: Create the Child Integration Procedure (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_child_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_child_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95eb3527eb3e75419634b297d22e27d2b23c5cd8590b6918be8b353bb716c535
description: For the managed package runtime, the child Integration Procedure renames a JSON node to the value of another JSON node and has only one component, a Response Action.
products:
  - Omnistudio
release: "264"
---
# Create the Child Integration Procedure (Managed Package)

For the managed package runtime, the child Integration Procedure renames a JSON node to the value of another JSON node and has only one component, a Response Action.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the Vlocity Integration Procedures tab, click **New**.
2. Give the Integration Procedure the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d228693e67">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d228693e73">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d228693e67 ">
                  <p style="margin-bottom:0;">Integration Procedure Name</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d228693e73 ">
                  <p style="margin-bottom:0;">
                    <code>ValueToKey</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d228693e67 ">
                  <p style="margin-bottom:0;">Type</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d228693e73 ">
                  <p style="margin-bottom:0;">
                    <code>Documentation</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d228693e67 ">
                  <p style="margin-bottom:0;">SubType</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d228693e73 ">
                  <p style="margin-bottom:0;">
                    <code>ValueToKey</code>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
3. Click **Save**.
4. Drag a Response Action into the Structure panel and give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d228693e168">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d228693e174">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d228693e168 ">
                  <p style="margin-bottom:0;">Send JSON Path</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d228693e174 ">
                  <p style="margin-bottom:0;">
                    <code>Value</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d228693e168 ">
                  <p style="margin-bottom:0;">Send JSON Node</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d228693e174 ">
                  <p style="margin-bottom:0;">
                    <code>%Key%</code>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
5. Click **Procedure Configuration**, then click **Activate Version**.

What’s next: [Create the Parent Integration Procedure (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_parent_integration_procedure.htm&release=264.0.0&type=5 "For the managed package runtime, the parent Integration Procedure iterates through a list and calls the child Integration Procedure for each list item.").