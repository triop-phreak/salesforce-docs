---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3894ab276cc63073b4322d9cd865c44e40d11fffe7dd69e3e7b24f2f049a36e
title: Set Up Product Fees for Loan Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_product_fees_for_loan_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_product_fees_for_loan_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81736e27ad5ac293c3cde2f15f4681ca77390a82c3a89eb6cea9908b34382ba4
description: Add the various charges associated with loan products that an applicant is required to pay during the application approval and servicing processes. For example, create product fee records to include a range of costs, such as processing fees, origination fees, and underwriting fees. A clearly defined product fees setup ensures that applicants understand the costs associated with their loans.
products:
  - Financial Services
release: "264"
---
# Set Up Product Fees for Loan Products

Add the various charges associated with loan products that an applicant is required to pay during the application approval and servicing processes. For example, create product fee records to include a range of costs, such as processing fees, origination fees, and underwriting fees. A clearly defined product fees setup ensures that applicants understand the costs associated with their loans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59501e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59501e69 ">To activate picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59501e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Add the picklist values.
    
    When you create product fee records for loan products, you must specify the type of fee. Add the picklist values for Type.
    
    1. From the object management settings for product fee, go to Fields & Relationships.
    2. In the Quick Find box, enter Type, and then select **Type**.
    3. In the Picklist Values for Type section, click **New**.
    4. Add the picklist values.
        
        For example, you can add Origination Fees, Processing Fees, and Underwriter Fees as the picklist values.
    5. Save your changes.
2. Create product fee records.
    
    1. From the App Launcher, find and select **Product Fees**.
    2. Click **New**, and enter the product fee details.
    3. To add another product fee, click **Save & New** or to finish, click **Save**.
    
    Your users can associate the product fee records with a loan product when they create application form product fees.