---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64277b2c235e0323a7bc3bfc6ecb4802a48ee6c6248e1e6930142072881ce953
title: Request Loan Payoff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_setup_service_processes_rqst_loan_payoff.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_setup_service_processes_rqst_loan_payoff.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 227cfc16ead3ffb9bd8d76bfa032f6c1f177f048bbbb70a63bc7b786004c649a
description: Simplify the loan payoff process for customers by helping them get clear, timely information on their loan balance and payment details.
products:
  - Automotive
release: "264"
---
# Request Loan Payoff

Simplify the loan payoff process for customers by helping them get clear, timely information on their loan balance and payment details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126015e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126015e71 ">To assign permission sets to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126015e71 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126015e71 ">To turn on MuleSoft Integration, create integration definitions, clone the Omniscripts
              and flows:</td>

            <td class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d126015e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126015e71 ">To create service process:</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126015e71 ">To submit a request for Loan Payoff Statement:</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126015e71 ">To activate and deactivate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126015e71 ">Manage flow</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_important.png)

Important The topics linked in this document explain how Service Processes work with Financial Services Cloud. But you can refer to the topics to follow the steps to create and customize the service processes with a few configurations specific to Automotive Cloud. Make sure to only assign the permissions specified in this document for Automotive Cloud.

1. Assign permissions to users.
    1. From Setup, in the Quick Find box, enter Users, and then click **Users**.
    2. Select a user.
    3. In Permission Set License Assignments, click **Edit Assignments**.
    4. Select the **Industries Service Process**, **Industry Service Excellence**, **Omnistudio User**, **Omnistudio Admin**, and **Vehicle And Asset Finance Foundation** permissions.
    5. Save your changes.
2. [Enable person accounts and add email to the person account layout](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US).
3. Update the Account and Financial Account page layouts with the Source System ID field.
    1. In Setup click **Object Manager**.
    2. In the search box, enter and select Financial Account.
    3. Click **Page Layouts** and select **Financial Account Layout**.
    4. In the Quick Find box, enter Source System ID.
    5. Drag the Source System ID field to the Information pane.
    6. Save your changes.
    7. Repeat the above steps for the Account object.
4. [Connect to MuleSoft](https://help.salesforce.com/s/articleView?id=ind.connect_to_mulesoft_instance.htm&type=5&language=en_US).
5. Enable Integrations.
    1. In Setup, find and select **MuleSoft Direct**.
    2. On the Integrations Setup page, in the Available Assets area, from the list of available integrations, go to Auto Service Process and then click **Enable**.
    3. Enter a display name for the integration
        
        A display name is how you want the enabled integration instance to be referenced in a Salesforce org.
    4. Enter the application name.
        
        Make sure that the app name is unique to your MuleSoft instance.
    5. Select the business group that you want to enable the integration for.
    6. Select the environment where you want to enable the integration.
    7. Select the deployment target where you want to deploy the integration.
    8. Click **Next**.
    9. Select **None**.
    10. Click **Submit**.
        
        After submission, it takes some time to create the integration for Auto Service Process. After the instance is created, copy the named credential.
6. Create an integration definition.
    1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
    2. Click **\+ New**.
    3. Select **Apex Defined** as the integration definition type.
    4. Enter FSC\_RequestLoanPayoffStatement as the name and developer name of the definition.
    5. Find and select the `auto_fsc_common_service_processes.AssetFinLoanPyofStmtRqstIntegPrvd` Apex class.
    6. Confirm that the attribute value is FSC\_fsc\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
    7. Save and activate the definition.
7. Clone the Omniscript for the Request Loan Payoff Statement Service Process.
    1. From the App Launcher, find and select **Omniscripts**.
    2. Select **FSC/RequestLoanPayoffStatement**.
    3. Click **New Version**.
    4. Click **Activate Version**.
8. [Clone the Request Loan Payoff Statement orchestration](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_the_request_loan_payoff_statement_salesforce_flow.htm&type=5&language=en_US).
9. [Create an Apex Class for Request Loan Payoff Statement Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_apex_class_for_request_loan_payoff_statement_service_process.htm&type=5&language=en_US).
10. [Incorporate Your Company Logo in Request Loan Payoff Statement Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_request_loan_payoff_statement_service_process_communications.htm&type=5&language=en_US).
11. [Create a Request Loan Payoff Statement Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_request_loan_payoff_statement_service_process_from_a_template.htm&type=5&language=en_US).
    
    Make sure the API name of the service process is the same as the one used in the respective Omniscript's svcCatalogItemDefApiName element in the CreateCase Remote Action properties.
12. [Add Data Attributes for the Request Loan Payoff Statement Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_request_loan_payoff_statement_service_process.htm&type=5&language=en_US).
13. [Create a Request Loan Payoff Statement Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_request_loan_payoff_statement_action.htm&type=5&language=en_US).
14. Follow the task steps in [Add the Action to the Account Page for the Request Loan Payoff Statement Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_account_page_for_the_request_loan_payoff_statement_service_process.htm&type=5&language=en_US) to add your action to Action Launcher.
    1. For step 6, select the action you created in step 10 of this topic.
15. [Configure state and country picklists for Request Loan Payoff service process](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_configure.htm&type=5&language=en_US).
16. Enable field-level security for the Case Source field on the case object.
    1. In Setup click **Object Manager**.
    2. In the search box, enter and select Case.
    3. Click **Fields & Relationships**, search for and select **Case Source**.
    4. Click **Set Field-Level Security**.
    5. For the desired profiles, check the "Visible" checkbox to make the field visible or uncheck it to hide the field.
    6. Save your changes.
17. Add the Case Details component to the Case record page.
    1. Open any Case record, and from its Setup, click **Edit Page**.
    2. From the Components panel, drag and drop the Case Details component onto the page.
    3. Save your changes and activate the page.
18. Submit a Loan Payoff Statement Request.
    1. On the customer’s Person Account record page, in Action Launcher, select the action for requesting a Loan Payoff Statement.
    2. Select a loan account and the loan payoff date.
    3. Review the loan details, such as the principal, interest, fee, penalty, and total payoff amount.
    4. Select the mode of delivery for the Loan Payoff Statement.
    5. If you select Post as the mode of delivery, then select a shipping method and a shipping address.
    6. Review the details, and then submit the request.
        
        A case is created in Salesforce for the submitted loan payoff statement request.