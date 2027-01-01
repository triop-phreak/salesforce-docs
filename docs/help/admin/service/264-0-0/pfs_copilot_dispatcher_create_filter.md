---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd2cca746db6f394b941a939ed5ef738ba7a30374a6cd5f21cdd895ac7d87308
title: Find and Filter Service Appointments with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_copilot_dispatcher_create_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_copilot_dispatcher_create_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce41273bb87a6809e5073a046d52dea03deab3e02597aa8f8072db9bcc62b7d7
description: As a dispatcher, use Agentforce to search for any service appointment by using natural language rather than searching from the appointment list. You can also ask Agentforce to create filters in the appointment list based on your search criteria. Access these filters from the My Agentforce Searches section of the filter list.
products:
  - Field Service
release: "264"
---
# Find and Filter Service Appointments with Agentforce

As a dispatcher, use Agentforce to search for any service appointment by using natural language rather than searching from the appointment list. You can also ask Agentforce to create filters in the appointment list based on your search criteria. Access these filters from the My Agentforce Searches section of the filter list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions, with an <strong>Agentforce for Field Service</strong> license. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139698e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139698e83 ">To access Field service agent actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139698e83 ">Access Agent Topics and Actions for Field Service</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139698e83 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139698e83 ">Use Agentforce Default Agent </td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

1. Ask Agentforce to search for appointments. For example, “Show me unscheduled appointments that are due today.”
    
    The AI agent shows a list of appointments that match your search criteria (1).
2. Ask the AI agent to create a filter for you by using a phrase such as “Create a filter” (2). For example utterances, see [Recommended Agentforce Utterances for Dispatchers](https://help.salesforce.com/s/articleView?id=service.pfs_copilot_dispatcher_interact.htm&release=264.0.0&type=5 "You can interact with Agentforce by using natural language phrases. Use it to generate a summary of your schedule, or to search for service appointments and create a filter based on your search criteria.").
    
    The filter appears in the filter list (3), and your appointments are shown in the appointments list (4), enabling you to take appropriate action.
    
    ![Agentforce filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/filter_action.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note You can access the filter again from the My Agentforce Searches section in the filters list, according to the date and time you created the filter. ‌To see details about your search, hover over the tooltip.

#### See Also

- [Set Up the Field Service Dispatching Agent](https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_dispatcher_setup.htm&language=en_US)
- [Recommended Agentforce Utterances for Dispatchers](https://help.salesforce.com/s/articleView?id=service.pfs_copilot_dispatcher_interact.htm&release=264.0.0&type=5 "You can interact with Agentforce by using natural language phrases. Use it to generate a summary of your schedule, or to search for service appointments and create a filter based on your search criteria.")