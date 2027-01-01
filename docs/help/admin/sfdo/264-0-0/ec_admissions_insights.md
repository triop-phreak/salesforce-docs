---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 498d5daa0a4a4c8ac1d8406d8d896341ba4eccf5deb5665ec19343c627e8c4a5
title: Admissions Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_admissions_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_admissions_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f80e60656ad2034524875b6e586e60fe76dc6b92b6831495320689db4c3d1428
description: The Admissions Insights dashboard provides admission officers insights to monitor the overall health of the admissions pipeline and analyze the application distribution based on stages, programs, and academic year to strategize the engagement plan.
products:
  - Education
release: "264"
---
# Admissions Insights

The Admissions Insights dashboard provides admission officers insights to monitor the overall health of the admissions pipeline and analyze the application distribution based on stages, programs, and academic year to strategize the engagement plan.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47115e74">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47115e77">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47115e74 ">To enable and configure Education Analytics:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d47115e77 ">
            <p>Education Cloud Full Access</p>
            <p>AND</p>
            <p style="margin-bottom:0;">CRM Analytics for Education Cloud Admin</p>
          </td>

        </tr>
      </tbody>
    </table>

Here are examples of questions that the Admissions Insights dashboard can answer:

- What’s the total count of applications received?
- What’s the progress made in the count of applications compared to the previous period?
- What’s the count and status of the application reviews?
- How efficient is the current admission intake compared to the previous period?
- What’s the count of applications stuck in different stages?
- Which are the top application types to prioritize on the admission list?

The dashboard is divided into multiple panes with various charts to analyze the admission efficiency based on different KPIs. You can filter admission data based on:

- Application Type: Filters applications based on the type. For example, the Transfer.
- Application Creation Date: Filters applications based on the date range in which the application is created.
- Compare To: Compare the application data with a previous period to show the progress.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47115e157">Section</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47115e160">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d47115e157 ">Application by Status</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47115e160 ">Displays the overall count of applications received, and the count of applications in each status. You can also view the progress in the total application count based on the selected filter.</td>

        </tr>
        <tr class="">
          <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d47115e157 ">Reviews by Status</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47115e160 ">
            <p>Displays the count of reviews and the count of application reviews in each stage. You can also view the progress in the total application review count based on the selected filter.</p>
            <p style="margin-bottom:0;">Click <strong class="uicontrol">View List</strong> to view the complete list of applications.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d47115e157 ">Admission Efficiency</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47115e160 ">Displays the admission efficiency that indicates the progress in converting applications to admissions based on the team average. The Yield Efficiency Rate is the percentage of admit decisions that are accepted by applicants. The Admission Efficiency Rate is the percentage of applications that were granted admission.</td>

        </tr>
        <tr class="">
          <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d47115e157 ">Incomplete Application</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47115e160 ">
            <p>Displays the count of incomplete applications to create the list of applications that need follow-ups. </p>
            <p style="margin-bottom:0;">Click <strong class="uicontrol">View List</strong> to view the complete list of applications.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d47115e157 ">Applications Awaiting Decision</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47115e160 ">
            <p>Displays the count of applications that awaits a decision from the admission team to assess if there is any delay in the admission process flow. </p>
            <p style="margin-bottom:0;">Click <strong class="uicontrol">View List</strong> to view the complete list of applications.</p>
          </td>

        </tr>
      </tbody>
    </table>