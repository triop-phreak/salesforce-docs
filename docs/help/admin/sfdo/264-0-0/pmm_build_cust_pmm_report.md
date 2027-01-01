---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ea935ab3430cf1c57ca3b5cc9626d4d282bed0befb96ecafd7d224fb37b16b1
title: Build a Custom PMM Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/pmm_build_cust_pmm_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.pmm_build_cust_pmm_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 405f1d15365dc0d8ee3e5d143924e2c105889ffa37565b942d7958229248e560
description: Set up reports and dashboards to provide information to your users in the ways that work best for them.
products:
  - Nonprofit
release: "264"
---
# Build a Custom PMM Report

Set up reports and dashboards to provide information to your users in the ways that work best for them.

- **[Create Custom Reports and Dashboards](https://help.salesforce.com/s/articleView?id=sfdo.pmm_build_cust_pmm_report.htm&release=264.0.0&type=5)**  
    Create custom reports to see data that's important to you. Add reports to a custom dashboard to see reports at a glance.
- **[Create Custom Reports](https://help.salesforce.com/s/articleView?id=sfdo.pmm_build_cust_pmm_report.htm&release=264.0.0&type=5)**  
    Build custom reports to see the data that's important to you.
- **[Create a Dashboard](https://help.salesforce.com/s/articleView?id=sfdo.pmm_build_cust_pmm_report.htm&release=264.0.0&type=5)**  
    Add reports to your dashboard to track Program performance.

## Create Custom Reports and Dashboards

Create custom reports to see data that's important to you. Add reports to a custom dashboard to see reports at a glance.

## Create Custom Reports

Build custom reports to see the data that's important to you.

For example, you may want to report on Program Engagements without an assigned Program Cohort, so you can fix them before a large number of enrollments come in.

1. Click the **Reports** tab.
2. Click **New Report**.
3. Click **Other Reports**, then click a report type. In this example, we click **Program Engagements**.
    
    ![Choose Report Type showing Program Engagements selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/resources-product/images/programengagements-reporttype.png)
4. Click **Continue**.
5. Update the Show Me report filter to All program engagements, then click **Apply**.
6. Update the Application Date filter to All Time, then click **Apply**.
    
    ![Show me fields within New Program Engagements Report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/resources-product/images/allprogramengagements-filter.png)
7. Add a new filter, Program Engagement:Program Engagement Name, with Operator value contains \[your program name\], then click **Apply**.
    
    ![Filter by Program Engagement: Program Engagement Name with Operator set to contains Job Readiness Program](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/resources-product/images/jobreadinessprogram-filter.png)
8. Add one last filter, Program Cohort, with Operator value equals, then click **Apply**.
    
    ![Filter by Program Cohort with Operator value equals blank](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/resources-product/images/programcohort-filter.png)
9. Click **Save and Run**.
10. Enter a name for the report.
    
    ![Results of the custom report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/resources-product/images/reportname.png)

Now you can run the report whenever you want and subscribe to receive a weekly email version.

## Create a Dashboard

Add reports to your dashboard to track Program performance.

To add a report to a dashboard:

1. From a report, click the dropdown arrow, then select **Add to Dashboard**.
2. Select **Add to new dashboard**.
3. Name the new dashboard.
4. Select the **Program Management Dashboard** folder.
5. Click **Add**.
6. Accept the defaults and click **Add**.
    
    ![Add a custom report to a dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/resources-product/images/jobreadinessdashboard.png)