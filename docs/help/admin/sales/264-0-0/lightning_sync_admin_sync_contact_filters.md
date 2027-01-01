---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35fa3dc4b07ffa2e6c8e2b68cf899dc965340cb136ccce9d96b3600d50b77bfb
title: Contact Sync Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_sync_contact_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_contact_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b774dbe5c8f36ad0b06ec1ea8fe825d09ea5a6725ae278e583773671137dbd36
description: Lightning Sync contact sync filters let Salesforce admins limit which Salesforce contacts sync to users’ Microsoft or Google applications. Learn about how sync filters work differently, depending on how they’re set.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Contact Sync Filters

Lightning Sync contact sync filters let Salesforce admins limit which Salesforce contacts sync to users’ Microsoft or Google applications. Learn about how sync filters work differently, depending on how they’re set.

Salesforce admins can define these contact filters on users’ sync configuration data sets.

- Filter by record ownership
    - Selected Contacts: User’s Records (1) - Select these options to sync only the contacts the user owns. You must select these options together.
    - All Contacts (2) - Select this option to sync all contacts the user has access to in Salesforce. Remember, a users’ access to contacts is based on how you set up [object-level and record-level security](https://help.salesforce.com/s/articleView?id=platform.security_data_access.htm&type=5&language=en_US) for contacts in your org.
- Filter by objects or fields (3)
- Sync contacts users follow in Chatter (4)

![Contact sync filter settings on a Lightning Sync configuration data set.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/lightning_sync_filters_contacts.png)

## Sync Contacts Users Follow in Chatter Setting

The Sync contacts users follow in Chatter setting works differently depending on the other filters selected in the configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135752e79">Selected record ownership setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135752e82">Additional object or field filters added?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135752e85">User experience when the Sync contacts users follow in Chatter setting is
              selected</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Selected record ownership setting" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d135752e79 ">Selected Contacts: User’s Records</td>

            <td data-label="Additional object or field filters added?" class="slds-cell-wrap" style="vertical-align:top;" headers="d135752e82 ">No additional filters added.</td>

            <td data-label="User experience when the Sync contacts users follow in Chatter setting is selected" class="slds-cell-wrap" style="vertical-align:top;" headers="d135752e85 ">Only the Salesforce contacts that users own plus the contacts that users follow in
              Chatter sync to Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Additional object or field filters added?" class="slds-cell-wrap" style="vertical-align:top;" headers="d135752e82 ">Additional filters added.</td>

            <td data-label="User experience when the Sync contacts users follow in Chatter setting is selected" class="slds-cell-wrap" style="vertical-align:top;" headers="d135752e85 ">
              <p>Salesforce contacts that users own sync to Microsoft or Google, only if they meet the
                additional object or field filters. </p>
              <p style="margin-bottom:0;">Plus Salesforce contacts that users follow in Chatter
                sync to Microsoft or Google, even if the contacts don’t meet the additional object or field
                filters.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Selected record ownership setting" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d135752e79 ">All Contacts</td>

            <td data-label="Additional object or field filters added?" class="slds-cell-wrap" style="vertical-align:top;" headers="d135752e82 ">No additional filters added.</td>

            <td data-label="User experience when the Sync contacts users follow in Chatter setting is selected" class="slds-cell-wrap" style="vertical-align:top;" headers="d135752e85 ">All of the Salesforce contacts that users can access sync to Microsoft or Google,
              which includes contacts users follow in Chatter. Users see the same behavior whether the
              follow in Chatter setting is turned on or off.</td>

          </tr>
          <tr class="">
            <td data-label="Additional object or field filters added?" class="slds-cell-wrap" style="vertical-align:top;" headers="d135752e82 ">Additional filters added.</td>

            <td data-label="User experience when the Sync contacts users follow in Chatter setting is selected" class="slds-cell-wrap" style="vertical-align:top;" headers="d135752e85 ">Salesforce contacts that users can access, including the contacts that they follow in
              Chatter, sync to Microsoft or Google only if they meet the additional object or field
              filters.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Get Ready to Sync Contacts with Lightning Sync for Google](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_user_google_get_ready_contacts.htm&release=264.0.0&type=5 "Learn how to sync contacts between Google Contacts and Salesforce when you’re set up to use Lightning Sync for Google.")
- [Get Ready to Sync Contacts with Lightning Sync for Microsoft® Exchange](https://help.salesforce.com/s/articleView?id=sales.productivity_sync_exchange_user_get_ready.htm&release=264.0.0&type=5 "Learn how to sync contacts between your company’s email application and Salesforce using Lightning Sync.")