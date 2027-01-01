---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3219db689cda5834166a956d4450ec6e8f75421e94e05d132fc19618cd7fe94f
title: Update Email or Phone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_setup_service_processes_update_email_phone.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_setup_service_processes_update_email_phone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c626cd37b306950de34d48daae87135cab3cf58131b2a2e72078ec3f09e7837e
description: Keep your address information updated to ensure timely and accurate updates related to loans and leases.
products:
  - Automotive
release: "264"
---
# Update Email or Phone

Keep your address information updated to ensure timely and accurate updates related to loans and leases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133788e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133788e71 ">To set up and use the Address Update service process</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133788e71 ">Industries Service Process, Industry Service Excellence, OmniStudio, Document
              Checklist, Business Rules Engine</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_important.png)

Important The topics linked in this document explain how Service Processes work with Financial Services Cloud. But you can refer to the topics to follow the steps to create and customize the service processes with a few configurations specific to Automotive Cloud. Make sure to assign the user permissions specific to Automotive Cloud only.

1. Assign permissions to users.
    1. From Setup, in the Quick Find box, enter Users, and then click **Users**.
    2. Select a user.
    3. In Permission Set License Assignments, click **Edit Assignments**.
    4. Select the **Industries Service Process**, **Industry Service Excellence**, **Omnistudio**, **Document Checklist**, and **Vehicle And Asset Finance Foundation** permissions.
    5. Save your changes.
2. Follow the task steps in[Connect to MuleSoft and Create a Named Credential for the Update Email or Phone Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_mulesoft_for_update_email_or_phone.htm&type=5&language=en_US) with these changes.
    1. For step 1b in the above document, in Automotive Cloud Integrations, click **I accept the terms and conditions**.
    2. For step 1c in the above document, turn on **Automotive Cloud Integrations**.
3. Follow the task steps in [Create an Integration Definition for the Update Email or Phone Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definition_for_update_email_or_phone.htm&type=5&language=en_US).
4. [Clone and Activate the Omniscript for the Update Email or Phone Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_service_processes_address_update_clone_activate_omniscript.htm&type=5&language=en_US).
5. [Clone and Activate the Update Email or Phone Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_activate_update_email_or_phone_salesforce_flow.htm&type=5&language=en_US).
6. [Incorporate Your Company Logo in Update Email or Phone Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_company_logo_in_update_email_or_phone.htm&type=5&language=en_US).
7. [Create an Update Email or Phone Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_update_email_or_phone_serviceprocess_from_template.htm&type=5&language=en_US).
8. [Create an Update Email or Phone Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_update_email_or_phone_action.htm&type=5&language=en_US).
9. [Add the Action to the Person Account Page for the Update Email or Phone Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_action_launcher_for_update_email_or_phone.htm&type=5&language=en_US).
10. [Submit an Update Email or Phone Request](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_submit_update_email_or_phone_request.htm&type=5&language=en_US).