---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b2a043db9f9141abfce2fb207edccfd06f0fd711484390c8c7e387f336c534f
title: Define Your Fiscal Year
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_about_cfy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_about_cfy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72fd94e7aca34f647fb4fed56aa2a30eb1c82fa867a570e03dc09a48712db3c8
description: Specify a fiscal year that fits your business needs.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Define Your Fiscal Year

Specify a fiscal year that fits your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except for <strong>Database.com</strong>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d188589e65">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188589e65 ">To define or edit fiscal years:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188589e65 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

If your fiscal year follows the Gregorian calendar, but does not start in January, you can define a standard fiscal year with a different starting month. If your fiscal year follows a different structure from the Gregorian calendar, you can define a custom fiscal year that meets your needs.

Whether you use a standard fiscal year or a custom fiscal year, you define individual fiscal years one time. These fiscal year definitions allow you to use these fiscal periods throughout Salesforce including in reporting, opportunities, and forecasting.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip As a best practice, update product schedules whenever a custom fiscal year is created or changed.

## Standard Fiscal Years

Standard fiscal years follow the Gregorian calendar, but can start on the first day of any month of the year.

## Custom Fiscal Years

Some companies break down their fiscal years, quarters, and weeks into custom fiscal periods based on their financial planning requirements. Salesforce allows you to flexibly define these periods using custom fiscal years. For example, you can create a 13-week quarter represented by three periods of four, four, and five weeks, rather than calendar months.

If you use a common fiscal year structure, such as 4-4-5 or a 13-period structure, you can rapidly define a fiscal year. Just specify a start date and choose an included template. If the fiscal year structure you need is not among the templates, you can easily modify a template to suit your business. For example, if you use three fiscal quarters per year (a trimester) rather than four, delete or modify quarters and periods to meet your needs.

Your custom fiscal periods can be named based on your standards. For example, a fiscal period could be called “P2” or “February.”

Fiscal years can be modified any time. For example, you can add an extra week to synchronize a custom fiscal year with a standard calendar in a leap year. Changes to fiscal year structure take effect immediately upon being saved. If you use forecasting, Salesforce recalculates your forecasts when you save changes to a fiscal year.

## Considerations for Enabling Custom Fiscal Years

Before enabling custom fiscal years, consider these key points.

- After you enable custom fiscal years, you can’t disable the feature. However, to revert to standard fiscal years, you can define custom fiscal years that follow the same Gregorian calendar structure as the Salesforce standard fiscal years.
- Fiscal year definitions are not automatically created. Define a custom fiscal year for each year you do business.
- Enabling or defining custom fiscal years impacts your forecasts, reports, and quotas.
    - When you define the first custom fiscal year, all existing forecasts, forecast history, and forecast adjustments from the year’s first period forward are deleted. Forecasts for periods before the first custom fiscal year are not deleted and can be accessed as usual.
    - When you define a new custom fiscal year, any existing forecasts, forecast history, forecast adjustments, and quotas for the corresponding standard fiscal year are lost.
- You can’t use fiscal period columns in opportunity, opportunity with product, or opportunity with schedule reports.
- Opportunity list views don’t include a fiscal period column.
- When custom fiscal years are enabled, you can't use the FISCAL\_MONTH(), FISCAL\_QUARTER(), or FISCAL\_YEAR() date functions in SOQL.

- **[Set the Fiscal Year](https://help.salesforce.com/s/articleView?id=xcloud.setting_the_fiscal_year.htm&release=264.0.0&type=5)**  
    If your company follows the Gregorian calendar year but you want to change the fiscal year start month, use standard fiscal years. If your company does not observe a standard fiscal year, you can enable custom fiscal years, which define a more complex fiscal year structure.
- **[Customize the Fiscal Year Structure](https://help.salesforce.com/s/articleView?id=xcloud.admin_cfy_customize.htm&release=264.0.0&type=5)**  
    If your custom fiscal year needs a different structure than one available from the templates, modify the details of your custom fiscal year definition.
- **[Customize the Fiscal Year Labels](https://help.salesforce.com/s/articleView?id=xcloud.admin_cfy_label_customize.htm&release=264.0.0&type=5)**  
    Customize the labels of your fiscal years in two ways: Naming schemes and prefix choices or fiscal year picklist customization.
- **[Choose a Custom Fiscal Year Template](https://help.salesforce.com/s/articleView?id=xcloud.admin_cfy_template.htm&release=264.0.0&type=5)**  
    When defining a new custom fiscal year, your first step is to choose a custom fiscal year template.
- **[Define or Modify a Custom Fiscal Year](https://help.salesforce.com/s/articleView?id=xcloud.admin_define_cfy.htm&release=264.0.0&type=5)**  
    Set up your company’s custom fiscal years to fit your company’s calendar. If you define a custom fiscal year and want to change it, edit the existing fiscal year definition.