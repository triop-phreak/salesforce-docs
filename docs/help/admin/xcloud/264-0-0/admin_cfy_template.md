---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d8bb4ee3b4a0eb394ef95c25c1a2fbff862f5d94f7e2aa6503549d61ad574b
title: Choose a Custom Fiscal Year Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_cfy_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_cfy_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06ed28b7cde7714a0c78c34b1b4ed2fe42a9a5360dcfcd46fdfa78ff07d0eb84
description: When defining a new custom fiscal year, your first step is to choose a custom fiscal year template.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Choose a Custom Fiscal Year Template

When defining a new custom fiscal year, your first step is to choose a custom fiscal year template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22108e39">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22108e39 ">To change your fiscal year:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22108e39 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

These templates are available to make it easier for you to define your custom fiscal year. They create a simple custom fiscal year that you can customize to meet your exact needs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If you choose a template and realize that it is not the best one for your fiscal year definition, you can reset it at any time using the **Reset Fiscal Year Structure** option.

Choose one of three types of templates:

- **4 Quarters per Year, 13 Weeks per Quarter**
    
    Choose one of these templates for your fiscal year if you want each quarter to have the same number of weeks per quarter. These templates all have 4 quarters, 12 periods, and 52 weeks per year. Each quarter is 13 weeks long and is composed of three periods. Two of the periods in each quarter are 4 weeks, and one is 5 weeks. In a 4-4-5 template, for example, the first and second period of a quarter are 4 weeks long, and the third period is 5 weeks long. Weeks are always 7 days long. A typical customization for these templates is to add extra weeks for leap years.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">4-4-5</td><td class="slds-cell-wrap">Within each quarter, period 1 has 4 weeks, period 2 has 4 weeks, and period 3 has 5 weeks</td></tr><tr class=""><td class="slds-cell-wrap">4-5-4</td><td class="slds-cell-wrap">Within each quarter, period 1 has 4 weeks, period 2 has 5 weeks, and period 3 has 4 weeks</td></tr><tr class=""><td class="slds-cell-wrap">5-4-4</td><td class="slds-cell-wrap">Within each quarter, period 1 has 5 weeks, period 2 has 4 weeks, and period 3 has 4 weeks</td></tr></tbody></table>
- **13 Periods per Year, 4 Weeks per Period**
    
    Choose one of these templates if your fiscal year has more than 12 periods and if one quarter is longer than the other quarters. These templates all have 4 quarters per year, 13 periods per year, 3 or 4 periods per quarter, 53 weeks per year, and 4 weeks per period (5 weeks in the final period). Weeks generally have 7 days, but include a short week at the end of a year. The most common customization for this type of template is to create or change the length of a short week.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">3-3-3-4</td><td class="slds-cell-wrap">Quarter 1 has 3 periods, quarter 2 has 3 periods, quarter 3 has 3 periods, and quarter 4 has 4 periods</td></tr><tr class=""><td class="slds-cell-wrap">3-3-4-3</td><td class="slds-cell-wrap">Quarter 1 has 3 periods, quarter 2 has 3 periods, quarter 3 has 4 periods, and quarter 4 has 3 periods</td></tr><tr class=""><td class="slds-cell-wrap">3-4-3-3</td><td class="slds-cell-wrap">Quarter 1 has 3 periods, quarter 2 has 4 periods, quarter 3 has 3 periods, and quarter 4 has 3 periods</td></tr><tr class=""><td class="slds-cell-wrap">4-3-3-3</td><td class="slds-cell-wrap">Quarter 1 has 4 periods, quarter 2 has 3 periods, quarter 3 has 3 periods, and quarter 4 has 3 periods</td></tr></tbody></table>
- **Gregorian Calendar**
    
    12 months/year, standard Gregorian calendar.
    
    Unlike the other template styles, you can’t do advanced customization of a fiscal year that has been created from a Gregorian calendar template. Only use this template if you want to create a fiscal year that follows the Gregorian calendar. This template mimics the functionality of standard fiscal years.

#### See Also

- [Define Your Fiscal Year](https://help.salesforce.com/s/articleView?id=xcloud.admin_about_cfy.htm&release=264.0.0&type=5 "Specify a fiscal year that fits your business needs.")