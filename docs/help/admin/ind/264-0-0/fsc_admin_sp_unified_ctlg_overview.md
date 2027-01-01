---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e91f09e3b0d8d3ae0f64969762bd24c111c570a1b6d8e4083bcc962cfbf4bcc
title: Financial Service Processes in Unified Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_unified_ctlg_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_unified_ctlg_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89895d1a752d8663ef1899c52562cfede68ef413fc2520017d3f252858231c13
description: Use the Unified Catalog to set up and manage financial service processes. The Unified Catalog standardizes these processes by defining them as products in your Salesforce instance. Manage both financial products and services in one place.
products:
  - Financial Services
release: "264"
---
# Financial Service Processes in Unified Catalog

Use the Unified Catalog to set up and manage financial service processes. The Unified Catalog standardizes these processes by defining them as products in your Salesforce instance. Manage both financial products and services in one place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

The Unified Catalog streamlines the service lifecycle to improve request management efficiency and data capture accuracy. Guided, prebuilt Omniscripts make sure that both service representatives and end users submit complete request details upfront. This guidance minimizes errors. Prebuilt flow orchestrators automate record updates and task assignments. Also, standard integration definitions simplify connections to external systems without requiring custom code.

## Why Unified Catalog Over Service Process Studio for Setting Up Financial Service Processes?

Compare Service Process Studio with the Unified Catalog to understand the key differences and benefits.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d253435e105"><strong>Capability</strong></th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d253435e109"><strong>Service Process Studio</strong></th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d253435e113"><strong>Unified Catalog</strong></th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d253435e117"><strong>Benefit of Unified Catalog</strong></th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e105 ">Service Process Templates</td>

              <td data-label="Service Process Studio" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e109 ">Not available. Service Process Studio doesn’t contain prebuilt financial service
                process templates.</td>

              <td data-label="Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e113 ">Available. Hosts all prebuilt financial service process templates.</td>

              <td data-label="Benefit of Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e117 ">Deploy service processes immediately by using prebuilt templates instead of designing
                intake forms and flows from scratch.</td>

            </tr>
            <tr class="">
              <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e105 ">Customization</td>

              <td data-label="Service Process Studio" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e109 ">Pro-code. Uses Apex class to create case requests. Customizations, such as the addition
                of a new data attribute, requires writing a new Apex class.</td>

              <td data-label="Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e113 ">Low-code. Uses a Data Mapper to visually manage data attributes without custom
                code.</td>

              <td data-label="Benefit of Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e117 ">Add or modify data attributes by using a visual drag-and-drop tool, such as the Data
                Mapper instead of rewriting complex Apex code.</td>

            </tr>
            <tr class="">
              <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e105 ">Setup Data Model</td>

              <td data-label="Service Process Studio" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e109 ">Uses custom setup objects, such as SvcCatalogItemDef and
                svcCatalogItemAttributes.</td>

              <td data-label="Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e113 ">Uses standard objects, such as Product2, ProductCatalog, and ProductCategory.</td>

              <td data-label="Benefit of Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e117 ">Store your service processes as standard products, making them compatible with other
                Salesforce apps.</td>

            </tr>
            <tr class="">
              <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e105 ">Runtime Data</td>

              <td data-label="Service Process Studio" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e109 ">Stores requests in SvcCatalogRequest and Case.</td>

              <td data-label="Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e113 ">Stores requests in SvcCatalogRequest and Case, similar to Service Process
                Studio.</td>

              <td data-label="Benefit of Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e117 ">Keep all historical reporting and audit trails intact without data migration, as both
                these frameworks use the same underlying storage objects.</td>

            </tr>
            <tr class="">
              <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e105 ">API Integration</td>

              <td data-label="Service Process Studio" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e109 ">Uses the service process Connect API specific to financial services.</td>

              <td data-label="Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e113 ">Uses the Unified Catalog Connect API.</td>

              <td data-label="Benefit of Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e117 ">Use a single, universal API endpoint to submit requests for any service type across
                sectors, such as banking, wealth management, or insurance, by simply specifying the product
                ID.</td>

            </tr>
            <tr class="">
              <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e105 ">Flow Triggers</td>

              <td data-label="Service Process Studio" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e109 ">Triggers flow based on a text string, such as the Developer Name from a service process
                definition.</td>

              <td data-label="Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e113 ">Triggers flow based on a unique product ID.</td>

              <td data-label="Benefit of Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e117 ">Trigger automations by using unique, unchangeable record IDs so that renaming a service
                process definition never breaks the underlying fulfillment process.</td>

            </tr>
            <tr class="">
              <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e105 ">Auto-Generation of Intake Forms</td>

              <td data-label="Service Process Studio" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e109 ">Not Available</td>

              <td data-label="Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e113 ">
                <p style="margin-bottom:0;">Automatically generate screen flows or Omniscripts based on service attributes, data
                  types, and attribute groupings. These forms integrate directly with the Unified Catalog API
                  to create case records upon service request submission.</p>
              </td>

              <td data-label="Benefit of Unified Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d253435e117 ">Reduces the manual setup time by instantly creating ready-to-use forms.</td>

            </tr>
          </tbody>
        </table>

#### See Also

- [_Salesforce Help:_ Unified Catalog](s://help.salesforce.com/s/articleView?id=ind.unified_catalog_intro.htm)
- [_Salesforce Help:_ Service Process Templates](https://help.salesforce.com/s/articleView?id=ind.uc_service_process_templates.htm&language=en_US)