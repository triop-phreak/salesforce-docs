---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05be8f8cbafcfe70cf15a3c0961c913d489225d64b70422fad04b0f7a6ef0b9d
title: Configure Dynamic Picklist Values for Retail Deposit Account Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deposit_account_dynamic_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_dynamic_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f1f6c2c72ebf4fc9e2eeb382faea75bd798cac87373d1c22a241a9cbbe09f09
description: Configure dynamic picklist values for key entities to control the options that applicants see in dropdown fields. This configuration ensures that the intake Omniscript displays accurate, localized, and product-appropriate choices at each step of the deposit account opening process.
products:
  - Financial Services
release: "264"
---
# Configure Dynamic Picklist Values for Retail Deposit Account Origination

Configure dynamic picklist values for key entities to control the options that applicants see in dropdown fields. This configuration ensures that the intake Omniscript displays accurate, localized, and product-appropriate choices at each step of the deposit account opening process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96673e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96673e71 ">To activate the picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96673e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96673e71 ">To configure dynamic picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96673e71 ">Digital Lending permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, click **Object Manager**.
2. Select the object that you want to update. For example, select **Application Form**.
3. Click **Fields & Relationships**.
4. Click the name of the field that you want to modify, such as **Type**.
5. In the Values section, click **New**.
6. Enter the picklist values, with each value on its own line.
    1. For the Application Form Type field, enter DepositOrigination.
    2. For the Applicant Role field, enter Primary Applicant and Co-Applicant.
    3. For the Applicant Salutation field, enter Mr. and Mrs..
    4. For Party Profile fields (Country of Birth, BusinessEntityCtryofInc, BusinessEntityCtryofRgstr, and CountryOfDomicile), enter a value, such as India, USA, or UK.
    5. For the Party Profile Nationality field, enter a value, such as Indian, American, or British.
7. Save your changes.
8. Repeat these steps for each object and field in the mapping table.
    
      
    | Object | Field | Values |
    | --- | --- | --- |
    | Application Form | Type | DepositOrigination |
    | Applicant | Role | Primary Applicant, Co-Applicant |
    | Party Profile | Country of Birth | India, USA, UK |
    | Party Profile | Nationality | Indian, American, British |
    | Applicant | Salutation | Mr., Mrs., Ms. |
    | Party Profile | Taxpayer Identification Type | Taxpayer Identification Number, SSN |
    | Applicant | Phone Type | Home, Mobile |
    | Person Employment | Employment Type | Full-Time, Part-Time, Self-Employed, Contract, Temporary |
    | Person Employment | Worker Type | Salaried, Hourly |
    | Party Income | Income Frequency | One Time, Weekly, Monthly, Yearly |
    | Party Income | Income Type | Salary, Commission, Fees, Rent, Bonus, Interest Income, Dividend |
    | Party Expense | Type | Medical Prescriptions and Expenses, Health and Hospitalization Insurance Premiums, Child Care, Spousal Support, Child Support, Garnishments, Representative Payee, Reimbursement, Utilities, Food & Dining, Debt |
    | Party Expense | Recurrence Interval | One Time, Weekly, Bi-Weekly, Monthly, Yearly |
    | Party Fund Source | Expected Transfer Frequency | Daily, Weekly, Monthly, Yearly |