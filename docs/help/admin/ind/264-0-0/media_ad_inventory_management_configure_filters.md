---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9df31eaea38b3508e777499ecffb55111809aee69de21af00f8fba3cae4fb6be
title: Configure Filters on Advertising Inventory Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_configure_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8214748bcc1c89a38dc3db71e39f8613e160732368439c6e194c73a82e08258
description: Use filters to narrow down inventory data. Create the filter conditions with the Ad Availability View Configurations object, and assign different configurations to each template. For example, set a filter for location on an In-Store template, or for Ad Space Specification on a Digital one. Select the inventory slots you want to view on the grid using a persistent date range filter. View a default range from the current date to 90 days out.
products:
  - Media
release: "264"
---
# Configure Filters on Advertising Inventory Calendar

Use filters to narrow down inventory data. Create the filter conditions with the Ad Availability View Configurations object, and assign different configurations to each template. For example, set a filter for location on an In-Store template, or for Ad Space Specification on a Digital one. Select the inventory slots you want to view on the grid using a persistent date range filter. View a default range from the current date to 90 days out.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61235e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61235e60 ">To configure filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61235e60 ">
              <p>Media Cloud Runtime (For Platform users)</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Media Cloud Base User (For Managed package users)</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you configure the filters on the calendar, in the Ad Availability View Configuration object, add these picklist list values:

| Field Label | Picklist Values |
| --- | --- |
| Pivot On | Any configuration template key, for example, Digital, Print, Audio, and In-Store. |
| Configuration Type | Inventory Filter |

1. From the App Launcher, find and select **Ad Availability View Configurations** .
2. Click **New**, and add a name for the record.
3. For the configuration type, select **Inventory Filter**.
4. Select **Is Active**, and for pivot on, select the template key for which you want to configure the filter.
5. For the configuration key, specify the developer name of the object without the Id suffix, which is linked to the ad space, for example, Product.
6. For the configuration value, specify a value as shown in this example:
    
    Configuration Key: Product, Configuration Value: BasedOn.Status
    
    Configuration Key: AdSpaceSpecification, Configuration Value: AdServer.CreatedBy.Name
7. Save your changes.