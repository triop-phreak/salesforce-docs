---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a596fbdcd4c43bcac45563d646654fc1f2200f12d5ef0ccbe9e82181bfc08d10
title: Assign a Travel Mode to a Service Territory or Service Territory Member
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_travel_modes_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_travel_modes_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2d1730748ebcd5ed079798287e91b7ff340bac34c19c26d56bbd03033c29f30
description: Assign a travel mode to a service territory or to a service territory member so that the Enhanced Scheduling and Optimization engine can consider the resource’s routing and travel preferences. Routing requests are based on the travel mode selected at the service territory level unless specified otherwise at the resource level. In this case, the resource territory membership setting overrides the territory-level setting. Only primary territory members can have a travel mode assigned to them. The primary service territory member's assigned travel mode determines the travel mode for all service appointments for that resource, regardless of the service territory of the appointment.
products:
  - Field Service
release: "264"
---
# Assign a Travel Mode to a Service Territory or Service Territory Member

Assign a travel mode to a service territory or to a service territory member so that the Enhanced Scheduling and Optimization engine can consider the resource’s routing and travel preferences. Routing requests are based on the travel mode selected at the service territory level unless specified otherwise at the resource level. In this case, the resource territory membership setting overrides the territory-level setting. Only primary territory members can have a travel mode assigned to them. The primary service territory member's assigned travel mode determines the travel mode for all service appointments for that resource, regardless of the service territory of the appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Lightning Experience and Salesforce Classic in these editions where Field Service is enabled: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129525e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129525e66 ">To view travel modes: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129525e66 ">Read on travel modes </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129525e66 ">To create, update, or delete travel modes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129525e66 ">Edit on travel modes</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129525e66 ">To assign a travel mode to a service territory or service territory member: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129525e66 ">Edit on service territory and/or service territory member </td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Enhanced Scheduling and Optimization uses point-to-point predictive routing regardless of the travel time calculation preferences set in the Routing section of Field Service Settings.

Travel modes are applied only to territories using Enhanced Scheduling and Optimization. Travel mode can't be assigned to a secondary service territory member. All [Limits and Limitations for Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_available_limits&type=5&language=en_US) apply to travel modes.

1. From the Service Territories tab, click a service territory, and then edit the Travel Mode field.
    
    ![The Service Territory Details page showing where to select the Travel Mode.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_select_travel_mode.png)
2. Select a travel mode, and then save your changes.
3. To select a travel mode for a particular service territory member, click the service territory Related tab, and then click the required service resource name under Service Territory Members. The service resource must be a primary territory member.
4. Edit the resource’s service territory.
    
    ![The Service Territory Member page in Edit mode showing where to select the Travel Mode.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_member_page.png)
5. Select the travel mode for that resource and save.