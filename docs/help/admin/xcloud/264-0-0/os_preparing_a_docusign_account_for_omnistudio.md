---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b76c105fecb41d4aafc95038858bc6e45df81af94e067357cd4c082139c05f8d
title: Prepare a DocuSign Account for Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_preparing_a_docusign_account_for_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_preparing_a_docusign_account_for_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51b4012d8927b9bb62d67fb3bbd887bf8de6d6e2b752819cf42018b2c1ee8a99
description: Create a developer account in DocuSign and configure it for integration with Omnistudio.
products:
  - Omnistudio
release: "264"
---
# Prepare a DocuSign Account for Omnistudio

Create a developer account in DocuSign and configure it for integration with Omnistudio.

1. Create a standard [DocuSign](https://www.docusign.com/) account.
2. Go to **Apps and Keys** in the DocuSign **Settings** and click the link to create a developer account. See [Apps and Keys](https://support.docusign.com/guides/ndse-admin-guide-api-and-keys) in the DocuSign documentation.
    
    If you use the same login for both DocuSign accounts and you log out, log back into the developer account at [developer.docusign.com](https://developer.docusign.com). To go to the Home, Templates, and Settings pages, click your profile icon and select **My Apps & Keys**.
3. In Apps and Keys for the developer account, create a DocuSign application that uses **Authorization Code Grant** as the authentication type.
4. Add a **Secret Key** to your DocuSign application. See [Add Integration Keys](https://support.docusign.com/s/document-item?language=en_US&rsc_301&bundleId=pik1583277475390&topicId=lzz1583277395470.html&_LANG=enus) in the DocuSign documentation.
5. Copy the Account ID, Base URI, Integration Key, and Secret Key from the developer account. These items are required for Omnistudio integration.

What's Next: [Create an Authentication Provider to Connect to DocuSign](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_auth_provider_for_docusign_23564.htm&release=264.0.0&type=5 "Add an authentication provider for Salesforce to create a secure connection to your DocuSign account. Omnistudio uses these credentials to fetch document templates from DocuSign.")

After you've tested your Omniscripts and DocuSign templates, move your templates and app into a DocuSign production account. See [Download Templates](https://support.docusign.com/s/document-item?language=en_US&rsc_301=&bundleId=xry1643227563338&topicId=opp1578456626879.html&_LANG=enus), [Upload Templates](https://support.docusign.com/s/document-item?language=en_US&rsc_301=&bundleId=xry1643227563338&topicId=xoq1578456627577.html&_LANG=enus), and [Go-Live](https://developers.docusign.com/docs/esign-rest-api/go-live/) in the DocuSign documentation.