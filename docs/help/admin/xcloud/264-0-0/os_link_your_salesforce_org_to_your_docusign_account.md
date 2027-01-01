---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22fc09ded32988587eea78f73361b532072b043a725cbb105db16d400045c167
title: Link Your Salesforce Org to Your DocuSign Account (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_link_your_salesforce_org_to_your_docusign_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_link_your_salesforce_org_to_your_docusign_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85686eb8b0264467cd27034dca8307f05d11ae49d29259aa179ec68f707821ae
description: For the managed package runtime, configure the DocuSign Admin page and create a Remote Site Setting for DocuSign so you can retrieve the templates from your DocuSign account.
products:
  - Omnistudio
release: "264"
---
# Link Your Salesforce Org to Your DocuSign Account (Managed Package)

For the managed package runtime, configure the DocuSign Admin page and create a Remote Site Setting for DocuSign so you can retrieve the templates from your DocuSign account.

Before you begin:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

[Create an OAuth 2.0 Named Credential to Connect to DocuSign (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_named_credential_for_docusign_vlocity.htm&release=264.0.0&type=5 "For the managed package runtime, add a Named Credential using authentication provider information to create a secure connection. Omniscripts and Integration Procedures use these credentials to connect with DocuSign. Create a named credential for the admin who manages templates and your DocuSign account. You can also create a Send on Behalf named credential to send or sign DocuSign forms on behalf of other users.")

1. From the App Launcher, in the Search apps and items box, enter DocuSign, then click **Omnistudio DocuSign Setup**.
2. Click **Modify DocuSign Configuration**.
3. Enter the **Email** and **Password** of your DocuSign account.
4. For the **Environment**, select **Demo** or **Production**.
5. Click **Log In**.
6. In your Salesforce org, from Setup, enter Remote in the Quick Find box, then select **Remote Site Settings**.
7. Enter a **Remote Site Name.**
8. In the **Remote Site URL** field, enter the DocuSign URL, `https://demo.docusign.net`.
9. Click **Save**.

What’s next: [Set Up Send on Behalf of Another User (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_send_on_behalf_of_another_user_vlocity.htm&release=264.0.0&type=5 "For the managed package runtime, to send or sign DocuSign on behalf of another user, create a Send On Behalf field in the User object and assign the Send on Behalf named credential from that field in the user’s page. If you want multiple users to send or sign on behalf of another user, assign the named credential to each user. When you log in, Salesforce checks whether a Send On Behalf setup exists. If it doesn’t, Salesforce sends or signs DocuSign using the default admin user.").