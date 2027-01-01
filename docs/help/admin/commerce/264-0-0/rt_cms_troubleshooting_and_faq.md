---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1f09e3ba1ed7798939c034039c2757035a05ad7f088ab277950eef853b37188
title: Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_troubleshooting_and_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_troubleshooting_and_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab217f66f2f4a461bb56f4e05c58f6636ed96cb85b73668f1948b2a77fc5cf66
description: Use the Azure AD sign-in logs to debug Point of Sale CMS user issues.
products:
  - Commerce
release: "264"
---
# Troubleshooting

Use the Azure AD sign-in logs to debug Point of Sale CMS user issues.

Many issues can be debugged in the Azure AD user section. To access the section:

1. Go to the user management section of Azure AD.
2. Select the **Sign-in Logs** option in the left navigation menu.
3. Select a row in the log output for any failures.

## Frequently Asked Questions (FAQs)

How do I resolve the warning message "These claims (email) require OpenID Connect Scopes to be configured through the API Permissions Page" after adding optional claims?

1. Select **API permissions** in the left menu.
2. Select the API / Permission name to update the permission.
3. Select the email checkbox.