---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 898b42fca5e8ddace7c562178536cf9ecc32edafdf542ad49107f8979b1a9938
title: "Optional: Set Up DocuSign Functionality for HINS Summer '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalset_up_docusign_functionality_for_hins_summer22_362364.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalset_up_docusign_functionality_for_hins_summer22_362364.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 030054227b516b9784e58dc5de7e017e48c401c61d78aba81c8a55c947b7eaac
description: To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Set Up DocuSign Functionality for HINS Summer '22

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
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133587e272">
                      <p style="margin-bottom:0;">Remote Site Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133587e277">
                      <p style="margin-bottom:0;">ContractRemoteSite</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Remote Site Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d133587e272 ">
                      <p style="margin-bottom:0;">Remote Site URL</p>
                    </td>
                    <td data-label="ContractRemoteSite" class="slds-cell-wrap" style="vertical-align:top;" headers="d133587e277 ">
                      <p style="margin-bottom:0;">Your company's DocuSign URL (Example: https://demo.docusign.net)</p>
                    </td>
                  </tr>
                </tbody>
              </table>
    5. Select the Active checkbox.
    6. Click **Save**.
5. Configure DocuSign values for setup tab.
    
    Configuring the DocuSign values steps are different for orgs depending on whether Omnistudio Permission is enabled or not in your org.
    
    - If Omnistudio Perm is off, go to [Optional: Configure DocuSign Values for Setup Tab from Omnistudio DocuSign Setup for CME Summer '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__configure_docusign_values_for_setup_tab_from_vlocity_docusign_setup_for_cme_summer__22.htm&release=264.0.0&type=5 "If Omnistudio Perm is not enabled in your org, configure DocuSign values for setup tab from Omnistudio DocuSign Setup.").
    - If Omnistudio Perm is enabled, go to [Optional: Configure DocuSign Values for Setup Tab using Named Credentials for HINS Summer '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__configure_docusign_values_for_setup_tab_using_named_credentials_for_hins_summer__22.htm&release=264.0.0&type=5 "If Omnistudio Perm is enabled in your org, configure DocuSign values for setup tab using named credentials.").