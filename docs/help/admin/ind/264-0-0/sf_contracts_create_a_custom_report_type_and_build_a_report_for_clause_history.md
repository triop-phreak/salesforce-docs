---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6ad658bbdaf5c6a5e62c5c7b78efa7ca2120cfa59e87832162faa2e488eeefd
title: Create a Custom Report Type and Clause History Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_a_custom_report_type_and_build_a_report_for_clause_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_custom_report_type_and_build_a_report_for_clause_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 715155e2994af72423b5a778ffa067776fa646c76d4403bd4db6495e16dba99b
description: Create a custom report type with the Document Authored Content object to run reports on clause metadata. Add fields from contracts, clauses, and clause sets to customize the report layout, then build a report for detailed clause analysis.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Custom Report Type and Clause History Report

Create a custom report type with the Document Authored Content object to run reports on clause metadata. Add fields from contracts, clauses, and clause sets to customize the report layout, then build a report for detailed clause analysis.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:40%"> <col style="width:60%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">USER PERMISSIONS NEEDED</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To configure a custom report type:</td><td class="slds-cell-wrap" style="vertical-align:top;">CLM Admin</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Report Types, and then select **Report Types**.
2. Click **Continue**.
3. Click **New Custom Report Type.**
4. Enter the values for the custom report type.
    1. Select **Document Authored Content** as the Primary Object.
        
        The Document Authored Content object represents the metadata of the content within a document's content boundary, such as a template or contract document. With the document authored content, you can store the metadata details of the marked clauses and sections in Salesforce.
    2. Enter a label for the report type.
        
        Users see this label when they create reports, such as All Clauses Report.
    3. Enter a unique name for the report type.
    4. Enter a description.
        
        Users see this description when they create reports.
    5. In Store in Category, select **Other Reports**.
        
        The category determines the folder where your users find the custom report type when they create approval history reports.
    6. Select **In Development** as the deployment status.
        
        To provide all users access to the report type, select **Deployed**.
5. Click **Next**.
6. Save your changes.
7. Select the fields that you want to show in your report.
    1. Click **Edit Layout**.
    2. Click **Add fields related via lookup**.
    3. Click **Reference Object by Document Template**.
    4. Select **Name**.
    5. To add the contract fields, click **Reference Object by Contract Document Version**.
    6. Select **Contract**, and then click **view related fields**.
    7. Select **Activated Date**, **Contract ID**, **Contract Name**, **Contract Number**, **Contract Type**, and **Status**.
    8. Click **OK**.
    9. Click **Add fields related via lookup >>**.
    10. To add the document clause fields, click **Standard Content Object >>**.
    11. Select **Content**, **Document Clause ID**, **Format**, **Is Alternate Clause**, **Language, Name**, **Status**, and **Version**.
    12. To add the clause set details to the report, select **Document Clause Set**, and then click **view related fields**.
    13. Select **Default Language**, **Document Clause Set ID**, **Name**, and **Status**.
    14. Select **Content Document**, and then click **view related fields**.
    15. Select **Versioning Policy**, and **Title**.
    16. Click **OK**.
    17. To view the clauses that have parent clauses, click **Parent Content**.
    18. Select **Checksum**, **Document Authored Content Identifier**, and **Name**.
    19. Save your changes.
8. Build the report.
    1. From the App Launcher, find and select **Reports**.
    2. Click **New Report**.
    3. Click **Other Reports**.
    4. Select your report type, and then click **Start Report**.
        
        The report opens in edit mode and shows a preview.
    5. Customize your report until it shows the data that you need. .
        
        Add, and remove fields to your report as columns. Group by rows and columns, filter report data, and add a chart. Customize your report until it shows the data that you need. See ​[Build a Report in Lightning Experience](https://help.salesforce.com/s/articleView?id=analytics.reports_build_lex.htm&type=5&language=en_US)​ and ​[Sample Clause Report](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_sample_clause_report.htm&release=264.0.0&type=5 "Add fields to your report as columns, group by rows and columns, filter report data, and add a chart. Then customize your report to view the desired clause data.")
    6. Save your changes.
    7. If this report is new, give it a name and, optionally, a description. With access and sharing in mind, save the report in an appropriate folder.
    8. To view the report results, click **Run**.

**See Also**

[Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_overview.htm&type=5&language=en_US)

[Document Authored Content](https://developer.salesforce.com/docs/atlas.en-us.clm_developer_guide.meta/clm_developer_guide/sforce_api_objects_documentauthoredcontent.htm?q=document%20authored%20content)

- **[Sample Clause Report](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_sample_clause_report.htm&release=264.0.0&type=5)**  
    Add fields to your report as columns, group by rows and columns, filter report data, and add a chart. Then customize your report to view the desired clause data.