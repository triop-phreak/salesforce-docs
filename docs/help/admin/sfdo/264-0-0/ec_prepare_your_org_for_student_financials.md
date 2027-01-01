---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 426411d2e6ccc588172755303f8b7e56af685eb4deed72b1f2643b5aa7952353
title: Prepare Your Org for Student Financials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_prepare_your_org_for_student_financials.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_your_org_for_student_financials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c309ad8eda5634ddd10d2479cf295483d886f6f75f096a1e4e51115af66e732b
description: Enable student financial account management options and configure the necessary permissions for students and staff.
products:
  - Education
release: "264"
---
# Prepare Your Org for Student Financials

Enable student financial account management options and configure the necessary permissions for students and staff.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">Revenue Cloud Advanced, and the Revenue Cloud Billing licenses</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d19252e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19252e76 ">To set up student financial account management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19252e76 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- [Turn on Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_enable_education_cloud.htm&release=264.0.0&type=5 "Turn on Education Cloud to support the entire learner experience, including managing applications, scheduling, courses, and facilities.")

1. From Setup, in the Quick Find box, enter Set Up Education Cloud, and then select **Set Up Education Cloud**.
2. Turn on **Set Up Student Financial Account Management**.
3. If prompted to confirm, click **Turn On**.
4. To manage order creation settings for your organization, click **Configure Orders**.
    
    For more information, see [Enable Order Settings](https://help.salesforce.com/s/articleView?id=sales.customize_order_enable.htm&language=en_US).
5. To manage pricing settings such as price book options for your organization, click **Configure Pricing**.
    
    For more information, see [Salesforce Pricing Basic Setup](https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_salesforce_pricing.htm&language=en_US).
6. To manage billing and payments settings for your organization, click **Configure Billing and Payments**.
    
    For more information, see [Set Up Billing](https://help.salesforce.com/s/articleView?id=ind.billing_setup.htm&language=en_US).
7. Update the sharing settings on objects required for student financial account management:
    
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    2. Under Default Sharing Settings, click **Edit**.
    3. Modify the default internal access for these objects to **Public Read Only.**
        
        - Academic Term Enrollment
        - Order
        - Order Product
        - Academic Order
        - Contact Profile
        - Account
    4. Modify the default internal access for these objects to **Public Read/Write.**
        
        - Academic Year
        - Academic Term
        - Academic Session
        - Product
        - Billing Schedule Group
        - Payment Schedule Distribution Method
        - Payment Schedule Policy
        - Payment Schedule Treatment
        - Pending Service Routing
        - Price Adjustment Schedule
    5. Modify the default external access for these objects to **Public Read.**
        
        - Academic Year
        - Academic Term
        - Academic Session
        - Product
        - Billing Schedule Group
    
    You can also control this access with [Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&language=en_US&type=5). Anyone who creates program plans needs sharing and edit access to the relevant learning objects.
8. Set the field-level security for the Order Details Identifier field on the Academic Order object to Visible.
    1. From the Object Manager settings for Academic Order, go to **Fields & Relationships**, and then click **Order Details Identifier**.
    2. Click **Set Field-Level Security**, and then select **Visible** for all the profiles that use student financial account management.
    3. Save your changes.
9. Provide users the necessary permissions to run flows:
    1. From Setup, in the Quick Find box, enter Permission Sets and select it.
    2. Click **Clone** next to Education Cloud Full Access.
    3. Enter a label and an API name for the permission set.
    4. Save your changes.
    5. Click on your permission set.
    6. Click **App Permissions**.
    7. Click **Edit**, select **Run Flows**, and then save your changes.
    8. Assign the new permission set to your staff users. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).
10. Clone the Order To Billing Schedule Flow record-triggered flow to configure it for students and advisors to use.
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Click **Order To Billing Schedule Flow**.
    3. Click **Save As New Flow**.
    4. Enter a flow label and an API name.
    5. Save your changes.
    6. Activate the flow. See [Activate or Deactivate a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&language=en_US).
11. To use document templates to generate invoices as PDFs:
    1. From Setup, in the Quick Find box, enter Billing Settings, and then select **Billing Settings**.
    2. Turn on **Document Generation**.
    3. Select a default template to generate PDFs of invoices.
    4. Select a default template to generate PDFs of invoice previews.
12. Set up the default mechanism for document generation. See [Create the Document Generation Setting](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_document_generation_setting_for_docgen_winter25.htm&language=en_US).