---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31621ef2e84f5a05a8bbca5f079ab272704c3c221d5f2733a05d3a1fdad790ad
title: Configure Clickable Record Links in the Demand Details Panel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_configure_record_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_record_links.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 666aa20226e6054fff03dc530d378f24698cc0b2a6b1c0586868207d2131d653
description: Display Demand Details fields as clickable record links so users can go directly to records, such as accounts and opportunities. Specify which fields appear as clickable links in custom settings without writing custom code.
products:
  - Media
release: "264"
---
# Configure Clickable Record Links in the Demand Details Panel

Display Demand Details fields as clickable record links so users can go directly to records, such as accounts and opportunities. Specify which fields appear as clickable links in custom settings without writing custom code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88380e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88380e60 ">To configure clickable record links in the demand details panel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88380e60 ">
              <p>Media Cloud Runtime (For Platform users)</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Media Cloud Base User (For Managed Package users)</p>
            </td>

          </tr>
        </tbody>
      </table>

The advertising inventory calendar shows demand information in the Demand Details panel. When you add a field whose API name ends in `.Id` to the panel, the field appears as a link to that record. The link text is the record's `Name`, or the record ID when the record has no `Name`.

1. Open the AdAvailabilityViewConfig record where ConfigurationKey is `advertising-inventory-calendar-demand-details`.
2. In the **Configuration Value** field, edit the JSON.
3. In the booking status section to modify, add the field definition to the `fields` array.
    
    The booking status examples are `pitched`, `booked`, and `default`.
    
    For example, to link to an opportunity, add:
    
    ```json
    {
            "entityName": "AdSpaceCapacityAllocation",
            "fieldApiName": "Opportunity.Id",
            "label": "Opportunity",
            "isVisible": true
          }
    ```
    
    To link to an account instead, use `Account.Id` as the `fieldApiName`.
4. Save your changes.
5. Reopen the advertising inventory calendar.
    
    In the Demand Details panel, the field shows as a clickable link to the associated record.