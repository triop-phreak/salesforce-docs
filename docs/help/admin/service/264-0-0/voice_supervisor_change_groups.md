---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1e466934c02abc6bc49f911855f373e3007691dde183e38189667c6ce02bd90
title: Change Reps Assigned to Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_supervisor_change_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_supervisor_change_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ded24babb1eb6df27c9436163bb80269778c07d06bbd7eac71f36963d5e2817a
description: When Queue Management is enabled, supervisors can reassign reps to contact center groups on the fly. For example, if a queue gets swamped with calls and reps are running at capacity, a supervisor can reassign a group of reps from another queue. You can’t reassign reps from different contact centers at the same time. Instead, make changes to each contact center separately.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Change Reps Assigned to Groups

When Queue Management is enabled, supervisors can reassign reps to contact center groups on the fly. For example, if a queue gets swamped with calls and reps are running at capacity, a supervisor can reassign a group of reps from another queue. You can’t reassign reps from different contact centers at the same time. Instead, make changes to each contact center separately.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104124e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104124e75 ">To change groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104124e75 ">
              <p>Manage Queue Memberships</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Users</p>
            </td>

          </tr>
        </tbody>
      </table>

When changes are made to a Salesforce contact center group, those changes are also updated in the associated Amazon Connect routing profile. 

1. To see the Change Groups button in Command Center for Service, your admin must perform these prerequisite steps.
    
    - Enable Queue Management.
    - Add Change Groups to the actions in the supervisor configuration assigned to you.
2. In the Service Reps tab of Command Center for Service, click **Change Groups**.
    
    ![The Change Groups button appears at the top of the Service Reps tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/omni_supervisor_change_groups.png)
3. Select the reps that you want to reassign.
4. Select their new group.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note If Queue Management isn’t enabled, no groups appear. When reassigning a rep, you must assign them to a contact center group. If you don't select a group, you'll receive an error.
    
    ![The modal shows the reps assigned to each group.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_change_groups.png)
5. Click **Apply**.

All affected reps receive an email about the change. To apply the change, each rep must set their Omni-Channel status to offline, and then back to any available status. If a change can’t be applied, check your email for the details.

#### See Also

- [Manage Contact Center Queues in Salesforce and Your Telephony Provider Using Groups](https://help.salesforce.com/s/articleView?id=service.service_omni_queues_manage.htm&release=264.0.0&type=5 "If your telephony provider supports assigning groups of reps to queues, use Queue Management. With Queue Management, you manage Salesforce reps by assigning them to contact center groups. For example, you can create different groups of reps based on skills, such as product support and sales.")
- [Change What Supervisors See in Command Center for Service](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_supervisor_configuration.htm&language=en_US)