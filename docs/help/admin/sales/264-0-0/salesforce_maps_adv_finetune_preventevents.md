---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a24b976e344fd2bf52ac8376fa0fb960a0d5b957a7ff4181b27fedbd23e48d0
title: Prevent Certain Events from Appearing on Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_finetune_preventevents.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_preventevents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 716d955781d9b5fd1c5b99b788a6bb7649212a6b2ad514194c752a4cc2c16e0a
description: Reduce the noise and show only the things that matter when you schedule appointments in Salesforce Maps Advanced. Flag private and all-day events that you don’t want to schedule.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Prevent Certain Events from Appearing on Schedules

Reduce the noise and show only the things that matter when you schedule appointments in Salesforce Maps Advanced. Flag private and all-day events that you don’t want to schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3554e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3554e60 ">To customize settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3554e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Next to the Salesforce Maps package, click **Configure**.
3. Under Maps, select **Routes & Schedule**, and then click **Event**.
4. On the Event Object Configuration page, from Exclude Specific Records from Schedule, select the types of events that you want to omit from appearing on schedules. For example, a private event.
    
    ![Event Object Configuration page showing Exclude Specific Records from Schedule list with Private selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/salesforce_maps_advanced_private_events.png)