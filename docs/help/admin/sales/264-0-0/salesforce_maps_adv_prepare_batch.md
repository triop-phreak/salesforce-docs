---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7134c65602c484b16591c3ff822c3884f0d3b2b3b28839d7336a85c3a73e3bb5
title: Keep Salesforce Data up to Date
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_prepare_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8249b99b87e227ca74a319bc71144d086f8889ed552129b73c7b3766a5cfe6d3
description: Schedule batches to send and receive data to Salesforce Maps Advanced routing.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Keep Salesforce Data up to Date

Schedule batches to send and receive data to Salesforce Maps Advanced routing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9902e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9902e60 ">To customize settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9902e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Identify your OAuth user, and have that user log in to Salesforce with their username and password.
2. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
3. Next to the Salesforce Maps package, click **Configure**.
4. Under Maps Advanced, select **Data Management**.
5. Click **Schedule Advanced Batches**.
    
    A Batches Scheduled message appears. About every hour, the product checks to see if there are any visit plans with route optimization scheduled. If there are, route and schedule data is updated in those visit plans.

It’s not recommended, but if you want to disable scheduled batches for all visit plans, delete the Advanced Route Reoptimization Template Batch job in Setup.![Scheduled Jobs page with the Advanced Route Optimization Template Batch job highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/scheduled_jobs.png)

#### See Also

- [Designate an OAuth User for Route Optimizations](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_access.htm&release=264.0.0&type=5 "Assign yourself or a colleague as the OAuth user. Salesforce Maps Advanced processes route optimizations through the OAuth user on Salesforce Maps servers. That way, no one is affected during intensive system processing.")