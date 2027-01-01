---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a503d73c85b599560ae8b516ae4291d8ea7b23424248c1f9dc59fb5139dedd0e
title: "Optional: Set Up DocuSign Functionality for HINS Winter '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalset_up_docusign_functionality_for_hins_winter22_363593.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalset_up_docusign_functionality_for_hins_winter22_363593.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff7b2fcb0ea194ff7c2c2320ce060e3e9f1cbdb85d6f42cd61f254b209efc9fe
description: To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Set Up DocuSign Functionality for HINS Winter '22

To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign.

1. Create a user with a standard user profile.
    
    Complete this procedure to create a user with the standard user profile.
    
    1. From Setup, in the **Quick Find** box, enter Users.
    2. Click **Users**.
    3. Click **New User**, and enter the following:
        
        - First Name: User
        - Last Name: Standard
        - Alias: ustan
        - Email: Email specific to your company
        - Username: The username specific to your company.
        - Nickname: A name specific to your company.
        - Profile: Standard User
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
        
        Note
        
        Make sure the following check boxes aren’t selected:
        
        - Salesforce CRM Content User
        - Receive Salesforce CRM Content Email Alerts
        - Receive Salesforce CRM Content Alerts as Daily Digest
    4. Click **Save**.
    5. From Setup, click the **Object Manager** tab.
    6. Search for the User object, and click **User**.
    7. Click **User Page Layouts**.
    8. Click the dropdown arrow and choose **Edit** next to the **User Layout** name.
    9. In the User Layout fields section, click **DocuSign Email**.
    10. Drag and drop the DocuSign Email field into the Additional Information section.
    11. Click **Save**.
2. Assign a manager or standard user with DocuSign account.
    1. From Setup, in the **Quick Find** box, enter users.
    2. Click **Users**.
    3. Next to the standard user, click **Edit**.
    4. Scroll down to the Additional Information section, and In the **DocuSign Email** field, enter the DocuSign registered email.
    5. Click **Save**.
3. Assign standard user as the manager for the system administrator user.
    1. From Setup, in the Quick Find box, enter Users.
    2. Click **Users**.
    3. Click **Edit** next to the system administrator user.
    4. Scroll down to Approver Settings.
    5. In the Manager field, select the Standard user you created previously.
    6. Click **Save**.
4. Set up DocuSign remote site.
    
    Set up your company's DocuSign remote site.
    
    1. From Setup, in the Quick Find box, enter **Remote Site**.
    2. Click **Remote Site Settings**.
    3. Click **New Remote Site**.
    4. Enter the following:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16671e272">
                      <p style="margin-bottom:0;">Remote Site Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16671e277">
                      <p style="margin-bottom:0;">ContractRemoteSite</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Remote Site Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d16671e272 ">
                      <p style="margin-bottom:0;">Remote Site URL</p>
                    </td>
                    <td data-label="ContractRemoteSite" class="slds-cell-wrap" style="vertical-align:top;" headers="d16671e277 ">
                      <p style="margin-bottom:0;">Your company's DocuSign URL (Example: https://demo.docusign.net)</p>
                    </td>
                  </tr>
                </tbody>
              </table>
    5. Select the Active checkbox.
    6. Click **Save**.
5. Verify DocuSign Values for setup tab.
    
    You probably already have these values set up, but verify them using this procedure.
    
    1. Using the App launcher, open **Omnistudio DocuSign Setup**
    2. Click **Modify DocuSign Configuration**.
        
        Verify that the following fields are populated correctly, and add them if not.
        
        - Email: The DocuSign registered email that you used in the DocuSign Email field in the Standard User
        - Password: The password for the DocuSign user associated with the Standard User
        - Environment: Your company's DocuSign user environment
    3. Click **Log In** if you made changes.