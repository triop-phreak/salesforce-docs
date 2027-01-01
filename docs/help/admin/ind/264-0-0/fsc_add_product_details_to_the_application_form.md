---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c3177c064a6e0cc1d40af98153e9e32c4290de3d7ddc134b0765819c15b3174
title: Add Product Details to the Application Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_add_product_details_to_the_application_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_add_product_details_to_the_application_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eb1bb3c0dff2616881e24abfc0a30735f5bfce556e7b64d5b4ccb0ac57d6d66
description: Use the Flow Orchestration Work Guide component on the application form record page to select a product for the applicant. By using the Work Guide component, you can add applicants, if necessary.
products:
  - Financial Services
release: "264"
---
# Add Product Details to the Application Form

Use the Flow Orchestration Work Guide component on the application form record page to select a product for the applicant. By using the Work Guide component, you can add applicants, if necessary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88056e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88056e66 ">To add products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88056e66 ">Financial Services Cloud Extension OR FSC Sales</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Onboarding**.
2. Click the **Opportunities** tab.
3. Click the opportunity record that was created when you converted the lead to an opportunity.
4. From the **Related** component, click the application form record that’s related to the opportunity.
5. On the Work Guide component, search for and select the product.
6. Review the applicant details and click **Next**.
7. To add applicants to the application form, select **Add Additional Applicants** and click **Next**.
    1. Provide applicant details.
    2. If the applicant is an existing customer, select **Yes**, and then select the account that’s related to the customer and click **Next**.
    3. If the applicant isn’t an existing customer, select **No** and click **Next**.
        
        Provide details for the additional applicant.
8. Click **Finish**.

When you click Finish, the app calls a flow that creates three records, an applicant record, an assessment record, and a Party Profile record. The flow creates a party profile record for the applicant if there’s no existing active party profile record.

The applicant record stores information about the individual or group being onboarded. The party profile record stores information about the profile of a party and is used for identity verification and risk assessment purposes. The assessment record stores the applicant assessment information .