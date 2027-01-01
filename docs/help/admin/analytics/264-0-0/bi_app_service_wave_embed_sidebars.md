---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 969092169160c17b63bf7ad732db5c71e4635f851c741828d050e5c182540aff
title: Embed Service Analytics Sidebar Dashboards in a Salesforce Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_service_wave_embed_sidebars.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_wave_embed_sidebars.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3406a83bd05de60428bf7ff9e2b29c18d4494e87e1fd8b0fba4e466a455e38a2
description: Add Service Analytics dashboards to Salesforce pages so your service team can get a complete view of their cases and take appropriate action.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Embed Service Analytics Sidebar Dashboards in a Salesforce Page

Add Service Analytics dashboards to Salesforce pages so your service team can get a complete view of their cases and take appropriate action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32432e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">To use CRM Analytics templated apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">Use CRM Analytics Templated Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">To use Service Analytics:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">Access Service Cloud Analytics Templates and Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">To create and manage CRM Analytics apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">Manage CRM Analytics Templated Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">Edit CRM Analytics Dataflows</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">To edit a dataset’s extended metadata (XMD) file:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">Edit CRM Analytics Dataflows</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">To create a Visualforce page (for Salesforce Classic pages)</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">To create and save Lightning pages in the Lightning App Builder</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">To view Lightning pages in the Lightning App Builder</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32432e47 ">View Setup and Configuration</td>
          </tr>
        </tbody>
      </table>

Service Analytics includes three specialized dashboards—called sidebars—to give service agents instant access to visualizations of data about their cases.

- The By Customer sidebar gives agents a snapshot of their customers, including products, case reasons and priority, and CSAT.
- The By Similarity sidebar shows data about previous cases so agents can guide customer interactions based on what they did in similar cases.
- The By Case History sidebar provides a quick view of the lifecycle of a case so agents can be informed during customer conversations.

Administrators can embed them in a Salesforce page so agents can access Service Analytics seamlessly while they carry out their normal case work. For example, if your Salesforce makes the Service Cloud available through a service console, that’s an ideal place to embed the sidebar dashboards.

To embed a sidebar in Lightning Experience, use CRM Analytics Dashboard Components. Read the process in [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&release=264.0.0&type=5 "Add LWC or Aura CRM Analytics dashboards to Lightning home pages, record pages, and app home pages to provide interactive visualizations of your data. Users can drill down and explore the dashboard within a Lightning page."), then see Steps 3, 4, and 5 below to create the filter.

To embed a sidebar in Salesforce Classic, follow the steps here.

1. Create a Visualforce page for each sidebar. Go to Setup and enter Visualforce Pages in the Quick Find box, then select Visualforce Pages, and click New. Enter a label with the name of the sidebar and, optionally, a description.
2. Replace the text that appears when you open the editor with the following: `<apex:page standardController="case"> <wave:dashboard dashboardId="Your_dashboard_id" height="1000px" showTitle="false" filter="Filter_condition" /></apex:page>`
    
    1. Replace `Your_dashboard_ID` with the dashboard ID for the sidebar. You can find the dashboard ID by opening the sidebar in Service Analytics; the ID is the last 15 characters of the URL for the sidebar.
    
    Depending on which sidebar you’re embedding, go to one of the following steps:
    
    - By Customer sidebar: Go to Step 3.
    - By Similarity sidebar: Go to Step 4.
    - By Case History sidebar: Go to Step 5.
3. If you’re creating a page for the By Customer sidebar, replace `filter="Filter_condition"` with one of the following, then skip to Step 6.
    
    1. If you’re embedding a sidebar dashboard from the Service Analytics (Classic) app built with the old dashboard designer in a Salesforce Classic page, use this syntax: `filter="{'ServiceCase1': {'AccountId': ['{!case.AccountId}']}}"`.
    2. If you’re using the latest version of Service Analytics based on the new dashboard designer, use this syntax to embed the dashboard in a Salesforce Classic page: `filter="{'datasets' : {'ServiceCase1': [{'fields':['AccountId'], 'filter': { 'operator':'in', 'values': '{!case.AccountId}'} }]}}"`.
    3. If you’re embedding a dashboard from the latest version of Service Analytics in a Lightning Experience page, use this syntax: `filter=”{'datasets' : {'ServiceCase1': [{'fields':['AccountId'], 'filter': { 'operator':'in', 'values': ['$AccountId']} }]}}”`.
    
    In all cases, replace `‘ServiceCase1’` with the name of the Service Case dataset. To find the name, open a dashboard, hit **Command+e** to view the JSON for the dashboard, and search for `ServiceCase`. The name of the dataset is appended with a numeral that’s incremented each time you create the app, such as `‘ServiceCase2’`. Enter the entire dataset name including the numeral.
