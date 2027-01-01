---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e8807953d7de3a84dc33610c3f2f58bbee8ba2ec1329158890cf0551f1564d4
title: Quoting and Budgeting Process Flow for Home Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_budget_quote_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_budget_quote_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 364f3fdd51c38950d91eadc5f81c24888788dfc8a4d46ed95dc2f60bdb62f3b1
description: Understand the high-level process flow for quoting and budgeting at a home health agency.
products:
  - Health
release: "264"
---
# Quoting and Budgeting Process Flow for Home Visits

Understand the high-level process flow for quoting and budgeting at a home health agency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
              license
            </p>
          </td>

        </tr>
      </tbody>
    </table>

After a home health agency receives a referral for a patient, the agency initiates a conversation to gather necessary information and begin the care process.

- First, care coordinators and patients discuss the patient's home healthcare needs.
- Next, care coordinators:
    - Create a quote for the patient's home visits by considering each specific detail, such as the visit count, visit frequency, services requested, product or service price, and add-on price.
    - Review the patient's member plans and coverage benefits. If necessary, care coordinators also add benefits or create custom benefits for the patient.
    - Calculate the final budget based on the total price of the available benefits and the generated quote.
    - Generate and send the budget document with the relevant benefit and quote details for patient approval.
- Next, patients review the financial information in the budget document, contact the home health agency, and either approve or reject the final quote and budget.
- Finally,
    - For approved budgets, the scheduler begins scheduling the required home visits. Patients can see the scheduled visits on their Home Health patient portal.
    - For rejected budgets, the care coordinator and patient start over to identify the gaps and create fresh quotes.

#### See Also

- [_Salesforce Help_: Set Up Quoting and Budgeting for Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_quoting_budgeting.htm&type=5&language=en_US)