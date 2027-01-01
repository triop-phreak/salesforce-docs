---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bd0468be7363abc67cfb619325fd516d1eabfbe83f3973cce8d6321574baf1c
title: "Optional: Set Up DocuSign Functionality for CME Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_optionalset_up_docusign_functionality_for_cme_spring22_106596.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_optionalset_up_docusign_functionality_for_cme_spring22_106596.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e8a6b1f6ffd1d4430d7506ffedf316899a91e6f874d79dcb0f9da8e8e9edc53
description: To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign functionality.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Optional: Set Up DocuSign Functionality for CME Spring '22

To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign functionality.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

CLM provides an Apex class called **ContractEnvelopeStatusScheduler** that you can schedule to poll DocuSign for statuses of envelopes submitted as part of the eSignature process. For details, see [Scheduling a DocuSign Job to Poll for Document Signed Status](https://help.salesforce.com/s/articleView?id=ind.v_contracts_scheduling_a_docusign_job_to_poll_for_document_signed_status.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

If you want to set up DocuSign functionality for documents generated from other standard objects (quote, opportunity, and order), see [Set Up Generic Documents For DocuSign eSignature](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_generic_documents_for_docusign_esignature_370946.htm&type=5&language=en_US) .

1. Create a user with a standard user profile.
    
    Complete this procedure to create a user with the standard user profile.
    
    - From Setup, in the **Quick Find** box, enter Users.
    - Click **Users**.
    - Click **New User**, and enter the following:
        
        First Name: User
        
        Last Name: Standard
        
        Alias: ustan
        
        Email: Email specific to your company
        
        Username: The username specific to your company.
        
        Nickname: A name specific to your company.
        
        Profile: Standard User
    - From Setup, click the **Object Manager** tab.
    - Search for the User object, and click **User**.
    - Click **User Page Layouts**.
    - Click the dropdown arrow and choose **Edit** next to the **User Layout** name.
    - In the User Layout fields section, click **DocuSign Email**.
    - Drag and drop the DocuSign Email field into the Additional Information section below.
    - Click **Save**.
2. Assign a manager or standard user with DocuSign account.
    
    - From Setup, in the **Quick Find** box, enter users.
    - Click **Users**.
    - Next to the standard user, click **Edit**.
    - Scroll down to the Additional Information section, and In the **DocuSign Email** field, enter the DocuSign registered email.
    - Click **Save**.
3. Assign standard user as the manager for the system administrator user.
    
    - From Setup, in the Quick Find box, enter Users.
    - Click **Users**.
    - Click **Edit** next to the system administrator user.
    - Scroll down to Approver Settings.
    - In the Manager field, select the Standard user you created previously.
    - Click **Save**.
4. Set up DocuSign remote site.
    
    Set up your company's DocuSign remote site.
    
    - From Setup, in the Quick Find box, enter **Remote Site**.
    - Click **Remote Site Settings**.
    - Click **New Remote Site**.
    - Enter the following:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50530e355">
                      <p style="margin-bottom:0;">Remote Site Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50530e361">
                      <p style="margin-bottom:0;">ContractRemoteSite</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Remote Site Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50530e355 ">
                      <p style="margin-bottom:0;">Remote Site URL</p>
                    </td>

                    <td data-label="ContractRemoteSite" class="slds-cell-wrap" style="vertical-align:top;" headers="d50530e361 ">
                      <p style="margin-bottom:0;">Your company's DocuSign URL (Example:
                        https://demo.docusign.net)</p>
                    </td>

                  </tr>
                </tbody>
              </table>
    - Select the Active checkbox.
    - Click **Save**.
5. Configure DocuSign values for setup tab.
    
    Configuring the DocuSign values steps are different for orgs depending on whether OmniStudio Permission is enabled or not in your org.
    
    - If OmniStudio Perm is off, go to [Optional: Configure DocuSign Values for Setup Tab from Vlocity DocuSign Setup for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__configure_docusign_values_for_setup_tab_from_vlocity_docusign_setup_for_cme_spring__22.htm&release=264.0.0&type=5 "If OmniStudio Perm is not enabled in your org, configure DocuSign values for setup tab from Vlocity DocuSign Setup.")
    - If OmniStudio Perm is enabled, go to [Optional: Set Up DocuSign Functionality for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_t_optionalset_up_docusign_functionality_for_cme_spring22_106596.htm&release=264.0.0&type=5 "To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign functionality.")