4. If you’re creating a page for the By Similarity sidebar, replace `filter="Filter_condition"` with one of the following, then skip to Step 6.
    
    1. If you’re using Service Analytics (Classic) with previous dashboards built with the old dashboard designer, use this syntax to embed the dashboard in a Salesforce Classic page: `filter="{'ServiceCase': {'Reason': ['{!case.Reason}'],'Product__c': ['{!case.Product__c}']}}”`.
    2. If you use the latest version of Service Analytics based on the new dashboard designer, use this syntax to embed the dashboard in a Salesforce Classic page: `filter="{'datasets' : {'ServiceCase1': [ {'fields':['Reason'], 'filter': { 'operator':'in', 'values': '{!case.Reason}'}}, {'fields':['Product__c'], 'filter': { 'operator':'in', 'values': '{!case.Product__c}' }} ]}}"`.
    3. If you’re embedding a dashboard from the latest version of Service Analytics in a Lightning Experience page, use this syntax: `filter=”{'datasets' : {'ServiceCase1': [{'fields':['Reason'], 'filter': { 'operator':'in', 'values': ['$Reason']}}, {'fields':['Product__c'], 'filter': { 'operator':'in', 'values': ['$Product__c'] }} ]}}”`.
    
    In all cases, do the following.
    
    - Replace `‘ServiceCase1’` with the name of the Service Case dataset. See Step 3 to learn how to find the name.
    - Replace `‘Product_c’` with the API name of the custom field you use to track products. This field is the answer you selected in the configuration wizard, Page 2, Question 4. Find the API name of this field by going to Setup and typing `Cases` in the Quick Find box. Then click Fields and review your custom field names to find the field you use for products. Look for the API name of the field, and use that in place of `‘Product_c’` in both places in the query.
    
    If you use a custom field to track case reasons, replace `‘Reason’` with the API name of your custom field. Find the API name using the same technique you use for finding the custom field you use to track products.
5. If you’re creating a page for the By Case History sidebar, replace `filter="Filter_condition"` with one of the following, then skip to Step 6.
    
    1. If you’re using Service Analytics (Classic) with previous dashboards built with the old dashboard designer, use this syntax to embed the dashboard in a Salesforce Classic page: `filter="{'ServiceCase1': {'Id': ['{!case.Id}'], 'OwnerId' : ['{!case.OwnerId}'], 'Product__c' : ['{!case.Product__c}'], 'Reason' : ['{!case.Reason}']}}"`.
    2. If you’re using the latest version of Service Analytics based on the new dashboard designer, use this syntax to embed the dashboard in a Salesforce Classic page: `filter="{'datasets' : {'ServiceCase1': [ {'fields':['Id'], 'filter': { 'operator':'in', 'values': '{!case.Id}'} }]}}"`.
    3. If you’re embedding a dashboard from the latest version of Service Analytics in a Lightning Experience page, use this syntax: `filter=”{'datasets' : {'ServiceCase1': [ {'fields':['Id'], 'filter': { 'operator':'in', 'values': ['$Id']} }]}}”`.
    
    Also do the following:
    
    - Replace `‘Product__c’` with the name of the custom field you use to track product family. See Step 4 to learn how to find the name of that field.
    - Replace `‘Reason’` with the API name of the field you use to track the case reason. This field is the answer you selected in the configuration wizard, Page 2, Question 5. Find the API name of this field by going to Setup and typing `Cases` in the Quick Find box. Then click Fields and review your custom field names to find the field you use for case reason. Look for the API name of the field, and use that in place of `‘Reason’` in the query
    
    In all cases, replace `‘ServiceCase1’` with the name of the Service Case dataset. See Step 3 to learn how to find the name.
6. Save the page, and open it in preview mode to be sure it shows the dashboard.
7. Add the page to the console or whatever page you prefer in Salesforce. Through Setup, find the specific page layout you want to include the sidebar. For example, some customers use a page layout for information from the Cases object. In that case, enter `Cases` in the QuickFind box in Setup, then open Page Layouts under Cases, and look for the page layout you want to edit.
8. Click Edit Layout and select the **Custom Console Components** tab near the top. Go the Right Sidebar section and select one of the pages you just created. First, select Visual Force page from **Type**, then select the page you just created from the **Component** drop-down. Enter a label.
9. Set the width to 450px and save the layout. The sidebar should appear embedded in the page you just edited.
10. Repeat this step with the other two sidebars, as needed.