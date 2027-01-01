---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab27b39ec1603ab795ee394ed9c492b0bcafa94f5a2a4b485464e66d1dfe6feb
title: Specify the Kinds of Records to Assign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/legacy_sales_planning_plans_assignments_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.legacy_sales_planning_plans_assignments_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4db1f5b04ae65ec62c515f9dade347d4d15f9cdd25924ed8626636ac7cae6fc2
description: Determine which records to assign throughout your hierarchy such as accounts, contacts, and leads in Legacy Sales Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Specify the Kinds of Records to Assign

Determine which records to assign throughout your hierarchy such as accounts, contacts, and leads in Legacy Sales Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77149e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77149e70 ">To specify the kinds of records for assignment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77149e70 ">
              <p>Data Pipelines Base User permission set license</p>
              <p>Data Pipelines Base User permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)

Important

Feature is scheduled for retirement as of Summer'26. See [Sales Planning version 1 Retirement](https://help.salesforce.com/s/articleView?id=005224374&type=1&language=en_US)

1. Open your sales plan.
2. Next to Assignment Objects, click **Add**. Then select an object that corresponds with the records you want to assign.
    
    ![New assignment object for accounts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/sales_planning_assignment_object_create.png)
    
    Sales Planning adds common reference fields specific to the object that you select.
3. Add any other reference fields that play a role in your planning efforts. To map your data or use boundaries for assignments, click **Add Coordinates**. Remove any reference fields that you don’t need.
4. Save your work.