---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c1ee4486c238a55a748c8ab72184b6dfd752944c1c92af594f07a7549193d16
title: Link Holidays to a Service Territory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_link_holidays_to_service_territory.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_link_holidays_to_service_territory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b777ad84d39195b62784eb53057345cbce7a845488d1d92ccea6fe37f74004d
description: Link the holidays that you created to a service territory.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Link Holidays to a Service Territory

Link the holidays that you created to a service territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25345e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25345e66 ">To link holidays to a service territory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25345e66 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25345e66 ">To view holidays:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25345e66 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. Click the **Service Territories** tab, and then select a service territory.
2. Click **New** for Upcoming Holidays.
3. If you want to view the complete list of holidays (upcoming and elapsed), click **View All**.
    
    ![link holiday to service territory](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_link_holiday_to_service_territory.png)
4. In the Holiday field, enter the name of the holiday, and then select the holiday.
    
    Holidays linked to service territories are associated with the service territories' operating hours. To link a holiday directly to the operating hours, in the Related tab of an operating hours instance, click **New** for Operating Hours Holiday.
5. Save your changes.