---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3bafc8a96f1f285cad89ddee6baf485e0c1a42b0788598a90d853ccdc26d06a
title: Products Questions, Sales Analytics Custom Wizard Step 6 of 9
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_analytics_wizard_products_step6.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_wizard_products_step6.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e390c0bad4cc0c7c2f2ec33216fd9ab156df2b7aa3f314405523b81dfc78b3b
description: Tell Sales Analytics how you prefer to view data from the Opportunities object.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Products Questions, Sales Analytics Custom Wizard Step 6 of 9

Tell Sales Analytics how you prefer to view data from the Opportunities object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19624e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19624e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19624e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19624e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19624e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note This page appears only if you select Products on the page that lets you add objects to Sales Analytics. It’s labeled _Step 6 of 9_, even though it’s the third page of questions you see after you select custom create. This step is the sixth of nine for creating Sales Analytics with the custom option.

- Question 1, required. Your answer determines the field dashboards use to display data showing the total amount of a product on an opportunity. You see only questions 2 and 3 if you select Product Schedules on the page that lets you add data to the app.
- Question 2, mandatory: Sales Analytics dashboards provide two ways of segmenting products data, for example by Product Family or Product Name. Your answer to this question designates the field used for the first method.
- Question 3, required. Your answer designates the the second method for segmenting products data.
- ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_warning.png)
    
    Warning If **Product Code** is available in the list of answers, do not select it. Selecting **Product Code** causes app creation to fail.