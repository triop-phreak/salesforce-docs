---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 197e210167d28f9c9ac7ee00982013d8025bf996dc9bc287348145b52eeb5538
title: Add the DocuSign Login Page as a Trusted URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_the_docusign_login_page_as_a_trusted_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_the_docusign_login_page_as_a_trusted_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e974f4b7a71521d1afd142e0fea2b1c1eb51c55be61998d93e2b56b8da3dd97
description: DocuSign runs on an iFrame. To allow the content to show on Experience Cloud sites, add the DocuSign login page as a trusted URL and allow iFrame content.
products:
  - Omnistudio
release: "264"
---
# Add the DocuSign Login Page as a Trusted URL

DocuSign runs on an iFrame. To allow the content to show on Experience Cloud sites, add the DocuSign login page as a trusted URL and allow iFrame content.

To add the DocuSign login page as a trusted URL, perform these tasks.

1. From Setup, find and select **Trusted URLs**.
2. Click **New Trusted URL**.
3. Provide an API Name such as DocuSignAccount.
4. In the URL field, enter https://account-d.docusign.com.
5. Select the **Active** checkbox.
6. In the Content Security Policy (CSP) Settings section, select the **frame-src (iframe content)** checkbox. You may also select other checkboxes as per your business needs.
7. Save the trusted URL.