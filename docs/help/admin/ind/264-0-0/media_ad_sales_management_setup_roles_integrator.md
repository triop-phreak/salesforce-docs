---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b45003dd908de4d4ab12ceb5b4e7d8461a68b5ed61cebfef93692f078791c5c9
title: Assign Permission to System Integrators for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_roles_integrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_roles_integrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49f2cefc772eed77abce023ecec7fc0654ba16b352f4cc0ba2d03352f861890e
description: Advertising Sales Management comes with a set of capabilities and resources that system integrators use to integrate the publisher's ad sales business processes in Salesforce with external ad servers such as Google Ad Manager (GAM) and FreeWheel. System integrators require permissions in Salesforce that allow them to configure processes that create or update orders in external ad servers.
products:
  - Media
release: "264"
---
# Assign Permission to System Integrators for Advertising Sales Management

Advertising Sales Management comes with a set of capabilities and resources that system integrators use to integrate the publisher's ad sales business processes in Salesforce with external ad servers such as Google Ad Manager (GAM) and FreeWheel. System integrators require permissions in Salesforce that allow them to configure processes that create or update orders in external ad servers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38317e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e65 ">To create users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e65 ">
              <p>Manage Internal Users</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e65 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e65 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e65 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e65 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and
                Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

These are the ways in which system integrators can create processes that send data to external ad servers:

- Dynamic Fulfillment Orchestrator
- Execute External Ad Sales Request action
- Prebuilt Mulesoft Direct apps

Here are the list of permissions or permission sets that system integrators require to configure integration processes:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38317e154">Permission Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38317e157">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38317e160">Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38317e163">Business Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e154 ">Permission set</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e157 ">Media Cloud Runtime</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e160 ">Provides users access to Advertising Sales Management objects for which record data is
              sent to external ad servers.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e163 ">System integrators can create integration processes for their publisher's ad sales
              business.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d38317e154 ">System permission</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e157 ">Manage Named Credentials</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e160 ">Provides users access to create a named credential.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e163 ">System integrations can create a named credential that contains the details of the
              external ad server's callout endpoint.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e157 ">Customize Application</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e160 ">Provides users access to create an integration definition.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e163 ">System integrators can create one or more integration definitions to connect your
              Salesforce instance with external systems.</td>

          </tr>
        </tbody>
      </table>

Here's the list of permissions that system integrators require to configure integration processes based on method in which they want to configure integration processes:

    
| Integration Type | Permission Type | Name | Use | Business Requirement |
| --- | --- | --- | --- | --- |
| Dynamic Fulfillment Orchestrator | Permission set | Fulfillment Designer | Provides users access to work with Dynamic Fulfillment Orchestrator. | System integrators can create integration processes using Dynamic Fulfillment Orchestrator. |
| Execute External Ad Sales Request action | System permission | Manage Flows | Provides users access to create flows. | System integrators can create flows with the Execute External Ad Sales Request action. |
| Prebuilt Mulesoft Direct apps | Profile | MuleSoft Administrator | Provides users access to manage Mulesoft Direct apps. | System integrators can use one of the prebuilt external ad server integration Mulesoft Direct apps. |

1. If system integrators want to integrate external servers using prebuilt Mulesoft Direct apps, ensure that their user record is assigned the MuleSoft Administrator profile.
    
    See [Add a Single User](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&language=en_US).
2. Assign the required permission sets to the system integrators based on how system integrators plan to create the external integrations.
    
    See [Assign Permission Sets to Users](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&language=en_US).
3. Assign the required system permissions to system integrators based on how system integrators plan to create the external integrations using a custom permission set.
    
    See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Revenue Cloud Permission Sets](https://help.salesforce.com/s/articleView?id=ind.revenue_cloud_permission_sets_table.htm&language=en_US)