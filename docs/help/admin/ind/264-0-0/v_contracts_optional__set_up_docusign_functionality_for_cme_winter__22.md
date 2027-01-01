---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b746f30f81ffb0e9693689e8420f2c8df3397bb06b3651ea09650c0cdc0b3a27
title: "Optional: Set Up DocuSign Functionality for CME Winter '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optional__set_up_docusign_functionality_for_cme_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__set_up_docusign_functionality_for_cme_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf99158de493102979dc64ec66e1a85d34605a5b07855546e1e2d9909351d3eb
description: To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign functionality.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Set Up DocuSign Functionality for CME Winter '22

To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign functionality.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

CLM provides an Apex class called **ContractEnvelopeStatusScheduler** that you can schedule to poll DocuSign for statuses of envelopes submitted as part of the eSignature process. For details, see [Scheduling a DocuSign Job to Poll for Document Signed Status](https://help.salesforce.com/s/articleview?id=ind.v_contracts_scheduling_a_docusign_job_to_poll_for_document_signed_status.htm&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

If you want to set up DocuSign functionality for documents generated from other standard objects (quote, opportunity, and order), see [Set Up Generic Documents For DocuSign eSignature](https://help.salesforce.com/s/articleview?id=ind.v_contracts_set_up_generic_documents_for_docusign_esignature_370946.htm&type=5) .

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
    4. From Setup, click the **Object Manager** tab.
    5. Search for the User object, and click **User**.
    6. Click **User Page Layouts**.
    7. Click the dropdown arrow and choose **Edit** next to the **User Layout** name.
    8. In the User Layout fields section, click **DocuSign Email**
    9. Drag and drop the DocuSign Email field into the Additional Information section below.
    10. Click **Save**.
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
    1. From Setup, in the Quick Find box, enter **Remote Site**.
    2. Click **Remote Site Settings**.
    3. Click **New Remote Site**.
    4. Enter the following:
        
        - Remote Site Name: Remote Site URL
        - ContractRemoteSite: Your company's DocuSign URL (Example: https://demo.docusign.net).
    5. Select the Active checkbox.
    6. Click **Save**.
5. Verify DocuSign Values for setup tab.
    
    You probably already have these values set up, but verify them using this procedure.
    
    1. Using the App launcher, open **Omnistudio DocuSign Setup**.
    2. Click **Modify DocuSign Configuration**.
    3. Verify that the following fields are populated correctly, and add them if not.
        
        - **Email**: The DocuSign registered email that you used in the DocuSign Email field in the Standard User
        - **Password**: The password for the DocuSign user associated with the Standard User
        - **Environment**: Your company's DocuSign user environment
    4. Click **Log In** if you made changes.