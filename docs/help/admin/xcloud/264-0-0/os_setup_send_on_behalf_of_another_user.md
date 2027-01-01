---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: deb15338c358d05a803df8613082d3076cbd9fb19a58fe412b54a0570345fdec
title: Set Up Send on Behalf of Another User for Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_setup_send_on_behalf_of_another_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_setup_send_on_behalf_of_another_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ca1519119325de682e665c17a614d66215391bf65f5148f6411ffa00c338164
description: To send or sign DocuSign on behalf of another user, create a Send On Behalf field in the User object and assign the Send on Behalf named credential from that field in the user’s page. If you want multiple users to send or sign on behalf of another user, assign the named credential to each user. When you log in, Salesforce checks whether a Send On Behalf setup exists. If it doesn’t, Salesforce sends or signs DocuSign using the default admin user.
products:
  - Omnistudio
release: "264"
---
# Set Up Send on Behalf of Another User for Omniscripts

To send or sign DocuSign on behalf of another user, create a Send On Behalf field in the User object and assign the Send on Behalf named credential from that field in the user’s page. If you want multiple users to send or sign on behalf of another user, assign the named credential to each user. When you log in, Salesforce checks whether a Send On Behalf setup exists. If it doesn’t, Salesforce sends or signs DocuSign using the default admin user.

Before you begin: [Add Omni Interaction Configuration Settings for DocuSign](https://help.salesforce.com/s/articleView?id=xcloud.os_add_omni_interaction_configuration_settings_for_docusign_23704.htm&release=264.0.0&type=5 "Provide DocuSign authorization by adding two Omni Interaction Configuration entries for DocuSign.")

1. From the object management settings for users, go to **Fields & Relationships**.
2. Click **New**.
3. Enter a **Field Name** of DocuSignNamedCredential.
4. Enter a **Field Label**, for example DocuSign Named Credential.
5. Enter 255 as the **Length**, and click **Next**.
6. Save your changes.
7. From Setup, in the Quick Find box, enter Users, and then select **Users**.
8. Click **Edit** for your DocuSign user.
9. Under Additional Information, click **DocuSign Named Credential**, enter the name of the Send On Behalf user named credential that you created, and then save your changes.
10. Repeat steps 7–9 for each user that you want to set up to send emails or signatures as the Send On Behalf user.