---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9be2c6adf788986d74e658b5919e6361097b34eb67e4ffa86b5b369917dffd5
title: Create Service Resources for Service Reps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_skills_based_routing_create_service_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_skills_based_routing_create_service_resources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c480cf973226c854d36b3f717380c2e394d3b65b47957e6b3f4f92ffe518cb2
description: Create a service resource for each service rep to represent them. If Enhanced Omni-Channel is enabled, create a service resource for each rep to track their skills and proficiency levels. Service reps without a service resource won't appear in Command Center for Service when offline.
products:
  - Service Cloud
release: "264"
---
# Create Service Resources for Service Reps

Create a service resource for each service rep to represent them. If Enhanced Omni-Channel is enabled, create a service resource for each rep to track their skills and proficiency levels. Service reps without a service resource won't appear in Command Center for Service when offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31273e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31273e57 ">To create service resources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31273e57 ">“Create” on service resources</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note If you don’t see the Service Resource tab, check the tab visibility to see if it's turned off. For more details, see the topic [Tab Settings](https://help.salesforce.com/articleView?id=permissions_tab_settings_ref.htm&language=en_US) in Salesforce Help.

1. From the App Launcher, open the Service Resources tab.
2. Click **New**.
3. For **Name**, enter the name of the service rep.
4. Select the **Active** checkbox.
    
    A service resource must be active to receive work items.
5. For **User**, use the lookup icon to select the service rep.
6. For **Resource Type**, select _Agent_.
7. Click **Save**.

#### See Also

- [Show All Offline Service Reps in Command Center for Service](https://help.salesforce.com/s/articleView?id=service.omnichannel_show_offline_agents_in_supervisor.htm&release=264.0.0&type=5 "Supervisors can monitor service reps and their work in the Agents tab of Command Center for Service. By default, supervisors can view all online service reps. Supervisors can also view offline service reps, if the supervisors have read access on the Service Resource object.")
- [Assign Skills to Service Resources](https://help.salesforce.com/s/articleView?id=service.omnichannel_skills_based_routing_assign_skills.htm&release=264.0.0&type=5 "To assign skills to a service rep when Enhanced Omni-Channel is enabled, assign skills to the service rep’s service resource. A service resource can track a service rep’s areas of experience and their level of proficiency for each skill.")