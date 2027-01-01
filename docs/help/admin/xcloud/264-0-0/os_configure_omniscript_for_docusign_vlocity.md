---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af04b8045519187c9104d0ef8fec75435670dcb6d6032045c284189454e0e2fe
title: Configure a Salesforce Org for DocuSign Integration (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_omniscript_for_docusign_vlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_omniscript_for_docusign_vlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b6fc481e14cb46c25e551a6595d72817233970fb592e33cc40489c0103ef0ee
description: For the managed package runtime, enable Omnistudio to use DocuSign templates by configuring authentication providers, named credentials, and Omni Interaction Configurations. You can also enable sending or signing DocuSign documents on behalf of other users.
products:
  - Omnistudio
release: "264"
---
# Configure a Salesforce Org for DocuSign Integration (Managed Package)

For the managed package runtime, enable Omnistudio to use DocuSign templates by configuring authentication providers, named credentials, and Omni Interaction Configurations. You can also enable sending or signing DocuSign documents on behalf of other users.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- **[Enable OAuth 2.0 With Custom Settings In Omnistudio for Managed Packages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_custom_implementation_for_oath_2_0_for_docusign.htm&release=264.0.0&type=5)**  
    For the managed package runtime, salesforce recommends the more secure OAuth 2.0 for DocuSign. We've introduced a custom implementation for you to switch from OAuth 1.0 to OAuth 2.0 authentication for Omniscripts using custom objects (OmniScript\_\_c). If you’re setting up DocuSign for the first time, you don't need to change the custom settings. If OAuth 2.0 authentication isn’t loading or you’re still using OAuth 1.0, enable OAuth 2.0 with the custom settings.
- **[Create an Authentication Provider to Connect to DocuSign (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_auth_provider_for_docusign_vlocity.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add an authentication provider for Salesforce to create a secure connection to your DocuSign account. Omnistudio uses these credentials to fetch document templates from DocuSign.
- **[Create an OAuth 2.0 Named Credential to Connect to DocuSign (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_named_credential_for_docusign_vlocity.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add a Named Credential using authentication provider information to create a secure connection. Omniscripts and Integration Procedures use these credentials to connect with DocuSign. Create a named credential for the admin who manages templates and your DocuSign account. You can also create a Send on Behalf named credential to send or sign DocuSign forms on behalf of other users.
- **[Link Your Salesforce Org to Your DocuSign Account (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_link_your_salesforce_org_to_your_docusign_account.htm&release=264.0.0&type=5)**  
    For the managed package runtime, configure the DocuSign Admin page and create a Remote Site Setting for DocuSign so you can retrieve the templates from your DocuSign account.
- **[Set Up Send on Behalf of Another User (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_send_on_behalf_of_another_user_vlocity.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to send or sign DocuSign on behalf of another user, create a Send On Behalf field in the User object and assign the Send on Behalf named credential from that field in the user’s page. If you want multiple users to send or sign on behalf of another user, assign the named credential to each user. When you log in, Salesforce checks whether a Send On Behalf setup exists. If it doesn’t, Salesforce sends or signs DocuSign using the default admin user.