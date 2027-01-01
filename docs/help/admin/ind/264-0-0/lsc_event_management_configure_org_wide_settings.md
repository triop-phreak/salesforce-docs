---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56d6bddd53ee81ef7d0380c5b07aeba6264ec5e070a044988893ae80f81e35e7
title: Configure Org-Wide Settings for Event Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_configure_org_wide_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b06b6f3134ae2cd3af874b7b8374dcdaaad2f229f13c19313ce5858d279c5d05
description: Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.
products:
  - Life Sciences
release: "264"
---
# Configure Org-Wide Settings for Event Management

Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d243877e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243877e64 ">To configure Admin Console settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243877e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select the Event Management tile.
3. In the left navigation pane, select **Field Events Org Level Settings**.
4. Configure the general settings.
    1. For Presentation Subject Material Template Types, select the template type value that represents presentations in a managed event.
        
        Admins must first create the dynamic picklist in the Subject Material Template object’s Template Type field.
    2. To determine expense amounts using the exchange rate on the day of transaction, select **Use Historical Transaction Rate to calculate expenses**.
        
        This setting uses the Dated Exchange Rates configured in Manage Currencies in Setup.
    3. To enable the event manager to review the event, select **Include manager as event approver**.
        
        When you select this setting, and if the sales rep creating the event is set as the primary owner of the event, the sales rep user's manager is automatically added as the approver of the event. When you deselect this setting, the manager is added as the coordinator of the event.
        
        This setting only assigns an event participant role. It doesn't create a Salesforce Approval Process, Flow Approval, or native approval work item. Configure the actions available to the Approver role in the Life Sciences workflow. Native Salesforce approval is an optional integration with its own configuration.
    4. For Concluded Event Status, configure the managed event’s status value or values that indicate that the event has ended.
        
        Make sure you select every Managed Event Status value that your process treats as concluded. An event is concluded if its status is in this setting; all other values mean not concluded. For example, if you configure Completed in the concluded setting, an event in Completed is concluded and an event in Approved isn't. If your process uses Archived instead, include Archived in this setting. A label such as Closed or Completed has no special concluded meaning when it isn't included in this setting.
        
        For concluded events, monetary cap totals use actual expenses. For events that aren't concluded, totals use the greater of actual expenses and estimated plus committed expenses. See [Monetary Caps](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_monetary_cap.htm&release=264.0.0&type=5 "Track event expenses and compare the total against an account's spending limit to determine whether the account can be added to the event. Monetary caps are account-level restrictions that limit the expense amounts that are allocated to a healthcare professional account across the events they're added to, for specific expense categories and for a specific period of time. These restrictions apply when an event organizer allocates actual or estimated costs to a participant, and when they add an attendee or expert to an event.").
        
        This setting doesn't define record-edit permissions or allowed workflow transitions. Configure those through workflow operations, conditions and actions.
5. Configure the participant role settings. Make sure you create event management participant types, participant roles, and mapping records between the type and role before you complete these steps.
    1. For Attendee Participant Default Role, select the custom picklist value in the Event Management Participant Role’s Role field that the attendee participant type maps to.
    2. For Expert Participant Default Role, select the custom picklist value in the Event Management Participant Role’s Role field that the expert participant type maps to.
    3. For Write-In Participant Default Role, select the custom picklist value in the Event Management Participant Role’s Role field that the write-in participant type maps to.
    4. For Non-Profiled Participant Default Role, select the custom picklist value in the Event Management Participant Role’s Role field that the non-profiled participant type maps to.
6. Configure event logistics settings.
    1. For Venue Resource Type, select the managed event resource’s resource type picklist value that represents a designated venue for events to take place.
    2. For Healthcare Organization Resource Type, select the managed event resource’s resource type value that represents the HCO where an event can take place.
    3. For Managed Event Resource Confirmed Status, select the managed event resource’s status value that indicates that a resource has been confirmed as the location for an event.
    4. For Managed Event Resource Preference Confirmed Status, select the managed event resource preference’s status value that indicates that a resource preference has been confirmed as the location for an event.
7. Save your changes.