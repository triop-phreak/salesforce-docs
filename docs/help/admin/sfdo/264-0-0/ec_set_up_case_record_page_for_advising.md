---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31a8e94f13823628c7e99bd2a4700d9900f4749bb9862db5bbecf9e15494997c
title: Set Up Case Record Page for Advising
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_case_record_page_for_advising.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_case_record_page_for_advising.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d6ec4af419b62a940a5d8412c5c27e4cfe03b72f39e4aa5222fc55b7506af61
description: Configure the case record page in Student Success for advising.
products:
  - Education
release: "264"
---
# Set Up Case Record Page for Advising

Configure the case record page in Student Success for advising.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25717e77">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25717e80">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25717e77 ">To set up the case record page:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d25717e80 ">
              <p>Education Cloud Full Access </p>
              <p>AND</p>
              <p>View Setup &amp;
                Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, provide at least read access to these fields. The Program Enrollments tab uses Omnistudio Data Mappers to show benefit disbursement information for the advisee.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25717e119">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25717e122">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25717e119 ">Benefit Disbursement</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d25717e122 ">
              <ul>
                <li>Benefit Session</li>

                <li>Status</li>

                <li>Start Date</li>

                <li>End Date</li>

                <li>Application Date</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25717e119 ">Program Enrollment</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d25717e122 ">Contact</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Cases**.
2. From the list, select any case to view its record page.
3. Click **Setup**, and then select **Edit Page**.
4. In Lightning App Builder, add tabs for appointments, record alerts, and tasks.
    1. Click the Tabs component to view its properties.
    2. Click **Add Tab**.
    3. Select the new tab, then select the tab label as Appointments. If the specific label isn’t available in the list, select **Custom** and enter the label.
    4. Similarly, add tabs for Record Alerts and Tasks.
5. Add dynamic related lists for upcoming, in progress, and completed appointments under the Appointments tab.
    1. From the Components list, drag the **Tabs** component to under the Appointments tab.
    2. On the tab properties, add these tabs: Upcoming, In Progress, and Completed.
    3. From the Components list, drag the **Dynamic Related List - Single** component to under the Upcoming tab.
    4. From the list properties, under Related List, find and select **Service Appointments**.
    5. Under Related List Filters, click **Add Filter** to add and configure filters as required to show upcoming appointments.
    6. Under Actions, remove **New**.
    7. Similarly, add and format the **Dynamic Related List - Single** component for the In Progress and Completed tabs.
6. Repeat step 5 to add dynamic related lists for upcoming, in progress, and completed record alerts under the Record Alerts tab.
7. Add a related list for open activities to the Tasks tab.
    1. From the Components list, drag the **Related List - Single** component to under the Tasks tab.
    2. On the list properties, under Related List, find and select **Open Activities**. See [Set the Default Activities View](https://help.salesforce.com/s/articleview?id=xcloud.customize_records_record_activities_view_set.htm&type=5).
8. From the Components list, drag the **Action Launcher** component to the page. For detailed configuration steps, see [Action Launcher](https://help.salesforce.com/s/articleview?id=ind.the_action_launcher_component.htm&type=5).
9. Save your changes.