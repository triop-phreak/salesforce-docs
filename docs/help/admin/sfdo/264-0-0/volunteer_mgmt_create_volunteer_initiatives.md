---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11aba20bc2b7164a2220c5f19dc0a74bea029fff2e3c53ef754b2b5e7f3ef24d
title: Create Volunteer Initiatives
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/volunteer_mgmt_create_volunteer_initiatives.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_create_volunteer_initiatives.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76c9830f456ff3676a31529993cfe5dedeae73e75e2acfe17e801547f6f71061
description: Set up initiatives for volunteers to help your organization accomplish its goals. Specify start and end dates, the number of volunteers needed, and the total number of volunteer hours to be filled.
products:
  - Nonprofit
release: "264"
---
# Create Volunteer Initiatives

Set up initiatives for volunteers to help your organization accomplish its goals. Specify start and end dates, the number of volunteers needed, and the total number of volunteer hours to be filled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Volunteer Management is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41616e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41616e71 ">To create volunteer initiatives:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41616e71 ">Manage Volunteer Data permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Volunteer Initiatives page, click **New**.
2. On the New Volunteer Initiative window, enter the name of the initiative.
3. If this is an initiative that is part of a larger initiative, search for and select the parent volunteer initiative.
    
    You can have up to 1,000 child initiatives per parent initiative.
4. Fill out the fields that are applicable to the initiative.
5. If you have an Experience Cloud site that you want to make this initiative available in, select **Published**.
6. Save your work.

The new initiative is available on the Volunteer Initiative page.

SEE ALSO:

- [VolunteerInitiative Object Reference](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/volunteer_mgmt_api_objects_volunteer_initiative.htm)