---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57481845a7cc1edb4f9c311f7c3a9c56e658797162f1e427c0823e58711ad149
title: Verify Vlocity Integration Setting Custom Metadata Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_view_vlocity_integration_setting_custom_metadata_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_view_vlocity_integration_setting_custom_metadata_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eeb8b7892cb97f693821095104dc0eea49bb0d391e62b87a22f47095811e88a7
description: Custom metadata types are configuration objects whose records are metadata rather than data. The Vlocity Integration Setting custom metadata type uses the Named Credential created while setting up Google Ad Manager, and are used by DataRaptors while preparing the payload during the callout to the external ad server.
products:
  - Media
release: "264"
---
# Verify Vlocity Integration Setting Custom Metadata Type

Custom metadata types are configuration objects whose records are metadata rather than data. The Vlocity Integration Setting custom metadata type uses the Named Credential created while setting up Google Ad Manager, and are used by DataRaptors while preparing the payload during the callout to the external ad server.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. In your Advertising Sales Management org, go to **Settings** and click **Setup**.
2. In Quick Find, enter Metadata and click **Custom Metadata Types**.
3. Click **Manage Records** associated with **Vlocity Integration Setting**.
4. In the **Label** column, ensure that you have the following records:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108832e109">
                  <p style="margin-bottom:0;">Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108832e115">
                  <p style="margin-bottom:0;">Type of API</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108832e121">
                  <p style="margin-bottom:0;">API Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108832e127">
                  <p style="margin-bottom:0;">Key</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108832e133">
                  <p style="margin-bottom:0;">Default Value</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108832e140">
                  <p style="margin-bottom:0;">Description</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108832e146">
                  <p style="margin-bottom:0;">Vlocity Integration Setting Name</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e109 ">
                  <p style="margin-bottom:0;">NetworkNamespace</p>
                </td>

                <td data-label="Type of API" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e115 ">
                  <p style="margin-bottom:0;">AdSales</p>
                </td>

                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e121 ">
                  <p style="margin-bottom:0;">GAM_22214043670</p>
                </td>

                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e127 ">
                  <p style="margin-bottom:0;">NetworkNamespace</p>
                </td>

                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e133 ">
                  <p style="margin-bottom:0;">https://www.google.com/apis/ads/publisher/v202108</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e140 ">
                  <p style="margin-bottom:0;">This specifies GAM network Namespace</p>
                </td>

                <td data-label="Vlocity Integration Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e146 ">
                  <p style="margin-bottom:0;">NetworkNamespace</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e109 ">
                  <p style="margin-bottom:0;">SoapNamespace</p>
                </td>

                <td data-label="Type of API" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e115 ">
                  <p style="margin-bottom:0;">AdSales</p>
                </td>

                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e121 ">
                  <p style="margin-bottom:0;">GAM_22214043670</p>
                </td>

                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e127 ">
                  <p style="margin-bottom:0;">SoapNamespace</p>
                </td>

                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e133 ">
                  <p style="margin-bottom:0;">http://schemas.xmlsoap.org/soap/envelope/</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e140 ">
                  <p style="margin-bottom:0;">This specifies soap payload Namespace</p>
                </td>

                <td data-label="Vlocity Integration Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e146 ">
                  <p style="margin-bottom:0;">SoapNamespace</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e109 ">
                  <p style="margin-bottom:0;">XMLSchemaInstance</p>
                </td>

                <td data-label="Type of API" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e115 ">
                  <p style="margin-bottom:0;">AdSales</p>
                </td>

                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e121 ">
                  <p style="margin-bottom:0;">GAM_22214043670</p>
                </td>

                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e127 ">
                  <p style="margin-bottom:0;">XMLSchemaInstance</p>
                </td>

                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e133 ">
                  <p style="margin-bottom:0;">http://www.w3.org/2001/XMLSchema-instance</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e140 ">
                  <p style="margin-bottom:0;">This specifies XML Schema Instance URL</p>
                </td>

                <td data-label="Vlocity Integration Setting Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d108832e146 ">
                  <p style="margin-bottom:0;">XMLSchemaInstance</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note
    
    If you do not have all three records listed, use **New** to create the missing records.