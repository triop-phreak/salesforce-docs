---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f5276dbca6ffa4190141f9161e080a302462bd9c92d66d98e0c29e898c42f35
title: "Optional: Set Up DocuSign Functionality for Vlocity Government Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_optionalset_up_docusign_functionality_for_vlocity_government_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optionalset_up_docusign_functionality_for_vlocity_government_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bad04f89904017cb8c744efc6aa9329836a21605b2bf8a111ea0a4e7f33d8eea
description: To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Set Up DocuSign Functionality for Vlocity Government Winter '23 and Later Releases

To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign.

1. Create a user with a standard user profile.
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
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_tip.png)
        
        Tip
        
        Make sure the following check boxes are cleared:
        
        - Salesforce CRM Content User
        - Receive Salesforce CRM Content Email Alerts
        - Receive Salesforce CRM Content Alerts as Daily Digest
    4. Click **Save**.
    5. From Setup, click the **Object Manager** tab.
    6. Search for the User object, and click **User**.
    7. Click **User Page Layouts**.
    8. Click the dropdown arrow and choose **Edit** next to the **User Layout** name.
    9. In the User Layout fields section, click **DocuSign Email**
    10. Drag and drop the DocuSign Email field into the Additional Information section below.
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
4. Set up your company's DocuSign remote site.
    1. From Setup, in the Quick Find box, enter **Remote Site**.
    2. Click **Remote Site Settings**.
    3. Click **New Remote Site**.
    4. Enter the following:
        
        - Remote Site Name: Remote Site URL
        - ContractRemoteSite: Your company's DocuSign URL (Example: https://demo.docusign.net).
    5. Select the Active checkbox.
    6. Click **Save**.
5. Configure DocuSign values for setup tab.
    
    Configuring the DocuSign values steps are different for orgs depending on whether Omnistudio Permission is enabled or not in your org.
    
    - If Omnistudio Perm is off for Winter '23, 240.10 or earlier version, go to: [Optional: Configure DocuSign Values for Setup Tab from Omnistudio DocuSign Setup for Winter '23](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_optional__configure_docusign_values_for_setup_tab_from_vlocity_docusign_setup_for_cme_winter_23.htm&release=264.0.0&type=5 "If Omnistudio Perm is not enabled in your org for 240.10 or earlier versions, and configure DocuSign values for setup tab from Omnistudio DocuSign Setup.").
    - If Omnistudio Perm is off for Winter '23, 240.11 or later version, go to: ​[Configure OAuth 2.0 DocuSign Integration](https://help.salesforce.com/s/articleview?id=xcloud.os_configure_omniscript_for_docusign_vlocity.htm&type=5).​
    - If Omnistudio Perm is enabled, go to: [Optional: Configure DocuSign Values for Setup Tab using Named Credentials for Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_optional__configure_docusign_values_for_setup_tab_using_named_credentials_for_cme_winter_23.htm&release=264.0.0&type=5 "If Omnistudio Perm is enabled in your org, configure DocuSign values for setup tab using named credentials.").