---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2f891b9804f076e0e435070d9e73c641c50dd3530017e0a1302174ae2d2d65b
title: Keep Your Accounting System Accurate in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_keep_your_accounting_system_accurate.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_keep_your_accounting_system_accurate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d593222e9018de4ab5678e916f8a97917d005c6f4a2dabd3eb9484d97737a75
description: Accounting Subledger consolidates data between Salesforce CRM and your accounting system to help you manage your accounting. Using Accounting Subledger (included with Fundraising) helps you track your Fundraising accounting in your accounting system.
products:
  - Nonprofit
release: "264"
---
# Keep Your Accounting System Accurate in Nonprofit

Accounting Subledger consolidates data between Salesforce CRM and your accounting system to help you manage your accounting. Using Accounting Subledger (included with Fundraising) helps you track your Fundraising accounting in your accounting system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31834e40">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d31834e40 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d31834e40 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31834e85">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31834e88">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31834e85 ">To use Accounting Subledger:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31834e88 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign these Accounting Subledger permission sets to the Fundraising Admin.
    - Access Accounting Subledger Growth
    - Manage Accounting Subledger
    - Run Accounting Subledger Job
2. (Optional) Create custom fields to generate accounting data that is in addition to the data fields on the Transaction Journal.
3. Turn on accounting data generation.

After the setup is complete, you can create accounting sets and Account Subledger jobs to keep your accounting system up to date.

See Also:

- [Accounting Subledger](https://help.salesforce.com/s/articleView?id=sfdo.accounting_subledger.htm&language=en_US)