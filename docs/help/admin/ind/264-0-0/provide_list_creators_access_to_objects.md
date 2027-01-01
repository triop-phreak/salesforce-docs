---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85a9b1dcc31d068b556a5035eb623db3b8fdaec75682c2eecd1e0647fe71f521
title: Provide List Creators Access to Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/provide_list_creators_access_to_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.provide_list_creators_access_to_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a31ffea92c9bcca6b47fd3575744ccfdc9b2d3b7dd9106dd33dedd862eeb3d2
description: Give list creators access to the objects that they need to configure actionable lists and KPI Bar.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Provide List Creators Access to Objects

Give list creators access to the objects that they need to configure actionable lists and KPI Bar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Actionable List Members in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8217e78">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8217e78 ">To provide list creators access to objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8217e78 ">Actionable Segmentation permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the list creator profile, click **Edit**.
3. In the Standard Object Permissions section, enable the Read, Create, Edit, and Delete permissions for the Actionable List, Actionable List Column, Actionable List Key Performance Indicator Assignment, Actionable List Key Performance Indicator Definition, Actionable List Member, and Engagement Attendee objects.
4. In the Standard Object Permissions section, enable the View All Records permission for the target objects of actionable lists.
    
    The View All Records permission to target objects, such as Action, improves the performance of the Actionable List Members component.
5. Save your changes.