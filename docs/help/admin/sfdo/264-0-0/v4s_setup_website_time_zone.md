---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be15d5cfe1f0e4f42f4f4b10f41ddd23fba2143a095a3ee20208e519bd057915
title: Manage Time Zones for Displaying Volunteer Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_setup_website_time_zone.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_website_time_zone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33571057810c63109a3769029daf792776b28f058c782bb2007527aeae952270
description: Time zones can be complex for some organizations. Salesforce offers multiple ways to set time zone for users, Campaigns, and Jobs.
products:
  - Nonprofit
release: "264"
---
# Manage Time Zones for Displaying Volunteer Jobs

Time zones can be complex for some organizations. Salesforce offers multiple ways to set time zone for users, Campaigns, and Jobs.

If your operations don't typically deal with time zone differences, you don't need to worry about all the options, and neither does your volunteer coordinator. Simply change the Site Guest User's default time zone to your local time, for all Campaigns and Jobs. If your coordinator happens to plan an event in a different time zone, it's easy for her to make a one-off change for a specific Campaign or Job.

If your operations are more complicated—hosting events in multiple locations that cross time zones or drawing volunteers from different time zones—get familiar with how the Site Guest User's time zone interacts with the other time zone settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5684e49">What happens when . . .</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5684e52">Time Zone Displayed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="What happens when . . ." class="slds-cell-wrap" style="vertical-align:top;" headers="d5684e49 ">Your volunteer coordinator or another user saves a Shift's Start
              Date and Time in <span id="v4s_setup_website_time_zone__guid-620339a2-0192-438d-9d16-aca2f93e0404"><a name="v4s_setup_website_time_zone__guid-620339a2-0192-438d-9d16-aca2f93e0404"><!-- --></a>V4S</span>
            </td>

            <td data-label="Time Zone Displayed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5684e52 ">The time zone specified in the user's <span id="v4s_setup_website_time_zone__guid-8cace8a7-17af-4f2a-b3d5-d78df033a6be"><a name="v4s_setup_website_time_zone__guid-8cace8a7-17af-4f2a-b3d5-d78df033a6be"><!-- --></a>Salesforce</span> user account, converted to GMT.</td>

          </tr>
          <tr class="">
            <td data-label="What happens when . . ." class="slds-cell-wrap" style="vertical-align:top;" headers="d5684e49 ">A different user views the saved Shift's Start Date and Time in
              <span id="v4s_setup_website_time_zone__guid-3a87db75-9bef-4edd-8936-bef7034e922f"><a name="v4s_setup_website_time_zone__guid-3a87db75-9bef-4edd-8936-bef7034e922f"><!-- --></a>V4S</span>
            </td>

            <td data-label="Time Zone Displayed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5684e52 ">The time zone specified in the user's <span id="v4s_setup_website_time_zone__guid-04081dd8-c6ab-4a86-b863-869dffa32c7f"><a name="v4s_setup_website_time_zone__guid-04081dd8-c6ab-4a86-b863-869dffa32c7f"><!-- --></a>Salesforce</span> user account. Users in different time zones see different
              times.</td>

          </tr>
          <tr class="">
            <td data-label="What happens when . . ." class="slds-cell-wrap" style="vertical-align:top;" headers="d5684e49 ">Your public website displays the saved Shift's Start Date and
              Time (on the Job Calendar or Job Listing)</td>

            <td data-label="Time Zone Displayed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5684e52 ">
              <p>The time in GMT converted to one of these time zones, in this
                order of precedence:</p>
              <ol>
                <li>The Job's Volunteer Website Time Zone, if set.</li>

                <li>The Campaign's Volunteer Website Time Zone, if set.</li>

                <li>The Site Guest User profile's time zone, if set.</li>

              </ol>
              <p style="margin-bottom:0;">If none are set, the time is displayed in GMT.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="What happens when . . ." class="slds-cell-wrap" style="vertical-align:top;" headers="d5684e49 ">A <span id="v4s_setup_website_time_zone__guid-9fe042fa-496d-4963-85f2-5cbe58516614"><a name="v4s_setup_website_time_zone__guid-9fe042fa-496d-4963-85f2-5cbe58516614"><!-- --></a>Salesforce</span> email displays the saved Shift's Start Date and Time</td>

            <td data-label="Time Zone Displayed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5684e52 ">
              <p>The Default Time Zone specified in your organization's
                Profile.</p>
              <p style="margin-bottom:0;">The only way to control this time zone setting is by changing
                it organization-wide from Setup, in Company Profile. This is a known limitation of <span id="v4s_setup_website_time_zone__guid-48587208-ee8f-45ca-8995-30c6683888be"><a name="v4s_setup_website_time_zone__guid-48587208-ee8f-45ca-8995-30c6683888be"><!-- --></a>V4S</span>.</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Change the Site Guest User Profile's Default Time Zone](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_website_time_zone.htm&release=264.0.0&type=5)**  
    Volunteers for Salesforce defaults to showing Campaigns, Jobs, and Shifts in the GMT (Greenwich Mean Time) time zone. If your organization prefers a different standard, change the default setting in the Site Guest User profile.
- **[Configure Date Time Formatting for the Site Guest User Profile (Upgrades Only)](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_website_time_zone.htm&release=264.0.0&type=5)**  
    Starting in Volunteers for Salesforce version 3.0, we format date time in the backend in Salesforce rather than in the user's browser. If you're upgrading from a pre-3.0 version, update the Site Guest User profile so that the System Note field on Volunteer Shifts is visible to the profile. Otherwise, date time formatting remains inconsistent with the latest version and affects how your Shift times are displayed.

## Change the Site Guest User Profile's Default Time Zone

Volunteers for Salesforce defaults to showing Campaigns, Jobs, and Shifts in the GMT (Greenwich Mean Time) time zone. If your organization prefers a different standard, change the default setting in the Site Guest User profile.

1. Back on your Site Detail page, click **Public Access Settings**.
2. Click **Assigned Users**.
    
    ![Assigned Users button on the Guest User profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/guest_profile_assigned_users.png)
3. Next to your Site Guest User, click **Edit**.
    
    ![Edit link next to the Guest User profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/guest_user_profile_edit.png)
4. Under Locale Settings, change the default Time Zone from GMT to your preferred local time zone.
    
    ![Locale settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/guest_user_locale.png)
5. **Save** your changes.

## Configure Date Time Formatting for the Site Guest User Profile (Upgrades Only)

Starting in Volunteers for Salesforce version 3.0, we format date time in the backend in Salesforce rather than in the user's browser. If you're upgrading from a pre-3.0 version, update the Site Guest User profile so that the System Note field on Volunteer Shifts is visible to the profile. Otherwise, date time formatting remains inconsistent with the latest version and affects how your Shift times are displayed.