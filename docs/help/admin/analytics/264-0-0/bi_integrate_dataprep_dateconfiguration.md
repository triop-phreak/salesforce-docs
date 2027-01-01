---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f87486c0c3496d13af3ef65a6e2be5c7dcd89c3a727ea5a23456c5d3d4c3007f
title: Data Prep Date Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_dataprep_dateconfiguration.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataprep_dateconfiguration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e151bb7b5d09b1fd45f12ccb95267d0595b18659fd4ea745b42157160f59960
description: Use Data Prep’s date configuration to analyze your CRM Analytics data according to a custom year. Date configurations are automatically applied to Data Prep recipe data. Date configurations are ideal for orgs that want to analyze by a custom week start, or by a fiscal year without manually configuring the fiscal month offset or applying a fiscal year to the entire org.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Data Prep Date Configuration

Use Data Prep’s date configuration to analyze your CRM Analytics data according to a custom year. Date configurations are automatically applied to Data Prep recipe data. Date configurations are ideal for orgs that want to analyze by a custom week start, or by a fiscal year without manually configuring the fiscal month offset or applying a fiscal year to the entire org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

This feature isn’t available for orgs with:

- An org-wide custom fiscal year is defined in the company profile.
- The **Custom Fiscal Year Support in CRM Analytics** enabled in Analytics settings.

1. From Setup, in the Quick Find box, enter Analytics, then select **Data Prep Settings** (1).
2. Turn on date configurations (2).
3. To create a date configuration, click **Create Date Configuration** (3).
    
    ![Enable date configurations in Data Prep Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataPrep_dateConfigurations1.png)
4. Define your calendar settings, and click **Save**.
    
    - Label: Enter a name for your fiscal year configuration.
    - Fiscal Year Start: Select the month your fiscal year starts.
    - Fiscal Year is Based On: Select how to base your fiscal year. For example, if your fiscal year starts in April 2020 and ends in March 2021, select to base your fiscal year on **The starting month** for your fiscal year to be 2020. Or, select to base your fiscal year on **The ending month** for your fiscal year to be 2021.
    - Week Start: Select the day your week starts.
    - Default: Select whether this configuration is the default to automatically apply to all datasets created by recipes.
        
        The Default checkbox isn’t available upon creation. The first date configuration is automatically set as the default. If multiple date configurations, mark the default by editing the date configuration.
    
    ![Enable fiscal year configuration in Data Prep Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataPrep_dateConfigurations2.png)
5. Optionally, if there are multiple date configurations you can manually change the date configuration to apply. To change the recipe’s date configuration, use **Date Configuration** in an Output node or in the date extract function in a Transform node, and click **Apply**.
    
    ![Enable fiscal year configuration in Data Prep Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataPrep_dateConfigurations3.png)
6. Save the recipe.

CRM Analytics applies the date configuration to your CRM Analytics data only. Custom fiscal year data and functionality, including fields suffixed `_Fiscal`, become available on a per-dataset basis after each Data Prep recipe runs. In addition, CRM Analytics users can work with fiscal data in SAQL queries, fiscal filters, and fiscal group options in dashboards and exploration, like “Fiscal Year” and “Fiscal Quarter”.

The default date configuration automatically applies only to datasets run by Data Prep recipes. To apply the fiscal year configuration to datasets from dataflows, csv uploads, or connected data, add the dataset to a Data Prep recipe.

- **[Inherit Custom Fiscal Years from Salesforce](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_custom_fiscal_year.htm&release=264.0.0&type=5)**  
    If your company uses a custom fiscal year, and has defined the custom fiscal year in Salesforce, then CRM Analytics can inherit the custom fiscal year definition from Salesforce. Once inherited, the custom fiscal year is available for use throughout CRM Analytics. For example, a dashboard filter can return opportunities from this fiscal quarter.