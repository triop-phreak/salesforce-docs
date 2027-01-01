---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6908694a1e320b2257b0d7b074b8c899d1f7a4ae659d16ba6e2f32f4bfad3ff3
title: Add Omni Interaction Configuration Settings for DocuSign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_omni_interaction_configuration_settings_for_docusign_23704.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_omni_interaction_configuration_settings_for_docusign_23704.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc74e7846c9f50f833724890431a4cfd36f4310be3cea7fd010efb2dff3d960a
description: Provide DocuSign authorization by adding two Omni Interaction Configuration entries for DocuSign.
products:
  - Omnistudio
release: "264"
---
# Add Omni Interaction Configuration Settings for DocuSign

Provide DocuSign authorization by adding two Omni Interaction Configuration entries for DocuSign.

Before you begin: [Create an OAuth 2.0 Named Credential to Connect to DocuSign](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_named_credential_for_docusign_23641.htm&release=264.0.0&type=5 "Add a Named Credential using authentication provider information to create a secure connection. Omniscripts and Integration Procedures use these credentials to connect with DocuSign. Create a named credential for the admin who manages templates and your DocuSign account. You can also create a Send on Behalf named credential to send or sign DocuSign forms on behalf of other users.")

1. From Setup, enter Omni Interaction Configuration in the Quick Find box, then select **Omni Interaction Configuration**.
2. Click **New**.
3. For Name and Label, enter DocuSignAccountId.
4. For Value, enter the API Account ID of your DocuSign Account. The API Account ID is present on DocuSign's Apps and Keys page.
5. Click **Save**.
6. Click **New**.
7. For Name and Label, enter DocuSignNamedCredential.
8. For Value, enter DocuSign.

What’s next: [Set Up Send on Behalf of Another User for Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_send_on_behalf_of_another_user.htm&release=264.0.0&type=5 "To send or sign DocuSign on behalf of another user, create a Send On Behalf field in the User object and assign the Send on Behalf named credential from that field in the user’s page. If you want multiple users to send or sign on behalf of another user, assign the named credential to each user. When you log in, Salesforce checks whether a Send On Behalf setup exists. If it doesn’t, Salesforce sends or signs DocuSign using the default admin user.").