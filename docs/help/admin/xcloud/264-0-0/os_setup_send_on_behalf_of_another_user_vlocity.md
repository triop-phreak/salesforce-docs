---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f05654969eff4ff1f124701924153d514b13fd2f896955ab591ed7915bda0679
title: Set Up Send on Behalf of Another User (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_setup_send_on_behalf_of_another_user_vlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_setup_send_on_behalf_of_another_user_vlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51fea4ba0fb74ed63c0b301a9231a0f8b69463738f15ce3200d9ab43272cf46a
description: For the managed package runtime, to send or sign DocuSign on behalf of another user, create a Send On Behalf field in the User object and assign the Send on Behalf named credential from that field in the user’s page. If you want multiple users to send or sign on behalf of another user, assign the named credential to each user. When you log in, Salesforce checks whether a Send On Behalf setup exists. If it doesn’t, Salesforce sends or signs DocuSign using the default admin user.
products:
  - Omnistudio
release: "264"
---
# Set Up Send on Behalf of Another User (Managed Package)

For the managed package runtime, to send or sign DocuSign on behalf of another user, create a Send On Behalf field in the User object and assign the Send on Behalf named credential from that field in the user’s page. If you want multiple users to send or sign on behalf of another user, assign the named credential to each user. When you log in, Salesforce checks whether a Send On Behalf setup exists. If it doesn’t, Salesforce sends or signs DocuSign using the default admin user.

Before you begin:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

[Link Your Salesforce Org to Your DocuSign Account (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_link_your_salesforce_org_to_your_docusign_account.htm&release=264.0.0&type=5 "For the managed package runtime, configure the DocuSign Admin page and create a Remote Site Setting for DocuSign so you can retrieve the templates from your DocuSign account.")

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