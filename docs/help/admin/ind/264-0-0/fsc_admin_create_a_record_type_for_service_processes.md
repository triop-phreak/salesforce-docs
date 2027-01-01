---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f76dfdf63d6e264639baed29a7dd9128ccd54dc895e7e017ce7e91b0915dde52
title: Create a Record Type for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_a_record_type_for_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_record_type_for_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a55b9e62b24dde82e2fce724ee7e1ebe296c1d0844b10b9495c903b51d564ba
description: To distinguish service process products from other types of products in Product Catalog Management, create a Product2 record type for service processes.
products:
  - Financial Services
release: "264"
---
# Create a Record Type for Service Processes

To distinguish service process products from other types of products in Product Catalog Management, create a Product2 record type for service processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prerequisites_configure_eligibility_rules_user_access_control_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing service process definitions in Service Process Studio to Product Catalog Management. Before you sync service process definitions, review these considerations.">required licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d232798e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232798e72 ">To create or change record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232798e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for products, go to Record Types.
2. Click **New**.
3. In Record Type Label and Record Type Name, enter ServiceProcess.
4. To activate the record type, select **Active**.
5. Next to the profile that you want to make the record type available for, select **Make Available**.
6. Click **Next**.
7. Save your changes.

#### See Also

- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US)