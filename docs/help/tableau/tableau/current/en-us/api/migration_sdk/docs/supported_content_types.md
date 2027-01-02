---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13cddece3aaf6133d22ce59eaa827385ecab4552ee9c691e7ff1f3f033ca2e68
title: Supported Content Types
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/migration_sdk/docs/supported_content_types.md
canonical_url: https://help.tableau.com/current/api/migration_sdk/en-us/docs/supported_content_types.html
source_site: help.tableau.com
content_type: documentation
content_hash: 27069234b4ee7751ada453d3b99602a37898a2114ef99d138fe46fcfd6285c9a
description: Documentation for the Tableau Migration SDK
---
# Supported Content Types

  

🕐 _3 min read_

The Migration SDK is equipped to migrate the following content types. If no filters are provided, items for all content types are migrated with some exceptions. Note the minimum permissions required to migrate each content type.

</tr> <table width="90%">
    <thead>
    <tr>
        <th width="20%">Content Type</th>
        <th width="30%">What is migrated</th>
        <th width="30%">What isn’t migrated</th>
        <th width="20%">Minimum permissions</th>
    </tr>
    </thead>
    <tbody>
    <tr>
        <td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_workbooks_and_views.htm#list_custom_views">Custom Views</a></td>
        <td><ul><li>Ownership</li><li>List of users for whom the custom view is default.</li></ul></td>
        <td></td>
        <td>
        <ul>
            <li><strong>Source</strong>: Site Administrator</li>
            <li><strong>Destination</strong>: Site Administrator</li>
          </ul>
        </td>
    </tr>
    <tr>
        <td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_data_sources.htm">Data Sources</a></td>
        <td><ul><li>Ownership</li><li>Permissions</li>
        <li>Tags</li><li>Labels</li><li>Embedded credentials, except for managed OAuth embedded credentials</li></ul></td>
        <td><ul><li>Revision History</li><li>Managed OAuth embedded credentials. Data sources will appear as failed in the manifest if they contain managed OAuth embedded credentials. For more information, see <a href="https://help.tableau.com/current/server/en-us/protected_auth.htm">OAuth Connections</a>.</li>
        </ul></td>
        <td>
        <ul>
            <li><strong>Source</strong>: Read (view), Connect, and ExportXml permissions on all data sources</li>
            <li><strong>Destination</strong>: Site Administrator</li>
          </ul>
        </td>
    </tr>
    <tr>
    <td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_extract_and_encryption.htm">Extract Refresh Schedules</a></td>
    <td>
    <ul>
    <li>Extract Refresh schedules with frequencies and intervals are migrated to cloud compatible schedules.
    Make sure you <a href="https://help.tableau.com/current/api/migration_sdk/en-us/docs/how_to_migrate.html#set-time-zone">set the correct time zone</a>. In the case where the time zones don't match, you must add a transformer to update the day/time of the scheduled task.</li>
    <li>Schedules with an hourly frequency and less than one hour intervals are migrated to have a one hour frequency. See <a href="https://help.tableau.com/current/online/en-us/schedule_add.htm#create-a-refresh-schedule">Schedule Refreshes on Tableau Cloud</a> for details about supported frequencies and intervals.</li>
    </ul>
    </td>
    <td>
    <ul>
    <li>Schedule Name</li>
    <li>Schedule Priority</li>
    <li>Schedule Execution Order (Parallel or Serial)</li>
    <li>Weekly frequency, with multiple days of the week selected</li>
    </ul>
    For more information, see <a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_jobs_tasks_and_schedules.htm">Jobs, Tasks, and Schedule Methods</a>.
    </td>
    <td><ul>
            <li><strong>Source</strong>: Site Administrator</li>
            <li><strong>Destination</strong>: Site Administrator</li>
          </ul></td>
    </tr>
    <tr>
        <td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_favorites.htm">Favorites</a></td>
        <td><ul>
        <li>Data source favorites</li>
        <li>Project favorites</li>
        <li>Workbook favorites</li>
        <li>View favorites</li>
        </ul>
        </td>
        <td>Flow favorites</td>
        <td>
        <ul>
            <li><strong>Source</strong>: Site Administrator</li>
            <li><strong>Destination</strong>: Site Administrator</li>
          </ul>
        </td>
    </tr>
    <tr>
        <td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_users_and_groups.htm">Group Sets</a></td>
        <td>Group sets and group linkage to group sets.</td>
        <td></td>
        <td>
        <ul>
            <li><strong>Source</strong>: Site Administrator</li>
            <li><strong>Destination</strong>: Site Administrator</li>
          </ul>
        </td>
    </tr>
    <tr>
        <td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_users_and_groups.htm">Groups</a></td>
        <td>Group membership for users.</td>
        <td>Group “All Users”</td>
        <td>
        <ul>
            <li><strong>Source</strong>: Site Administrator</li>
            <li><strong>Destination</strong>: Site Administrator</li>
          </ul>
        </td>
    </tr>
    <tr>
        <td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_projects.htm">Projects</a></td>
        <td>
          <ul>
            <li>Permissions</li>
            <li>Ownership</li>
          </ul>
        </td>
        <td></td>
        <td>
        <ul>
            <li><strong>Source</strong>: Read (view) permissions on all projects</li>
            <li><strong>Destination</strong>: Site Administrator</li>
          </ul>
        </td>
    </tr>
    <tr>
        <td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_subscriptions.htm">Subscriptions</a></td>
        <td>
          <ul>
            <li>Subscription schedules with frequencies and intervals are migrated to cloud compatible schedules. Make sure you <a href="https://help.tableau.com/current/api/migration_sdk/en-us/docs/how_to_migrate.html#set-time-zone">set the correct time zone</a>. In the case where the time zones don't match, you must add a transformer to update the day/time of the subscription.</li>
            <li>Schedules with an hourly frequency and less than one hour intervals are migrated to have a one hour frequency. See <a href="https://help.tableau.com/current/online/en-us/subscribe_user.htm#set-up-a-subscription-for-yourself-or-others">Set up subscriptions on Tableau Cloud</a> for details about supported frequencies and intervals.</li>
          </ul>
        </td>
        <td>
        <ul>
        <li>Schedule Name</li>
        <li>Schedule Priority</li>
        <li>Schedule Execution Order (Parallel or Serial)</li>
        <li>Weekly frequency, with multiple days of the week selected</li>
        </ul>
        For more information, see <a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_jobs_tasks_and_schedules.htm">Jobs, Tasks, and Schedule Methods</a>.
        </td>
        <td>
        <ul>
            <li><strong>Source</strong>: Site Administrator</li>
            <li><strong>Destination</strong>: Site Administrator</li>
          </ul>
        </td>
    </tr>
    <tr>
        <td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_users_and_groups.htm">Users</a></td>
        <td></td>
        <td></td>
        <td>
          <ul>
            <li><strong>Source</strong>: Site Administrator</li>
            <li><strong>Destination</strong>: Site Administrator</li>
          </ul>
        </td>
    </tr>
    <tr>
        <td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_workbooks_and_views.htm">Workbooks</a></td>
        <td><ul><li>Ownership</li><li>Permissions</li>
        <li>Tags</li><li>Embedded credentials, except for managed OAuth embedded credentials</li></ul></td>
        <td><ul><li>DataAccelerationConfig</li>
        <li>Managed OAuth embedded credentials. Workbooks will appear as failed in the manifest if they contain managed OAuth embedded credentials. For more information, see <a href="https://help.tableau.com/current/server/en-us/protected_auth.htm">OAuth Connections</a>.</li>
        <li>Labels</li></ul></td>
        <td>
        <ul>
            <li><strong>Source</strong>: Read (view) and ExportXml permissions on all workbooks</li>
            <li><strong>Destination</strong>: Site Administrator</li>
          </ul>
        </td>
    </tr>
      <tr>
        <td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm">Prep Flows</a></td>
        <td><ul><li>Ownership</li><li>Permissions</li>
        <li>Tags</li><li>Description</li>
        <li>Project location</li>
        <li>Embedded credentials, except for managed OAuth embedded credentials</li>
        </ul></td>
        <td><ul>
        <li>Managed OAuth embedded credentials. Prep flows will appear as failed in the manifest if they contain managed OAuth embedded credentials. For more information, see <a href="https://help.tableau.com/current/server/en-us/protected_auth.htm">OAuth Connections</a>.</li>
        <li>Labels</li></ul></td>
        <td>
        <ul>
            <li><strong>Source</strong>: Read (view) and ExportXml permissions on all Prep flows</li>
            <li><strong>Destination</strong>: Site Administrator</li>
          </ul>
        </td>
    </tr><tr>
        <td><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm">Prep Flow Tasks</a></td>
        <td><ul><li>Prep flow run task schedules (Server-to-Server, Server-to-Cloud, and Cloud-to-Cloud) with frequencies and intervals are migrated to cloud compatible schedules. Make sure you set the correct time zone. In the case where the time zones don't match, you must add a transformer to update the day/time of the scheduled task.
Schedules with an hourly frequency and less than one hour intervals are migrated to have a one hour frequency. See <a href="https://help.tableau.com/current/online/en-us/schedule_add.htm">Schedule Refreshes on Tableau Cloud</a> for details about supported frequencies and intervals.</li>
        </ul></td>
        <td><ul><li>Schedule Name</li>
        <li>Schedule Priority</li>
        <li>Schedule Execution Order (Parallel or Serial)</li>
        <li>Weekly frequency, with multiple days of the week selected</li>
        <li>
        For more information, see <a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_jobs_tasks_and_schedules.htm">Jobs, Tasks, and Schedule Methods</a>.</li></ul></td>
        <td>
        <ul>
            <li><strong>Source</strong>: Site Administrator</li>
            <li><strong>Destination</strong>: Site Administrator</li>
          </ul>
        </td>
    </tr>
    </tbody>
</table>