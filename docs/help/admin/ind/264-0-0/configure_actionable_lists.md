---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51a686c53c01f839ebc3cc2d37b4311fec8eb274bcd9cb07800b438c7cd732f2
title: Configure and Assign Actionable Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_actionable_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_actionable_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e686d0a4b60c5a8eef0c6af1bd9bd396b523e9c840cc51a3d8deef2051bc17a
description: Prioritize actionable lists based on business goals, and help agents engage with prospects.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure and Assign Actionable Lists

Prioritize actionable lists based on business goals, and help agents engage with prospects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Actionable List Members in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9164e78">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9164e78 ">To configure and assign actionable lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9164e78 ">Actionable Segmentation permission set</td>

          </tr>
        </tbody>
      </table>

To help agents prioritize prospects, select a priority for an actionable list. To guide the agents through the business process associated with the actionable list, set up an OmniScript. Finally, assign the actionable list to agents for them to engage with the prospects and do business with them.

![Configure list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/configure_list.png)

1. Click **Configure and Assign List** on the Actionable List record page.
2. Select a priority for the actionable list:
    - Low
    - Medium
    - High
3. If you want to show an OmniScript in the Actionable List Engagement component, enter the OmniScript’s key in the CheckType/CheckSubType/Language format.
    
    To find the CheckType/CheckSubType data, from the App Launcher, find and select **OmniStudio**, and then go to the Type column of the OmniScripts tab. To find the language information, go to the Language column.
    
    The key must be of an active OmniScript.
    
    The key mustn’t be case-sensitive.
4. Click **Next**.
5. To assign the entire actionable list to an agent, click **User**, and then select a user.
6. To assign the actionable list to a queue, click **Queue**, and then select a queue.
    
    Before list creators can assign a list to a queue, Omni-Channel must be enabled and the queue must exist in the Salesforce org. To enable Omni-Channel, see [Enable Omni-Channel](https://help.salesforce.com/s/articleView?language=en_US&id=sf.omnichannel_enable.htm&type=5). To create a queue, see [Set Up Queues](https://help.salesforce.com/s/articleView?id=service.queues_overview.htm&type=5&language=en_US).
    
    To configure a queue for routing prospects through Omni-Channel, see [Route Work with Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_route_work.htm&type=5&language=en_US).
    
    The queue routes prospects to agents. When agents accept the assigned prospects through Omni-Channel, the prospects are added to Outreach List.
7. To assign each prospect in the actionable list to the respective record owner, click **Record Owner**.
    
    If the record owner of a prospect isn't active or is of the CSPLitePortal, AutomatedProcess, CloudIntegrationUser, CSNOnly, CSNExternal, DBLite, LicenseManager, SFDCAdmin, PartnerNetwork, ExternalWHO, SelfService, or Guest share type, to assign the prospect to an agent, change the record owner.
    
    If the agent isn't active or the share type of the agent is CSPLitePortal, AutomatedProcess, CloudIntegrationUser, CSNOnly, CSNExternal, DBLite, LicenseManager, SFDCAdmin, PartnerNetwork, ExternalWHO, SelfService, or Guest, to assign the prospect, change the agent.
    
    When configuring an actionable list for the first time, list creators can select an assignment type and turn on Future Assignment Rule. In the rule, list creators can select either the current assignment type or a different assignment type. If new prospects are added to the actionable list in the future, the rule assigns the prospects to agents automatically. In a configured list, list creators can modify only Future Assignment Rule. The list creators can't modify the current assignment details.
    
    If list creators decide to turn off Future Assignment Rule, new prospects aren’t assigned to agents automatically any longer. Turning on the rule again starts automatic prospect assignment immediately.
8. Click **Next**.
9. To sort the prospects in Outreach List, select a field to sort by, and then set the sort order.
10. Click **Next**.
11. To modify the setup or assignees, click **Edit**.
12. Save your changes.

The actionable list is configured and assigned to agents. If the actionable list has more than 200 records, list creators receive a notification email after the configuration request process is completed. List creators can submit a new configuration request only after the previous request is processed.

#### See Also

- [OmniStudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)