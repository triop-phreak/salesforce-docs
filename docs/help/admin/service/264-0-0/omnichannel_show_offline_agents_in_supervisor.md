---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11d93bc430d0376cce522bc37dd0544e8e62a940ec9c2731415ae85b3f967b32
title: Show All Offline Service Reps in Command Center for Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_show_offline_agents_in_supervisor.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_show_offline_agents_in_supervisor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e3138e73e1a7691d0e77af8efdb119778af02660cc8fd3f64394a74cc012a49
description: Supervisors can monitor service reps and their work in the Agents tab of Command Center for Service. By default, supervisors can view all online service reps. Supervisors can also view offline service reps, if the supervisors have read access on the Service Resource object.
products:
  - Service Cloud
release: "264"
---
# Show All Offline Service Reps in Command Center for Service

Supervisors can monitor service reps and their work in the Agents tab of Command Center for Service. By default, supervisors can view all online service reps. Supervisors can also view offline service reps, if the supervisors have read access on the Service Resource object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128663e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128663e55 ">To change the user profile permissions for the Service Resource object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128663e55 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

An offline service rep is a user with a Service Resource that is set as Active and has a Resource Type of Agent. (See [Service Resource Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_resource_fields.htm&type=5&language=en_US).) As service reps with a Service Resource defined in this way go offline, they show as additional offline service reps.

To permit particular supervisors to view offline service reps, set the access at the user profile level.

1. From Setup, enter Profiles in the Quick Find box and select **Profiles**.
2. Select a profile.
3. Click **Edit**.
4. Scroll down to the Standard Object Permissions section.
5. Enable the Read property for the Service Resources object.

Command Center for Service checks up to 1,000 records when loading offline service reps. If your organization has more than 1,000 service reps, some offline reps may not be displayed.

Supervisors who have visibility on more than 1,000 service reps with associated service resources sometimes see inconsistent numbers of offline service reps. For example, consider this scenario.

- A company has 1,500 Salesforce users, and 300 are online. Command Center for Service loads the default 1,000 presumed offline users.
- Next, Command Center for Service loads the 300 online users.
- Let’s say 200 users of those 1,000 presumed offline users are online. Command Center for Service removes the 200 users from the 1,000 presumed offline users and shows 800 offline users and 300 online users.
- If a user comes online, Command Center for Service shows that user as online, as expected. If they’re one of the 800 previously offline users, Command Center for Service now shows 799 offline users. Otherwise it still shows 800 offline users.

Setting the access at the user profile level shows all offline service reps to supervisors with the profile. To reduce the set of service reps shown to the service reps that they oversee, create a supervisor configuration.

#### See Also

- [Create Service Resources for Service Reps](https://help.salesforce.com/s/articleView?id=service.omnichannel_skills_based_routing_create_service_resources.htm&release=264.0.0&type=5 "Create a service resource for each service rep to represent them. If Enhanced Omni-Channel is enabled, create a service resource for each rep to track their skills and proficiency levels. Service reps without a service resource won't appear in Command Center for Service when offline.")
- [Service Reps Tab](https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_agents_tab.htm&release=264.0.0&type=5 "Keep up with your reps’ presence statuses, channels, assigned queues, and open capacity. You can even see how long your reps have been logged in and when they last accepted new work.")
- [Change What Supervisors See in Command Center for Service](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_supervisor_configuration.htm&release=264.0.0&type=5 "Use a supervisor configuration to set which Command Center for Service tabs are visible, their order, and add custom tabs. You can specify which service reps, queues, skills, and actions a group of supervisors can see. To give your reps more privacy, hide the service rep timeline from these supervisors. You can set up a separate supervisor configuration for each group of supervisors.")