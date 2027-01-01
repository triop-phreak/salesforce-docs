---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 130cb7005bb7ca24623e603eaace05ed34ce77cc750446b295818a44b458e722
title: Enable OAuth 2.0 With Custom Settings In Omnistudio for Managed Packages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_custom_implementation_for_oath_2_0_for_docusign.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_custom_implementation_for_oath_2_0_for_docusign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9761beb9664361f1ca8bea5f381d79ec6e01b5241c28e1dc240a84d65699b51
description: For the managed package runtime, salesforce recommends the more secure OAuth 2.0 for DocuSign. We've introduced a custom implementation for you to switch from OAuth 1.0 to OAuth 2.0 authentication for Omniscripts using custom objects (OmniScript__c). If you’re setting up DocuSign for the first time, you don't need to change the custom settings. If OAuth 2.0 authentication isn’t loading or you’re still using OAuth 1.0, enable OAuth 2.0 with the custom settings.
products:
  - Omnistudio
release: "264"
---
# Enable OAuth 2.0 With Custom Settings In Omnistudio for Managed Packages (Managed Package)

For the managed package runtime, salesforce recommends the more secure OAuth 2.0 for DocuSign. We've introduced a custom implementation for you to switch from OAuth 1.0 to OAuth 2.0 authentication for Omniscripts using custom objects (OmniScript\_\_c). If you’re setting up DocuSign for the first time, you don't need to change the custom settings. If OAuth 2.0 authentication isn’t loading or you’re still using OAuth 1.0, enable OAuth 2.0 with the custom settings.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

In OAuth 2.0, the DocuSign Send On Behalf Of (SOBO) functionality is supported only through Named Credential. To send or sign DocuSign on behalf of another user, create a Send On Behalf field in the User object and assign the Send on Behalf named credential from that field in the user’s page. See [Setup Send on Behalf of Another User](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_send_on_behalf_of_another_user_vlocity.htm&type=5&language=en_US).

1. To change to OAuth 2.0, open **Setup**.
2. Go to **Custom Code** | **Custom Settings**.
3. For General Settings, click **Manage**.
4. Click **New**.
5. Enter the name as DocuSignAuth. The name and value fields are case-sensitive.
6. Enter the value as OAuth 2.0.
7. Save your changes.