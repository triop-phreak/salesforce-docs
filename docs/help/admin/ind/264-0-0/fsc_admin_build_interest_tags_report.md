---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed7b877c9a208c0e964aae3391db5a3bd5f0d420a485e4932ae7da07d201e5d3
title: Build an Interest Tags Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_build_interest_tags_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_build_interest_tags_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7c80f2b92705df4f08901c0686b36f4de74eb2833deb9f494790dfb7e3f52bc
description: Build a report to show Interest Tags assigned to records, grouped by Tag Categories.
products:
  - Manufacturing
release: "264"
---
# Build an Interest Tags Report

Build a report to show Interest Tags assigned to records, grouped by Tag Categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_interest_tags_permissions_to_users.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and required permissions for Interest Tags.">View product and edition availability</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1616e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1616e62 ">To create and run a custom report for Interest Tags:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1616e62 ">
              <p>Manage Custom Report Types</p>
              <p>AND</p>
              <p style="margin-bottom:0;">A product-provided permission set and other
                required permissions. <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_interest_tags_permissions_to_users.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and required permissions for Interest Tags.">Learn more</a>. </p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interest_tags-264-0-0-production-enus/16e70638-7136-4baf-b40c-7b80d28c30d5/images/icon_note.png)

Note The Interest Tags object is a virtual object on the Topics object. To view Interest Tags, you must build a report using the Topics object.

1. Build a custom report type:
    1. From Setup, enter Report Types in the Quick Find box, then select **Report Types**.
    2. Click **New Custom Report Type** and select the Primary Object **Tag Categories**.
    3. Enter a Report Type Label, Report Type Name, and Description.
    4. Select a category to store the custom report type, select a Deployment Status, and click **Next**.
    5. Click **(Click to relate another object)** and click **Select Object**. Then select **Topics**. This step defines which related records from other objects are displayed in the report results.
        
        ![Define custom report type settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interest_tags-264-0-0-production-enus/16e70638-7136-4baf-b40c-7b80d28c30d5/interest_tags/images/fsc_admin_interest_tags_custom_report_type.PNG)
    6. Save the custom report type.
2. Build a report that groups interest tags by tag category name.
    1. From the reports tab, click **New Report**.
    2. Choose your custom report type, then click **Continue**.
    3. Customize the report outline, click **Add Group…** and select **Category Name**.
    4. Click **Add column...** and select **Topic: Name**, **Description**, and **Topic Assignment: Name**.
    5. Customize the report filters, click **Filters**. Customize Show Me and Created Date filters.
    6. To show interest tags applied to specific objects, select **Add Filter…** and select **Record Key Prefix**.
    7. Enter the prefix of the object by which you want to filter.
        
        To find the record key prefix for an object, open a record and copy the first 3 characters of the record ID in the URL. ![Record Key Prefix](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interest_tags-264-0-0-production-enus/16e70638-7136-4baf-b40c-7b80d28c30d5/interest_tags/images/fsc_admin_interest_tags_report_prefix.PNG)
    8. Save your report.
3. To view interest tag assignments, run the report.
    1. From the Reports tab, select your report.
        
        Topic: Name - Interest tag name.
        
        Description - Interest tag description.
        
        Topic Assignment: Name - The record the interest tag is assigned to.
        
        ![Interest Tags Report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interest_tags-264-0-0-production-enus/16e70638-7136-4baf-b40c-7b80d28c30d5/interest_tags/images/fsc_admin_interest_tags_report.PNG)

#### See Also

- [_Set Up a Custom Report Type_: Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)
- [_Set Up a Custom Report Type_: Create Child Objects to Your Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&type=5&language=en_US)
- [_Reports_: Build a Report](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_build.htm&type=5&language=en_US)