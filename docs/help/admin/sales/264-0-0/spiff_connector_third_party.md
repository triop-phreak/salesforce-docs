---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c221a3d72c2fb0ffab5cdd1dba440cb55885a86e16800c1d263ea143a1f71371
title: Manage Third-Party Connectors in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_connector_third_party.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_connector_third_party.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b19e4debcf5477fd5ce3fc480668966d426cdbed8ceba01a4e78f679d335e43e
description: You can sync Salesforce Spiff data with connectors other than the default Salesforce connector. However, management options for other connectors are limited.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Manage Third-Party Connectors in Salesforce Spiff

You can sync Salesforce Spiff data with connectors other than the default Salesforce connector. However, management options for other connectors are limited.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13292e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13292e77 ">To manage a third-party connector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13292e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Connectors: Edit</li>

                <li>Data Sources: Sync</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Admin menu, select **Connectors**.
2. On the connector card, click the three dots, and select **Syncable Objects**.
    
    ![Third-party connector card in Spiff](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_sync_object_other_card.png)
3. To turn off sync for an object, toggle the switch next to the object.
    
    ![Sync objects from a third-party connector.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_sync_object_other_synced_objects.png)
4. Manage syncing for individual fields on a synced object.
    1. To see which fields have sync turned on and which fields are marked as In Use in Designer, select an object.
        
        Manage syncing for fields in Designer from the Syncing/Unsyncing Objects & Fields page.
    2. To turn off sync on a field, toggle the switch next to the field.
        
        ![Sync a field for a third-party connector.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_sync_object_other_synced_fields.png)
        
        Unsynced fields move to the Available Fields section, where you can turn sync back on.
5. To turn off sync for all unused fields in an object, click the three dots next to the object name and select **Turn off Unused Fields**.
    
    This action turns off sync for any field that isn’t enabled for use in Designer, used in the system, or used in calculations. Turning off sync significantly decreases the amount of data pulled into Spiff with each sync.