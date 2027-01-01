---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a376e0978aff492845305732dee192a372dee320899b7c9f094cebb31248604a
title: Delete Webhook Mappings and Connector Fields in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_workato_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_workato_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f82e4f6aafed9849b934a5bdd1fe9c9d5d47ef0e8eb937617944389210fa5cf7
description: You can delete webhook mappings, mapping records, and connector fields for third-party connectors in Salesforce Spiff. Delete webhook mappings individually.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Delete Webhook Mappings and Connector Fields in Salesforce Spiff

You can delete webhook mappings, mapping records, and connector fields for third-party connectors in Salesforce Spiff. Delete webhook mappings individually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94574e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94574e77 ">To edit a connector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94574e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Connectors: Edit</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)

Important Before you delete mappings or connector fields, verify that they aren't used in Designer. Deleting items that are in use can cause unexpected problems with logic or commission data. You can't restore deletions.

## Delete a Webhook Mapping or Mapping Records

1. From the Admin menu, select **Connectors**, and click **Synced Objects and Fields**.
2. Hover over the webhook that you want to delete and click the Manage Mapping icon.
3. Scroll to the bottom of the page.
    
    ![Add new mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_workato_new_mapping.png)
    
    - To delete mapping records but keep the mapping, data filters, and connector fields, select **Delete Mapping Records** (1).
    - To delete a mapping completely, including all records, data filters, calculated fields, and connector fields, select **Delete Mapping** (2).
4. To confirm the deletion, enter the name of the mapping, and click **Delete**.

## Delete a Webhook Connector Field

1. From the Admin menu, select **Connectors**, and click **Synced Objects and Fields**.
2. Hover over the webhook with the connector field that you want to delete and click the Manage Mapping icon.
3. On the Connector Fields tab, find the connector field, hover over it, and click the Delete icon.
4. To confirm the deletion, enter the name of the connector field, and click **Delete Connector Field**.