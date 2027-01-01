---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 327ae0b91ca6f4a901e1c45e8a007dfbe24522ffba6a63d9d997a22a44c26465
title: Enable Service Process Definition Sync with Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_enable_service_process_definition_sync_with_product_catalog_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_enable_service_process_definition_sync_with_product_catalog_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 623ee6ba141b00b9d1fdcf593a044d5a9cc780e356fb78a9f08963494225d1e1
description: To sync service process definitions and list them as service process products in Product Catalog Management, enable the integration between Service Process Studio and Product Catalog Management.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Service Process Definition Sync with Product Catalog Management

To sync service process definitions and list them as service process products in Product Catalog Management, enable the integration between Service Process Studio and Product Catalog Management.

### Required Editions

Before you begin, review the considerations for listing service processes as products in Product Catalog Management. See [Prerequisites to Configure Eligibility Rules and User Access Control for Service Processes](https://help.salesforce.com/s/articleView?id=ind.spd_prerequisites_to_configure_eligibility_rules_and_user_access_control_for_service_processes.htm&release=264.0.0&type=5 "To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing the service process definitions in Service Process Studio with Product Catalog Management.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.spd_prerequisites_to_configure_eligibility_rules_and_user_access_control_for_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing the service process definitions in Service Process Studio with Product Catalog Management.">required licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1298e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1298e61 ">To enable service process definition sync: </td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1298e61 ">
              <p>Industry Service Excellence</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management Designer</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter service process studio, and then select **Service Process Studio Definition Settings**.
2. Turn on New Service Process Definition Sync.

After you enable this setting, the service process definitions that you create are synced with Product Catalog Management and are listed as service process products.