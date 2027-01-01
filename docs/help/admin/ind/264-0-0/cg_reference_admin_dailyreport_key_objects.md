---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6267f45e241f53732cd70cd889cf1f572a7ddb909686f3ce4ee129e3aa68b01e
title: Daily Report Key Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_dailyreport_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_dailyreport_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34609dd27b83fc8be11822aec823875ead36ccaf4d0c1079982531f3e773161b
description: Analyze the productive and unproductive hours and monitor the time utilization of a sales team by using the Daily Report objects.
products:
  - Consumer Goods
release: "264"
---
# Daily Report Key Objects

Analyze the productive and unproductive hours and monitor the time utilization of a sales team by using the Daily Report objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The image shows the objects that are used to manage daily reports.

![Objects for daily reporting](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_dailyreport_keyobjects.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.69135802469136%">
          <col style="width:38.518518518518526%">
          <col style="width:36.79012345679013%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80442e74">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80442e77">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80442e80">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e74 ">Daily Report</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e77 ">cgcloud__User_Document__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e80 ">Tracks time for the activities done by a sales rep for the day.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e74 ">Daily Report Activity</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e77 ">cgcloud__User_Document_Activity__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e80 ">Activities against which the sales rep logs the time, and that are part of the daily
              report.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e74 ">Daily Report Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e77 ">cgcloud__User_Document_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e80 ">Template to create daily reports based on configurations such as workflow, creation
              platform, and maximum permissible duration for an activity.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e74 ">Daily Report Template Activity</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e77 ">cgcloud__User_Document_Template_Activity__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e80 ">Template to add activities to a daily report.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e74 ">Sales Organization</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e77 ">cgcloud__Sales_Organization__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e80 ">Business segments that you use to structure your data and business processes by your
              organizational unit. You can base business segmentation on geographical territories, product
              division, or account team.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e74 ">Visit Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e77 ">cgcloud__Visit_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e80 ">Template to create customer visit types. For example: sales visit, training, delivery
              visit, or phone call.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e74 ">Workflow</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e77 ">cgcloud__Workflow__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80442e80 ">
              <p>Details of a workflow. You can use these details in various business processes such as&nbsp;</p>
              <ul>
                <li>Customer Task</li>
                <li>Daily Report</li>
                <li>Job Definition List</li>
                <li>Order&nbsp;Promotion</li>
              </ul>
              <p style="margin-bottom:0;">You can’t add a single workflow for multiple business processes at the same
                time.</p>
            </td>

          </tr>
        </tbody>
      </table>