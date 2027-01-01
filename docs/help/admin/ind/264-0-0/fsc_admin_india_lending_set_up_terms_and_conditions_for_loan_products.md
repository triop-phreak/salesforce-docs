---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e055cc371d44ff7e0fd91d52648bca44ab3a1ed735040a40c94e490cddbb402a
title: Set Up Terms and Conditions for Loan Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_terms_and_conditions_for_loan_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_terms_and_conditions_for_loan_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 267e5dae75e1ab76f01b1bae9e8a01b89278dcd06d259d36ee9c64ca3716c5df
description: Create term records to outline the conditions and expectations that the applicant must fulfill during the loan tenure. For example, if you don’t want the applicant to repay the entire loan amount within three years, then create a term record with a lock-in period of three years. Similarly, if you want the applicant to pay 50% of the interest within five years, then create a term record with Repayment 50% of interest within five years.
products:
  - Financial Services
release: "264"
---
# Set Up Terms and Conditions for Loan Products

Create term records to outline the conditions and expectations that the applicant must fulfill during the loan tenure. For example, if you don’t want the applicant to repay the entire loan amount within three years, then create a term record with a lock-in period of three years. Similarly, if you want the applicant to pay 50% of the interest within five years, then create a term record with Repayment 50% of interest within five years.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d309049e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d309049e69 ">To activate picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d309049e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Add the picklist values.
    
    When you create term records for loan products, you must specify the type of term. Add the picklist values for Type.
    
    1. From the object management settings for Term, go to Fields & Relationships.
    2. In the Quick Find box, enter Type, and then select **Type**.
    3. In the Picklist Values for Type section, click **New**.
    4. Add the picklist values.
        
        For example, you can add Lock-in Period of Three Years and Repay 50% Interest Within Five Years as the picklist values.
    5. Save your changes.
2. Create term records.
    
    1. From the App Launcher, find and select **Terms**.
    2. Click **New**, and enter the term details.
    3. To add another term, click **Save & New** or to finish, click **Save**.
    
    Your users can associate the term records with a loan product when they create application form terms.