---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f81d58bbd29246d2fb38530f4534be448da1bf3200cc385b6b2f14d6c28bbd39
title: Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50bee3290ce021b9bf54abe0c0d2c29464df700cbfae962629f2b619e373a572
description: Use permissions sets to give users access to specific features and functions without altering the existing profiles of the users.
products:
  - Consumer Goods
release: "264"
---
# Permission Sets

Use permissions sets to give users access to specific features and functions without altering the existing profiles of the users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

You can assign predefined permission sets to:

- Administrators: Admin permission sets enable the setup and maintenance of the TPM app. The permissions don’t include customizations via Apex code.
- Users: User permission sets give user permissions based on predefined user types, ensuring that users have the access required to perform their specific roles and responsibilities.
- Worker processes: Worker permission sets provide batch users access to run a CG Cloud Processing Services worker process.

For the admin and user personas, assign the permission set as listed in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9122e81">Permission Set Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9122e84">Permission Set</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9122e87">Gives permissions to</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission Set Type" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d9122e81 ">Admin</td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e84 ">CGCloud Finance Admin</td>

          <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e87 ">Set up and maintain funds in the app.</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e84 ">CGCloud Business Admin</td>

          <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e87 ">Configure the app for creating and maintaining sales organizations, custom
            calendars, business years, Salesforce data sync, data templates, and TPM
            templates.</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e84 ">CGCloud Claim Admin</td>

          <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e87 ">Set up and maintain Claim configurations, such as claim templates. Also, to
            create claim adjustments and corrections.</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e84 ">CGCloud RBF Admin</td>

          <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e87 ">Set up and maintain rate-based funding (RBF) configurations, such as RBF
            templates and KPI maps for RBFs.</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e84 ">CGCloud Real-Time Reporting Admin</td>

          <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e87 ">Set up and maintain real-time reporting (RTR) configurations.</td>

        </tr>
        <tr class="">

          <td data-label="Permission Set Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e81 ">User</td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e84 ">CGCloud KAM</td>

          <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e87 ">
            <p>Maintain assortments, promotions, and account plans. Also, to plan and monitor
              the accounts and the success of the planned promotional activities.</p>
            <p style="margin-bottom:0;">This permission
              set is typically assigned to the Key Account Managers (KAM).</p>
          </td>

        </tr>
      </tbody>
    </table>

## User Permission Sets

If you started using the Consumer Goods Cloud Trade Promotion Management package inWinter ’25, assign your users the TPM Standard User permission set, which is available as additional\_metadata downloaded from Static Resources. Also, based on the user roles, assign at least one of these (new) permission sets.

 
| Permission Set | Give Permission to |
| --- | --- |
| TPM Finance User | View funds, and manage multi-fund transactions with record types as transfer and drawback. |
| TPM Finance Manager | Set up and maintain funds, and create and edit multi-fund transactions. |
| TPM RBF User | View rate-based funds and rate-based funding KPIs. |
| TPM RBF Manager | Create and maintain rate-based funds. |
| TPM Claim User | Maintain, adjust, combine, and split claims, and also link claims to tactics and funds. |
| TPM Claim Manager | Maintain, adjust, combine, split, and delete claims, and also link claims to tactics and funds. |
| TPM Real-Time Reporting User | View and filter real-time reports. |
| TPM Data Analyst | Access custom objects that are required for analyzing data. |

## Batch User Permission Sets

