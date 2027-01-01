---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 695280fa1ffb8a1279985f56d954c4cfb4dd6b09aada51cb3a7eea48db6bf7be
title: Request Statement Copies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_setup_service_processes_rqst_statement_copies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_setup_service_processes_rqst_statement_copies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 438cb8b7dcdb82210fb1a3aeb4033ffb535c7cc5b7ec38f241d469776a3a38ac
description: Help customers request statement copies for their financial accounts. They can choose to receive their statement copies to a preferred address either via email or post.
products:
  - Automotive
release: "264"
---
# Request Statement Copies

Help customers request statement copies for their financial accounts. They can choose to receive their statement copies to a preferred address either via email or post.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26190e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e71 ">To assign permission sets to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e71 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e71 ">To turn on MuleSoft Integration, create integration definitions, clone the Omniscripts
              and flows:</td>

            <td class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d26190e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e71 ">To create service process:</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e71 ">To submit a request for Loan Payoff Statement:</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e71 ">To activate and deactivate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e71 ">Manage flow</td>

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
    4. Enter FSC\_RequestStatementCopies as the name and developer name of the definition.
    5. Find and select the `auto_fsc_common_service_processes.AssetFinStmtCopyRqstIntegPrvd` Apex class.
    6. Confirm that the attribute value is FSC\_fsc\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
    7. Save and activate the definition.
7. Clone the Omniscript for the Request Loan Payoff Statement Service Process.
    1. From the App Launcher, find and select **Omniscripts**.
    2. Select **FSC/RequestStatementCopies**.
    3. Click **New Version**.
    4. Click **Activate Version**.
8. [Clone and Activate the Request Statement Copies orchestration](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_request_statement_copies_salesforce_flow.htm&type=5&language=en_US).
9. [Incorporate Your Company Logo in Request Statement Copies Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_request_statement_copies_service_process_communications.htm&type=5&language=en_US).
10. [Create a Request Statement Copies Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_request_statement_copies_service_process_from_a_template.htm&type=5&language=en_US).
    
    Make sure the API name of the service process is the same as the one used in the respective Omniscript's svcCatalogItemDefApiName element in the CreateCase Remote Action properties.
11. [Add Data Attributes for the Request Statement Copies Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_request_statement_copies_service_process.htm&type=5&language=en_US).
12. [Create a Request Statement Copies Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_request_statement_copies_action.htm&type=5&language=en_US).
13. Follow the task steps in [Add the Action to the Person Account Page for the Request Statement Copies Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_person_account_page_for_the_request_statement_copies_service_process.htm&type=5&language=en_US) to add your action to Action Launcher.
14. Enable field-level security for the Case Source field on the case object.
    1. In Setup click **Object Manager**.
    2. In the search box, enter and select Case.
    3. Click **Fields & Relationships**, search for and select **Case Source**.
    4. Click **Set Field-Level Security**.
    5. For the desired profiles, check the "Visible" checkbox to make the field visible or uncheck it to hide the field.
    6. Save your changes.
15. Add the Case Details component to the Case record page.
    1. Open any Case record, and from its Setup, click **Edit Page**.
    2. From the Components panel, drag and drop the Case Details component onto the page.
    3. Save your changes and activate the page.
16. Submit a Request Statement Copies Request
    1. On the customer’s Person Account record page, in Action Launcher, select the action for requesting statement copies.
    2. Select a financial account.
    3. Select the duration for which the statement copy is needed.
    4. Select the mode of delivery to send the statement copy.
    5. If you’ve selected the mode of delivery as post, select a shipping method and a shipping address.
    6. Review the details of the statement copy request and submit the request.
        
        A case is created in Salesforce for the submitted statement copies request.