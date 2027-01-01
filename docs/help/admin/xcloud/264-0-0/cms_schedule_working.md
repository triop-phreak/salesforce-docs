---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c301759a73717c9cf9df4be26f8dcea64cf2fb7b73782202779e061b0191c555
title: Work with Content Publication Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_schedule_working.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_schedule_working.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f8f26298803e7526887ac74a4e808408727094b87e0273843655d6eef679a0d
description: Content admins and content managers can manage publication schedules and statuses for the entire CMS workspace with the Publication Calendar. From the Publication Calendar, you can manage all scheduled content for the CMS workspace in one location. Or you can manage schedules for a content item on the Publication Activity tab of its content detail page. When you create and edit publication schedules, keep these considerations in mind.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Work with Content Publication Schedules

Content admins and content managers can manage publication schedules and statuses for the entire CMS workspace with the Publication Calendar. From the Publication Calendar, you can manage all scheduled content for the CMS workspace in one location. Or you can manage schedules for a content item on the Publication Activity tab of its content detail page. When you create and edit publication schedules, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You can schedule content in CMS workspaces and enhanced CMS workspaces, with some differences.

Both types of workspaces provide a Publication Calendar view and a Publication Activity tab on the content detail page. To view and manage all the scheduled content in the workspace, use the Publication Calendar. To view and manage the publication schedules for an individual content item, use the Publication Activity tab on the content detail page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20.833333333333332%">
        <col style="width:31.874999999999996%">
        <col style="width:26.45833333333333%">
        <col style="width:20.833333333333332%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3072e83">Workspace Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3072e86">Schedule Status</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3072e89">Publication Calendar</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3072e92">Publication Activity Tab</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Workspace Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3072e83 ">CMS Workspace</td>

          <td data-label="Schedule Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d3072e86 ">
            <ul>
              <li>Pending: Content publications that are scheduled to publish or unpublish. You can edit
                or delete pending publication schedules up to five minutes before their scheduled
                publication time.</li>

              <li>Completed: Content publications that have successfully published or unpublished
                according to their schedule. You can view schedule details for completed schedules.</li>

              <li>Canceled: Content publications that are deleted. This status is visible only on the
                Publication Activity tab. </li>

              <li>Failed: Content publications that didn’t complete their scheduled publish or unpublish.
                This status is visible only on the Publication Calendar.</li>

            </ul>
          </td>

          <td data-label="Publication Calendar" class="slds-cell-wrap" style="vertical-align:top;" headers="d3072e89 ">The Publication Calendar is organized into three tabs, which correspond to the
            schedule’s status: Pending, Completed, and Failed. Each tab displays the publication date,
            publication name, and the user who last modified the schedule. </td>

          <td data-label="Publication Activity Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d3072e92 ">The Publication Activity tab shows publication activity for each content version and
            includes publication date, publication name, and status. To make sure you’re viewing the
            correct version of your content, refer to the Version History card.</td>

        </tr>
        <tr class="">
          <td data-label="Workspace Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3072e83 ">Enhanced CMS Workspace</td>

          <td data-label="Schedule Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d3072e86 ">
            <ul>
              <li>Successful: The publication schedule was processed and completed with no errors. You can
                view schedule details,but you can’t edit or delete completed schedules.</li>

              <li>Pending: The publication schedule is planned, and will process in the future. You can
                edit and delete pending schedules. </li>

              <li>Error: The publication schedule was processed with no errors. Open the schedule details
                page and view more information about the errors.</li>

              <li>Deleted: The publication schedule was deleted. </li>

            </ul>
          </td>

          <td data-label="Publication Calendar" class="slds-cell-wrap" style="vertical-align:top;" headers="d3072e89 ">The Publication Calendar is a single table that displays the publication date,
            publication name, action (publish or unpublish), status, and which user last edited the
            schedule.</td>

          <td data-label="Publication Activity Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d3072e92 ">
            <p>The Publication Activity tab displays the publication date, publication name, action
              (publish or unpublish), status, and which user last edited the schedule for the current
              version of the content.</p>
            <p style="margin-bottom:0;">By default, the Publication Activity tab shows the pending schedule events for a content
              item, and the Publication Calendar shows all successful, pending, and error schedule events
              for the enhanced CMS workspace. To customize your views, filter by status.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Considerations for both CMS workspaces and enhanced CMS workspaces

- You can schedule content to publish or unpublish at least five minutes in the future. The time zone field defaults to that of your org. When you create a publication schedule for regional content, consider the time zone of the intended audience.
- Referenced content can't be unpublished with a publication schedule. Instead, you must unpublish it from its content detail page.
- The publication schedule applies to the version of content at the time of scheduling. If you edited the content after it’s scheduled, the newer version isn’t published as part of the scheduled event. Any content referencing it points to the latest published version.

## Considerations for enhanced CMS workspaces

- You can create a publication schedule for content or content variants, and can include other content or content variants as referenced content in the schedule. You can only create a publication schedule for content or content variants that aren’t part of a pending schedule. However, you can include content as a reference in multiple pending schedules. If the content is already published at the time of the scheduled event, no operation is performed on the content item.
- You can include published content in a future publication schedule. This way, if another user unpublishes the content, it can be published again at a designated time.
- You can delete content or content variants that aren’t part of a publication schedule. First, delete the publication schedule, then delete the content.