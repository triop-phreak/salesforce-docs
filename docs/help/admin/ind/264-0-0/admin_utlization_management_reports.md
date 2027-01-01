---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07a7908c99a0a9e35773e726bd62ebcf97799e6858397eccbac9f6db45d84c7b
title: Create Custom Report Types and Custom Reports for Utilization Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utlization_management_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aabef813b5014204247910746061776291015e782f7a9e54582e457f1ecfa6c8
description: Set up a custom report type and custom report so that your users can view and analyze data related to their authorization requests.
products:
  - Health
release: "264"
---
# Create Custom Report Types and Custom Reports for Utilization Management

Set up a custom report type and custom report so that your users can view and analyze data related to their authorization requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39700e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39700e66 ">To create custom report types and custom reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39700e66 ">
              <ul>
                <li>Create and Customize Reports permission set</li>

                <li>Manage Custom Report Types permission set</li>

                <li>Health Cloud Utilization Management permission set </li>

                <li>Health Cloud Foundation permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Create a custom report type that defines the set of records and fields available to a report based on the relationship between a primary object and its related objects. To enable reports to pull data from more than just the primary object, consider adding related objects.

When creating the custom report type for authorization requests, you can choose any of the care request related objects. To get the maximum benefit, we recommend that you use Case as the primary object, and Care Request and Care Request Extension as the child objects.

Other available child objects include: Care Request Item, Care Diagnosis, Care Request Drug, and Care Request Reviewer.

1. From Setup, enter Report Types in the Quick Find box, then select **Report Types**.
2. Click **New Custom Report Type** and provide these details.
    1. Select **Cases** as the Primary Object.
    2. Enter the report type label, report type name, and description.
    3. Select the category and deployment status.
    4. Click **Next**, and select the box under the primary object.
    5. Select **Care Requests** and **Care Request Extensions** as the first and second child objects.
    6. For each child object, select **Each "A" record must have at least one related "B" record**, and save your changes. The report shows only parent records with child records.
3. Select the required fields, arrange them in sections as you want them to appear to users, and save your changes.
4. Now, from the App Launcher, find and select **Reports**.
5. Click **New Report**.
6. Choose the report type that you created, then click **Start Report**.
7. Add or remove fields, group by rows and columns, filter report data, or add a chart. Customize your report until it shows exactly the data that you need.
8. Click **Save**, and give your report a name and description. With access and sharing in mind, save the report in an appropriate folder.
    
    Now, your users can access this saved report to analyze, understand, and get answers to their questions on authorization requests.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can also create dashboards from these created reports and share with your users.

#### See Also

- [_Salesforce Help_: Set Up a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&type=5&language=en_US)