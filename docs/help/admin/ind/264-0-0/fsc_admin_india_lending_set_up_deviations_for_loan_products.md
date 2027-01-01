---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad41b40c67f370824dbf44401ebb75e8e2936027386b92ea67a37a0566cfd1c4
title: Set Up Deviations for Loan Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_deviations_for_loan_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_deviations_for_loan_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 978535a3997f6e43916676715c5301d765cee3ddf998e82c2d06166e36189f79
description: Create the deviations applicable for loan products so that your underwriters can review and offer tailored loan products that better match an applicant’s profile.
products:
  - Financial Services
release: "264"
---
# Set Up Deviations for Loan Products

Create the deviations applicable for loan products so that your underwriters can review and offer tailored loan products that better match an applicant’s profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212436e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212436e69 ">To activate picklist values</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212436e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

If an applicant’s credit score is 680 but the minimum credit score required for a loan product is 700, then your underwriters can create a credit deviation and qualify the applicant for the loan based on the applicant’s stable income, savings, and good repayment history.

Create a deviation record for each type of deviation that you want to offer. For example, if you offer deviations such as loan to value, debt to income, credit, and sanction terms, create a deviation record for each deviation type.

1. Add the picklist values.
    
    When you create deviation records for loan products, you must specify the type of deviation. Add the picklist values for Type.
    
    1. From the object management settings for deviations, go to Fields & Relationships.
    2. In the Quick Find box, enter Type, and then select **Type**.
    3. In the Picklist Values for Type section, click **New**.
    4. Add the picklist values.
        
        For example, you can add Loan to Value, Debt to Income, Credit, and Sanction Terms as the picklist values.
    5. Save your changes.
2. Create deviations.
    
    1. From the App Launcher, find and select **Deviations**.
    2. Click **New** and enter the deviation details.
    3. To activate the deviation, select **Active**.
    4. To add another deviation, click **Save & New** or to finish, click **Save**.
    
    Your underwriters can associate the deviation records with a loan product when they create application form product deviations.