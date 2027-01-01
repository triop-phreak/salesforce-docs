---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05875677cfe210965261734898e471ee9454bda23dfeab0d5102be60b3b5a1f6
title: Set Up Controlled Visibility with a Custom Container Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_set_up_controlled_visibility_with_container_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_set_up_controlled_visibility_with_container_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc33ae27c55025c17c52951ea0e9299475ffe676186e5afd1aa8675228aab82a
description: Provide high-level activity awareness to users while restricting access to underlying sensitive or regulated records.
products:
  - Life Sciences
release: "264"
---
# Set Up Controlled Visibility with a Custom Container Object

Provide high-level activity awareness to users while restricting access to underlying sensitive or regulated records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d168076e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168076e68 ">To create a custom container object</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168076e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Use a custom container object when you need to provide visibility into an activity without granting access to the source record. This is a common requirement in highly regulated Life Sciences environments where awareness is needed for coordination, but access is restricted for compliance.

In this model, you use automation (such as Apex) to stamp or copy only specific, non-sensitive fields from a protected record (like a Medical Inquiry) into a secondary Container record. The Activity Timeline then displays the container record instead of the original record.

1. [Create a custom container object](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_custom_activities.htm&release=264.0.0&type=5 "Create a container object to link custom activity records to their associated accounts and display them in the Activity Timeline. Use the Entity Type picklist field to define and represent the specific custom activity types you want to display for your users.") to serve as the storage for stamped activity data. You can control visibility and sharing to activity information by configuring access to the container objects.
    1. Master-Detail Relationship: Access to container records follows the parent Account’s sharing.
    2. Lookup Relation: Access can be controlled using sharing rules or Apex logic.
2. [Set up triggers](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_custom_activities_setup_apex.htm&release=264.0.0&type=5 "Automate container record creation and maintenance to keep them in sync and visible on the activity timeline whenever users create, update, or delete custom activity records. While you can implement this automation for using Flow, Apex, or other supported automation tools, this topic provides instructions for implementing it by using Apex.") to automatically copy selected fields from the original activity record into the container object. This also determines which fields appear in the Activity Timeline.
3. [Add the custom object to the Activity Timeline display settings](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_add_custom_activities.htm&release=264.0.0&type=5 "Show custom activities in the Activity Timeline by adding the container object to the Activity Timeline settings.").
4. Disable the standard activity display to ensure users only see the stamped records, thus preventing the display of duplicate records in the Activity Timeline.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_example.png)

Example

A Medical Science Liaison (MSL) conducts a highly sensitive scientific exchange with a doctor. Due to compliance Firewalls, a Sales Rep is strictly prohibited from seeing the clinical details of that discussion. However, to avoid duplicating outreach, the sales rep needs to know that a meeting occurred. By stamping only the Date and MSL Name into a container object, the sales rep sees the event on the timeline but is physically blocked from clicking into or viewing the sensitive MSL notes.