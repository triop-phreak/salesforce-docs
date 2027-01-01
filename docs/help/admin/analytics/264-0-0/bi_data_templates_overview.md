---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56e888e861416537198151766677000ff04d54bb8917c5e5f007cf58837ebcea
title: Get Started Faster with Data Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_data_templates_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_data_templates_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82c4ae8395217ec5d59e91ebdb40c76c14898ba0593170234df3e1d954b11d44
description: Salesforce Data Pipelines use purpose built data templates for common use case data tasks to accelerate your ROI. These data templates generate the necessary data connectors, data prep recipes, and queries for apps that can be scheduled to run regularly.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Get Started Faster with Data Templates

Salesforce Data Pipelines use purpose built data templates for common use case data tasks to accelerate your ROI. These data templates generate the necessary data connectors, data prep recipes, and queries for apps that can be scheduled to run regularly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36909e68">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36909e68 ">To view, edit, or delete templated data assets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36909e68 ">Analytics View Only Embedded App and Analytics View Only User</td>

        </tr>
      </tbody>
    </table>

Data templates are ready-made data manipulation processes ready to be deployed in a matter of clicks. Data templates exist to provide customers with simple, straightforward ways to get the most out of their data. They’re designed to do the heavy lifting for the most common data use cases so you can focus your attention on the results rather than the process. Data templates unlock the true power of data for the customer to deliver immediate value and results.

Data templates span clouds and verticals.

## Data Template Scenarios

Scenario 1: Data Augmentation

A company uses Salesforce for CRM data and Workday for HR data. To create more comprehensive datasets, the company wants to join some employee data from Workday with CRM data.

- Current Workflow: You export Salesforce data, export Workday data, and join them using SQL or Excel. You repeat this process each time you want fresh data.
- New Workflow: You use a data template to generate data assets that combine the data. The template uses Salesforce Data Pipelines to sync local Salesforce data, import Workday data via a connector, and join the datasets in a Data Prep recipe. You schedule the local and remote data sync, and recipe, for this dataset to update automatically.

Scenario 2: Metric Calculations

A company uses Salesforce to store opportunity and quota data. The company’s Sales Strategy team wants to calculate PipelinesCoverage, which is defined as the amount of Open Pipe divided by the amount remaining to be Closed Won. The PipelinesCoverage metric is a commonly used indicator for business health and result forecasting.

- Current Workflow: You export the Salesforce Open Pipe report, Salesforce Closed Won report, and quota file, and then calculate in Excel or Google Sheets manually or with a cover sheet.
- New Workflow: You use a data template to generate data assets that import and calculate the data. The template imports the report data and the quota file and uses a Data Prep recipe to join the data and calculate the PipelinesCoverage.

Scenario 3: Data Cleanup

A company switched over to using Salesforce as its CRM data system. Before the switch, the company kept all its contact data in Google Sheets and Excel files, all with different owners, and maintained in different formats. You must get all the data into Salesforce in a clean and uniform way.

- Current Workflow: You manually scrub the data using Excel and import using a tool like Data Loader.
- New Workflow: You use a data template to generate data assets that import the data, use Data Prep recipes to clean the data, and output the data to Salesforce.

To match the requirements of different use cases, data templates have three levels of functionality.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d36909e165">Level</th>
            <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d36909e168">Description</th>
            <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d36909e171">Use Cases</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d36909e165 ">Basic</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36909e168 ">Simple data editing and calculations</td>

            <td data-label="Use Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d36909e171 ">
              <ul>
                <li>Data field cleanup</li>

                <li>Formula calculator</li>

                <li>Distribution bracketing</li>

                <li>Date conversion</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d36909e165 ">Intermediate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36909e168 ">More advanced data manipulation</td>

            <td data-label="Use Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d36909e171 ">
              <ul>
                <li>Salesforce report augmentation</li>

                <li>Data snapshot</li>

                <li>Hierarchy flattening</li>

                <li>Metric rollup summary</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d36909e165 ">Advanced</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36909e168 ">Ready made rigorous analysis</td>

            <td data-label="Use Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d36909e171 ">
              <ul>
                <li>Sentiment analysis</li>

                <li>Account clustering</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

- **[Data Template Features](https://help.salesforce.com/s/articleView?id=analytics.bi_data_templates.htm&release=264.0.0&type=5)**  
    Data templates are similar to app templates, with a few key differences.
- **[Create Data Assets from a Data Template](https://help.salesforce.com/s/articleView?id=analytics.bi_data_templates_getting_started.htm&release=264.0.0&type=5)**  
    Follow these general procedures when you create data assets from any data template. Before you use a template, see the help for the Data Template that you want to use for requirements and instructions specific to that template.
- **[Available Data Templates](https://help.salesforce.com/s/articleView?id=analytics.bi_data_templates_collection_overview.htm&release=264.0.0&type=5)**  
    Data templates provide simple data editing and calculations, advanced data manipulation, and rigorous analysis out of the box. To get started, see the instructions and specific details for each template by following these links.