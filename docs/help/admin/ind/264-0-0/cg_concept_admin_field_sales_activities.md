---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a4501630936feefee77fe4da06770fa9ae512ea5b33691ee86f993d5740be04
title: Field Sales Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_field_sales_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_field_sales_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73f4464c90cca57b3c5876134747e5b86e3e323a57069b3291349c7bb07c898e
description: Field sales activity (FSA) contains several activities, and each activity contains job definition templates that a sales rep can ask during a visit.
products:
  - Consumer Goods
release: "264"
---
# Field Sales Activity

Field sales activity (FSA) contains several activities, and each activity contains job definition templates that a sales rep can ask during a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

During the validity period of an FSA, tasks included in standard activities of the FSA appear in the visits that are created using the visit template assigned to the activity. For event-driven activities in an FSA, job lists are generated through a server process. These job lists appear in visits that are created using the visit template assigned to the activity.

Field sales activities include:

- Checking compliance on distribution, facings, and prices.
- Validating that promotions are set up correctly in stores.
- Checking POS-specific compliance.
- Monitoring selling activities.
- Conducting store audits.
- Conducting competitor surveys, such as competitor promotions, new products, and prices of competitor products.

The table shows the roles and responsibilities of users who can work with FSA.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21534e93">Role</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21534e96">Responsibility</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d21534e93 ">Sales Support</td>

          <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d21534e96 ">
            <ul>
              <li>View field sales activities</li>

              <li>Execute field sales activities</li>

              <li>Conduct competitor surveys</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d21534e93 ">Supervisor</td>

          <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d21534e96 ">
            <ul>
              <li>Create field sales activities for execution by different sales teams</li>

              <li>Analyze competitor surveys for promotions</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[Create Field Sales Activity](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_plan_field_rep_activity.htm&release=264.0.0&type=5)**  
    To group similar activities that a sales rep can perform, create a field sales activity.