If you started using the Consumer Goods Cloud Trade Promotion Management package in Summer ’24, assign your batch users, which are also called as worker processes the TPM Batch User permission set, which is available as additional\_metadata downloaded from Static Resources. Also, based on the user roles, assign at least one of these permission sets.

 
| Permission Set | Give Permission to |
| --- | --- |
| TPM Calculation Result Export | Export calculation results and KPIs as a CSV file. |
| TPM Funds Calculation Worker | Calculate funds and their KPIs. |
| TPM Payment Calculation Worker | Calculate claims for promotions. |
| TPM Process Orchestration Worker | Orchestrate batch processes and update their statuses in Salesforce. |
| TPM Promotion Calculation Worker | Trigger the promotion calculation batch process and calculate promotions using accounts, sales organizations, and processing service data. |
| TPM RBF Calculation Worker | Calculate rate-based funds. |
| TPM Reporting Worker | Fetch calculation results for real-time reports from processing services. |
| TPM SF Data Sync Worker | Sync data between processing services and Salesforce. |
| TPM Account Plan Calculation Worker | Calculate account plans. |
| TPM Product Assortment APL Alignment Worker | Maintain product lists based on account hierarchy, product hierarchy, and product status. |
| TPM Refresh Product Info Worker | Update the product filter cache. |
| TPM Reorganization Worker | Delete obsolete data. |
| TPM Processing Service Manager | Manage processing service pairing, for instance, to trigger emails when the processing service certificate expires. |

If you started using the Consumer Goods Cloud Trade Promotion Management package before Summer ’24, you can continue to use the (old) permission set assignments for your batch users as listed in the table. However, we strongly recommend that you assign the TPM Batch User permission set, which is available as additional\_metadata downloaded from Static Resources, new permission sets and new profile cgcloud\_standard\_batch\_user to your batch users and remove the old permission sets assignments.

If you started using the Consumer Goods Cloud Trade Promotion Management package before Winter ’25, you can continue to use the (old) permission set assignments for your users as listed in the table.

The new permission sets are available with the CG managed package, so you don’t need to manage permission sets every time you upgrade the managed package.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_tip.png)

Tip You can’t edit the new permission sets. If you customized the old permission sets, create another permission set and add your customizations to the newly created permission set, and then assign this permission set to the relevant user. You can create permission set groups (PSGs) and add the relevant permission sets (new permission sets and the permission set with customizations) to that group. For example, create a PSG for TPM Batch User and another for TPM Standard User, and add all relevant permission set to these PSGs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9122e447">Permission Set (old)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9122e450">Gives permissions to</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud Account Plan Calculation Worker</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">Access the account plan calculation worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud Funds Calculation Worker</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">Access the fund calculation worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud Claim Calculation Worker</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">Access the claim calculation worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud Product Assortment APL Alignment Worker</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">
              <p style="margin-bottom:0;">Access the Product Assortment Account Product List Alignment (PAAPLA) worker
                process. PAAPLA is the process that aligns the platform product assortments with
                the account product lists in processing services.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud Promotion Calculation Worker</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">Access the promotion calculation worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud RBF Calculation Worker</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">Access the RBF calculation worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud Reorganization Worker</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">Access the reorganization worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud SF Data Sync Worker</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">Access the SF data sync worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud Finance User</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">View and use funds by linking tactics to funds.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud Finance Manager</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">Set up and maintain funds in the app.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud KAM</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">
              <p>Maintain assortments, promotions, and account plans. Also, to plan and monitor
                the accounts and the success of the planned promotional activities.</p>
              <p style="margin-bottom:0;">This
                permission set is typically assigned to the Key Account Managers
                (KAM).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud Claim Finance User</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">View all claims, and maintain claims for instance link claims to tactics and
              funds, split claim amounts, adjust claims, and combine and split claims.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud Claim User</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">View claims only for the accounts that the user is responsible, and maintain
              claims for instance link claims to tactics and funds, split claim amounts, adjust
              claims, and combine and split claims.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGC Processing Services Register</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">Register orgs with CG Cloud processing services.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud RBF Finance User</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">Maintain RBFs, for instance, set up categories and rates.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud RBF User</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">Maintain RBFs, for instance, set up categories and rates. Also, to stop and
              shorten an active RBF.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set (old)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e447 ">CGCloud Real-Time Reporting</td>

            <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e450 ">Access RTR functionalities.</td>

          </tr>
        </tbody>
      </table>

- **[Permission Sets](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_permission_sets_details.htm&release=264.0.0&type=5)**  
    Understand the permission sets that can be assigned to users.