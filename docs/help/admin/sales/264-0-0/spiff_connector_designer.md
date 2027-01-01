---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fe6f83e273dbc16f304915eaf4633fac57535007afda7adfbcfed968e1c15d8
title: Manage Connector Field Syncing in Salesforce Spiff Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_connector_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_connector_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a67bfd445efbe8294ccec7f75b6a371e0c8db0b04ca969c6f93a36572c853839
description: Sync or unsync objects and their fields from your data source in Salesforce Spiff Designer.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Manage Connector Field Syncing in Salesforce Spiff Designer

Sync or unsync objects and their fields from your data source in Salesforce Spiff Designer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33403e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33403e77 ">To manage connector fields in Spiff Designer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33403e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Designer Configuration: Manage</p>
            </td>

          </tr>
        </tbody>
      </table>

![Manage synced objects and fields in Designer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_sync_object_designer_view.png)

1. In Designer, click the Data tab, and then click **Manage Objects & Fields** (1).
    
    If you have data from multiple sources, you select different data sources to review (2). For each data source, find all unsynced (3) or synced objects (4).
2. Add an object to sync.
    
    1. Scroll through the list of unsynced objects (3) or search for an unsynced object (5).
    2. Click the **+** icon on the object card.
    
    After the object syncs, the object appears in the Synced Objects section.
3. Add fields to sync.
    1. To see a list of all the fields on the object, click the **\>** icon next to the object's name.
        
        A checkmark indicates that the field is already connected and available for use.
    2. To connect a field to the sync, click the **+** icon.
        
        After the field syncs, the field appears in the Fields tab of the Data section (6). You can include the field in calculations, data filters, statements, and reports. When you enter the field's name, Spiff indicates that the field is recognized by changing the text from black to a color.
4. Remove an object from the sync.
    1. In the Synced Objects panel (4), click the trash icon next to the object (7).
    2. To confirm that you want to remove the object, click **Un-sync**.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)
        
        Important If the object is used in calculating commissions, removing the object can negatively affect rep commission values.