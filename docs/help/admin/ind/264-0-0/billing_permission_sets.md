---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fae24d0877203cbedf54013298e253c4cfef3a9b6e043005c8b8a4593a710530
title: Assign Permissions to Access Billing Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48928ad4606ddac4f855ddefabb3cf48aadadf8d99d1ebb86f07590b86759374
description: Assign your users the required permission sets based on their persona, and for the APIs for which they need access.
products:
  - Revenue Cloud
release: "264"
---
# Assign Permissions to Access Billing Features

Assign your users the required permission sets based on their persona, and for the APIs for which they need access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            with <span>Revenue Cloud</span></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>The Billing Collections and Recovery Specialist permission set, the Payment Admin
              permission set, and the Payment Operations User permission set are available only
              with the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Billing license</a>. Contact your Salesforce
              account executive for more information.</p>
            <p style="margin-bottom:0;">All the other permission sets are available with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Advanced license or the <span>Revenue Cloud</span> Billing
                license</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Create Users and Profiles

To begin, create users for Billing in Revenue Cloud. Then assign users the appropriate permission sets. To help you plan, use the permission set table for Billing. When you create a user, you must also assign a profile to define the default settings for users. Some organizations create their own profiles, while others choose to use profiles included with Salesforce.

Remember, users can have only one profile, but can have many permission sets assigned to them.

## Billing Permission Sets by Persona

Billing is managed by users who have different roles and expertise. The permission sets based on personas combine specific permissions that outline each user's responsibilities. All these permission sets are part of the Billing User permission set license. The Billing Customer Service User permission set is included in both Billing and Billing Advanced permission set licenses.

  
| Persona | Permission Set | Permissions |
| --- | --- | --- |
| Billing Admin | Billing Admin | Assign permissions, configure billing policies, billing treatments, billing arrangements, legal entities, sequential numbering, generate account statements, and manage default records. Install and deploy service process templates for Billing dispute management. Install and configure the Dynamic Revenue Orchestrator feature and the Dunning Orchestration solution by using Salesforce Go. |
| Billing Operations User | Billing Operations User | Schedule invoice runs, generate account statements, manage invoice-related operations, and initiate dunning orchestration. |
| Billing Customer Service User | Billing Customer Service User | Generate invoices on demand for accounts and transactions, suspend and resume billing, resolve service requests for billing suspension, invoice due date extension, updating bill-to contact, and invoice charge correction. |
| Credit Memo Operations User | Credit Memo Operations User | Create, edit, and monitor credit memos. |
| Tax Admin | Tax Admin | Configure the tax engine, establish tax policies, and define tax treatment for billing. |
| Accounts Receivables Admin | Accounts Receivables Admin | Set up accounting periods and legal entities accounting periods, close legal entities accounting periods and accounting periods, and manage general ledger accounts and general ledger account assignment rules. Review and approve reconciled payment records. |
| Billing Collections and Recovery Specialist | Billing Collections and Recovery Specialist | Create collection plans and collection plan items for unpaid or partially paid invoices. Collect payment promises for the collection plan items, initiate dunning orchestration, and create payment schedule and payment schedule items. |
| Payment Admin | Payment Admin | Set up payment merchant accounts through supported native and third-party payment gateways and create saved payment methods. Automatically create payment schedules and payment schedule items based on default payment schedule policy, payment schedule treatment, payment schedule treatment detail, and payment schedule distribution method. Retry failed payments, issue refunds, and apply credits and payments to settle the balances of invoices or invoice lines. Turn on Level 2 and Level 3 data support. Generate Pay Now payment links to associate payments with business accounts. |
| Payment Operations User | Payment Operations User | Manually create and manage payment schedules and payment schedule items. Schedule payment batch runs to process payment schedule items for collecting and applying payments to invoices. Issue refunds, and apply credits and payments to settle the balances of invoices or invoice lines. |
| Billing Experience Cloud User | Billing Experience Cloud User | View and download invoices, and select a payment method or add a saved payment method for making payments on outstanding invoice balances. Raise service requests related to billing inquiries or invoice-related disputes. |

## Billing Permission Sets by API

Assign the API permission sets individually to users based on their role. You can also combine them with persona-based permission sets by creating permission set groups.

  
| API Name | Permission Set | Permissions |
| --- | --- | --- |
| [Create Billing Schedules for Orders API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_billing_schedules.htm) | Create Billing Schedules From Billing Transactions API and Context Service Runtime | Create billing schedules by passing a list of order IDs. |
| [Generate Invoices From Billing Schedule API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_invoices_from_billing_schedules.htm) | Generate Invoices From Billing Schedule API | Generate invoices on demand by using the billing schedules. |
| [Tax Calculation API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_calculate_taxes.htm) | CalculateTaxes API | Calculate the tax for a transaction. |
| [Invoice Run Recovery API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_recover_errored_invoices_batch_run.htm) | Manage Errors Using Invoice Error Recovery API | Detect and correct invoicing errors, automate error resolution, and provide tools for manual overrides and detailed diagnostics. |
| [Void a Posted Invoice API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_void_a_posted_invoice.htm) | Void a Posted Invoice API | Void posted invoices if there are errors. |

#### See Also

- [View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&language=en_US)
- [Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&language=en_US)
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)