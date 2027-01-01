---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7ae0618b807fbc9f02e2fbb96d4311458a382ec12daecf831c518b3861d16f9
title: Create a Service Process in Unified Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_create_a_service_in_unified_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_create_a_service_in_unified_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7e4b0f76d280f891088634dee9577d9352af99f0cc35b0c5a0c50fb11e97665
description: Create a service process to collect request information and initiate work for a Case, Incident, or Service Request. The process type determines how Unified Catalog tracks the interaction, and the configured routing, fulfillment, and service-level agreement settings determine how teams process the request.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Service Process in Unified Catalog

Create a service process to collect request information and initiate work for a Case, Incident, or Service Request. The process type determines how Unified Catalog tracks the interaction, and the configured routing, fulfillment, and service-level agreement settings determine how teams process the request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1011e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1011e71 ">To create service processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1011e71 ">Unified Catalog Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select **Unified Catalog**.
2. On the Home page, click **New**, and then select **Service Process**.
    
    Alternatively, on the Service Processes tab, click **New Service Process**.
3. On the Create Service Process page, enter a name for the service process and complete the remaining fields.
4. To add an image for the service process, click **Upload Image**.
    
    Alternatively, in **Add Image Link**, enter the URL of a product image from an external data source. To include external websites, add the website URLs to the Remote Sites page and Cross-Origin Resource Sharing (CORS) page. See [Configure Salesforce CORS Allowlist](https://help.salesforce.com/s/articleView?id=xcloud.extend_code_cors.htm&language=en_US).
5. If you want requestors to use the service process immediately after you save it, mark the service process as **Active**.
6. Select a process type to specify the object that tracks the request through resolution or fulfillment.
7. To make submitted field values editable by authorized requestors and fulfillers, select **Allow editing submitted requests**.
    
    Updates to submitted service catalog requests don’t support service process attributes that use list-of-maps attributes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)

Note For an existing service process, after you turn on this option, verify the attribute configurations, regenerate the intake form, and activate it.

1. Save the service process.

**Migrate Service Processes:** To move service processes from a sandbox to production or another target org, use Salesforce CLI. Salesforce CLI packages a service process and its supporting flows, transforms record IDs, and loads dependencies to preserve the configuration in the target org. See [Salesforce Service Automation CLI Plugin Command Reference](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/cli_reference_service_automation_overview.htm).