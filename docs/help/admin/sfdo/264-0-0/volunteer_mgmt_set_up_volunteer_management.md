---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aec2f4f44dd907730d8cc8789f9c417b5834e5403be9c5452e14558ae429b4b9
title: Set Up Volunteer Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/volunteer_mgmt_set_up_volunteer_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_set_up_volunteer_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe5f01cd38c50be5eed94ba93ea418f1681f1696c7af74566192420dc0232f20
description: Set up Volunteer Management for your organization. Assign permissions, turn on the feature, configure locations and operating hours, and set a default status for job position assignments.
products:
  - Nonprofit
release: "264"
---
# Set Up Volunteer Management

Set up Volunteer Management for your organization. Assign permissions, turn on the feature, configure locations and operating hours, and set a default status for job position assignments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Volunteer Management is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40476e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40476e71 ">To set up and use Volunteer Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40476e71 ">Manage Volunteer Data permission set</td>

          </tr>
        </tbody>
      </table>

## Assign Volunteer Management Permission Sets

Provide users with the necessary access to use Volunteer Management features.

Before you set up Volunteer Management, [enable Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).

1. Assign the Manage Volunteer Data permission set to your users.
2. To access your Experience cloud site, assign users the Manage Volunteer Work in Experience Cloud permission set.
3. To access your Experience Cloud site as a guest, assign the Volunteer Management in Experience Cloud Guest Access permission set.
4. To set up and use Agentforce in Volunteer Management, assign the Use Volunteer Agent (beta) permission set.
5. To make all fields across the objects readable by all users, set the organization-wide sharing settings default for Volunteer Management objects to Public Read Only. For greater access, set the default to Public Read/Write.

SEE ALSO:

[Volunteer Management Editions and Permissions](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_editions_and_permissions.htm&release=264.0.0&type=5 "Review the supported products and editions for Volunteer Management. Then learn about how your product handles permissions and how to assign them.")

## Turn On and Set Up Volunteer Management

To manage volunteers in Salesforce, turn on Volunteer Management and configure settings for locations, operating hours, and job position assignment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note Try out Volunteer Management in a sandbox before turning it on in your Salesforce org. After you turn on Volunteer Management, you can't turn it off.

1. From Setup, in the Quick Find box, enter Volunteer, and then select **Volunteer Management Settings**.
2. Turn on Volunteer Management.
3. Set up locations.
    1. From the Object Manager, on the Location object, add picklist values for the Location Type field.
    2. Save your changes.
    3. From the Locations page in Salesforce, click **New**.
    4. Provide the location **Name**, **Location Type**, and other details as necessary.
    5. To add an additional location, click **Save & New**, or click **Save** to complete your work.
4. Set up operating hours.
    1. From the Operating Hours page in Salesforce, click **New**.
    2. Provide a name and a time zone for the new operating hours.
    3. To save additional operating hours, click **Save & New**, or click **Save** to complete your work.
5. Set a default value for the Status field on the Job Position Assignment object.
    
    For example, select **Upcoming**, or **In Progress** as the default status for job position assignments.

## Create Locations

To help users and volunteers better understand where opportunities are, create locations in Salesforce for your organization and initiatives.

1. From the App Launcher, find and select **Locations**.
2. Click **New**.
3. Name the location.
4. Select a **Location Type**.
5. Provide other details of the location, such as a time zone, address, driving directions, a description, an external reference, and parent location.
6. Save your work.
7. Repeat this task for all of your locations.

## Create Competencies

Define the skills needed for your initiatives so you can match the right volunteers to the right positions. Create competencies that meet the needs of the job positions that support your initiatives.

1. From the App Launcher, find and select **Competencies**.
2. Click **New**.
3. Name the competency.
4. Describe the competency.
5. Save your work.
6. Repeat this task for all of your competencies.

## Create Examinations

Create examinations that qualify volunteers for licenses or permits that are required or preferred to work with your organization.

1. From the App Launcher, find and select **Examinations**.
2. Click **New**.
3. Name the examination.
4. Describe the examination.
5. Save your work.
6. Repeat this task for all examinations to license or permit volunteers.