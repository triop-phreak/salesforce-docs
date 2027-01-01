---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49463efd1ad14abd3e5a86907559e46f897f34255270ec996466a1200114004b
title: Create a Joined Report for Knowledge Feedback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_feedback_create_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_feedback_create_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8311265f419939bdd5c6498eb5641371cdb8905f0faed7ee5fc07e68e3824004
description: A joined report contains data from reports that are of different types, including standard and custom report types. You can use a joined report to present different types of information in a single report. Create a single, comprehensive report for Knowledge Feedback by adding Knowledge Article Feedback and Survey Responses report types to a joined report.
products:
  - Service Cloud
release: "264"
---
# Create a Joined Report for Knowledge Feedback

A joined report contains data from reports that are of different types, including standard and custom report types. You can use a joined report to present different types of information in a single report. Create a single, comprehensive report for Knowledge Feedback by adding Knowledge Article Feedback and Survey Responses report types to a joined report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d80535e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80535e78 ">To create and update custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80535e78 ">Manage Custom Report Types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80535e78 ">To create, edit, and delete joined reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80535e78 "><a name="knowledge_feedback_create_report__dl_swc_ntq_3fc"><!-- --></a>
              <dl id="knowledge_feedback_create_report__dl_swc_ntq_3fc">

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

## Create Custom Report Types

Create custom report types for Knowledge Article Feedback and Survey Responses objects.

1. From Setup, in the Quick Find box, enter Report Types, and then select **Report Types**.
2. On the Custom Report Types welcome page, click **Continue**.
3. Click **New Custom Report Type** to create a custom report type for the Knowledge Article Feedback object.
4. Enter the report type details:
    
    1. In the Primary Object field, select the **Knowledge Article Feedback** object.
        
        After you save the report type, you can’t change the primary object.
    2. Enter a unique display label, an API name, and a description to inform users what data is available in the report.
    3. Select the category for the custom report type to help users find it.
    4. Select an availability status.
    
    - During design and testing, select **In Development**. The report type and its reports are hidden from all users except those with the Manage Custom Report Types permission. Only users with that permission can create and run reports when a report type is in development.
    - If you’re ready to let all users access the report type, select **Deployed**.
5. Click **Next**.
6. Save the report type.
7. Follow steps 3 to 6 to create a custom report type for the Survey Responses object.
8. To include fields from the Survey Responses object, specify the records that you want to include in the report results.
    1. Click **Click to relate another object** and select **Survey Question Responses**.
    2. Select the criteria for the relationship.
        
        - If you select **Each "A" record must have at least one related "B" record**, only parent records that have child records are included in the report. If you’re using Essentials Edition, you can only select this option.
        - If you select **"A" records may or may not have related "B" records**, parent records are shown whether or not they have child records. All subsequent relationships use the may-or-may-not association.
    3. Click **Save**.
9. From the Custom Report Types page, open the report type that you created earlier for the Knowledge Article Feedback object.
10. Click **Edit Layout**.
    
    ![The Custom Report Types page showing the Edit Layout button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_feedback_report_edit_layout.png)
11. Click **Lookup Fields**.
12. From the Fields panel, click **Feedback Responses**, select **Survey Response ID**, and then click **Apply**.
    
    ![The Custom Report Type page showing the Survey Response ID field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_feedback_report_add_fields.png)
13. On the Apply Fields page, in the Section field, select **Knowledge Article Feedback**, and then click **Apply**.
14. Click **Save**.

## Create a Joined Report

1. From the App Launcher, find and select **Analytics**.
2. On the Analytics tab, select **Create** | **| Report**, or on the Reports tab, click **New Report**.
3. On the Create Report page, go to the Other Reports category and select the report type you created for the Knowledge Article Feedback object.
    
    The report type you select becomes the joined report's principal report type. To learn more about principal report types in joined reports, see [How Joined Reports Work](https://help.salesforce.com/s/articleView?id=analytics.reports_joined_format_concepts.htm&language=en_US).
4. In the Details panel, click **Start Report**.
    
    ![The Create Report page showing the Start Report button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_feedback_start_report.png)
5. The report opens in the report builder. To create a joined report, in the upper left corner of the report builder, click **Report** | **| Joined Report** | **| Apply**.
    
    ![The Lightning Report Builder page showing the Joined Report option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_feedback_joined_report.png)
6. To add the report type you created for the Survey Responses object to the joined report, click **Add Block**.
7. Select the Survey Responses report type.
8. Click **Add Block**.
9. Customize the joined report with columns, groups, filters, and formulas.
10. Save the report.
11. On the Save Report As page, provide a name for the report.
12. Optionally, describe the report and click **Select Folder** to choose a report folder.
13. Click **Save**.
14. To generate the report, click **Run**.