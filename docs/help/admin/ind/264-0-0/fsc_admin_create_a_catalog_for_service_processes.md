---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e388cd5ef9376a0cd53b0a03cdff74bc3360dbfbcd7ee06d500cb076ed52fc4
title: Create a Catalog for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_a_catalog_for_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_catalog_for_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb2e2ed6dfcd43ca8f324bbdafc06336965f57ba53133f4cf776e50c0d31bd33
description: Add service process products to a service catalog.
products:
  - Financial Services
release: "264"
---
# Create a Catalog for Service Processes

Add service process products to a service catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prerequisites_configure_eligibility_rules_user_access_control_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing service process definitions in Service Process Studio to Product Catalog Management. Before you sync service process definitions, review these considerations.">required licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d276886e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d276886e72 ">To create catalog categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d276886e72 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Catalog Management**.
2. Click **Catalogs**.
3. On the Catalogs list view page, click **New**.
4. Enter these field values:
    1. Enter ServiceProcessesProductsCatalog as the name.
    2. Enter A catalog containing a suite of service process products as the description.
    3. Select **Service Process** as the catalog type.
5. Save your changes.

#### See Also

- [Create a Catalog](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_catalog.htm&type=5&language=en_US)