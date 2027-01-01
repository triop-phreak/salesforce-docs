---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dea195bc3e4095b5aa6486c510a232fafdb1500f53329851d6c8a6c36e6636fd
title: Assign a Service Resource to a Service Territory for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_service_territory_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_service_territory_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e56420f5edc068dc99d2847255868166192ba958d1c96e71df9c016400f309dd
description: Assign service resources to the service territories that they operate in. Doing so creates a service territory member record that relates the resource and the territory. If necessary, change the operating hours for the service territory member if they differ from the service territory's operating hours.
products:
  - Health
release: "264"
---
# Assign a Service Resource to a Service Territory for Home Health

Assign service resources to the service territories that they operate in. Doing so creates a service territory member record that relates the resource and the territory. If necessary, change the operating hours for the service territory member if they differ from the service territory's operating hours.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d220036e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d220036e63 ">To create a service territory member</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220036e63 ">Create access on Service Territory Member</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, open the Field Service Admin app, select **Service Territories**, open a service territory record, and then select **Related**.
2. Click **Assign Service Resources** next to Service Territory Members.
3. Select the service resource you want to assign and click **Next**.
4. In Territory Type, specify the resource’s assignment priority for the selected territory.
5. Enter the start date of the resource’s association with the territory. If necessary, set an end date.
6. Save the record.

That’s it; you’ve successfully created a service resource and a service territory, and then assigned the resource to the territory.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note A care resource inherits the service territory's operating hours. However, if a care resource works in multiple territories and has conflicts with the default time of the secondary territory, you can edit the resource's service territory member record and define unique operating hours for the resource within the context of the secondary territory.