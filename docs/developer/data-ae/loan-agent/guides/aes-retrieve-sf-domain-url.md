---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb23c98c21eff792ed78223c384a757dee953f7efd62e059f01a8de3720c7701
title: Prerequisite 2 - Retrieve Your Salesforce Domain URL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-ae/loan-agent/guides/aes-retrieve-sf-domain-url.md
canonical_url: https://developer.salesforce.com/docs/ai/loan-agent/guide/aes-retrieve-sf-domain-url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8f809ac63c8433d8e85924d40c3458fef22deb123f56bee82e870bc5c9ce747
products:
  - Agentforce
---
# Prerequisite 2 - Retrieve Your Salesforce Domain URL

Get your Salesforce domain URL for API authentication and integration.

1. Go to **Setup**.
2. In the **Quick Find** search bar, find and select **My Domain**.
3. Go to **My Domain Details** on the top of the page.
4. Your **Current My Domain URL** is listed. Add `https://` to the beginning of the domain URL.

**tip:** **What a Complete URL Looks Like**

- Displayed: `yourcompany.my.salesforce.com`
- Complete URL: `https://yourcompany.my.salesforce.com`

5. Save this complete domain URL for subsequent configuration steps.

## Next Step

Now that you've completed the prerequisites, continue to [Step 1 - Create a Document AI Configuration](https://developer.salesforce.com/docs/ai/loan-agent/guide/aes-create-document-ai-schema-config.md), where you set up the Data 360 Document AI processor configuration for bank statement data extraction.
