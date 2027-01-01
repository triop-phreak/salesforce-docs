---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a40a57390652538b5ed1e8bd57f6f181565b58131dcf6d6f35dcbaabc927ded0
title: Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_permission_sets_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_permission_sets_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4928a6e5c65135f6c69f4a53302297ac1282fcae2bbb69ba475d1132f068cec1
description: Understand the permission sets that can be assigned to users.
products:
  - Consumer Goods
release: "264"
---
# Permission Sets

Understand the permission sets that can be assigned to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73402e68">Permission Set Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73402e71">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73402e74">To</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Type" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d73402e68 ">Admin</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Finance Admin</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Set up and maintain funds.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Business Admin</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Configure the app for creating and maintaining sales orgs, custom calendars,
              business years, Salesforce data sync, data templates, and TPM templates.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Claim Admin</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Set up and maintain Claim configurations, such as claim templates and to create
              claim adjustments and claim corrections.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud RBF Admin</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Set up and maintain rate-based funding (RBF) configurations, such as RBF
              templates and KPI maps.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Real-Time Reporting Admin</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Set up and maintain real-time reporting (RTR) configurations.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Type" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d73402e68 ">User</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Finance User</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">View and use funds by linking tactics to funds.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Finance Manager</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Set up and maintain funds in the app.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud KAM</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">
              <p>Maintain assortments, promotions, and account plans. Also plan and monitor the
                accounts and the result of the planned promotional activities.</p>
              <p style="margin-bottom:0;">This permission set
                is typically assigned to Key Account Managers.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Payment Finance User</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Maintain claims. Link claims to tactics and funds, split claim amounts if not
              automated, adjust claims, and combine and split claims. Can view all claims.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Payment User</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Maintain claims. Link claims to tactics and funds, split claim amounts if not
              automated, adjust claims, and combine and split claims. Can view only the claims for
              the accounts that the user is responsible for.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGC Processing Services Register</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Register orgs with CG Cloud processing services.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud RBF Finance User</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Maintain RBFs. Set up categories and rates.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud RBF User</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Maintain RBFs. Set up categories and rates. Also, stop and shorten an active
              RBF.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Real-Time Reporting</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Access RTR functionalities.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Refresh Update Activation Service</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Update app activations on the Sales org Maintenance tab.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Type" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d73402e68 ">Worker</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Account Plan Calculation Worker</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Access the account plan calculation worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Funds Calculation Worker</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Access the fund calculation worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Claim Calculation Worker</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Access the claim calculation worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Product Assortment APL Alignment Worker</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">
              <p style="margin-bottom:0;">Access the Product Assortment Account Product List Alignment (PAAPLA) worker
                process. PAAPLA is the process that aligns the product assortments that are
                defined in the platform with the account product lists that are used in processing
                services.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Promotion Calculation Worker</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Access the promotion calculation worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud RBF Calculation Worker</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Access the RBF calculation worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud Reorganization Worker</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Access the reorganization worker process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e71 ">CGCloud SF Data Sync Worker</td>

            <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d73402e74 ">Access the SF data sync worker process.</td>

          </tr>
        </tbody>
      </table>