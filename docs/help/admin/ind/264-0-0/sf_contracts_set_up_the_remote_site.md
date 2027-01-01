---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fba4cb716b34b33fda438200594a3c645dd8d76c0972029aae9224506268808
title: Set Up the Remote Site for Salesforce Contracts E-Signature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_set_up_the_remote_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_the_remote_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44e245619cd2f9d8c0d178a7804d3c2962e6b6d3a2e87ccb6cb491293587646c
description: To configure DocuSign to work with the Salesforce Contracts application, you must connect Salesforce to a DocuSign account. You set up the DocuSign remote site as one of the websites your Salesforce org can invoke.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up the Remote Site for Salesforce Contracts E-Signature

To configure DocuSign to work with the Salesforce Contracts application, you must connect Salesforce to a DocuSign account. You set up the DocuSign remote site as one of the websites your Salesforce org can invoke.

Attention Since DocuSign places a 15-minute minimum interval requirement between two successive calls, Salesforce strongly recommends that you maintain a separate DocuSign account for each org. Sharing a DocuSign account between orgs can cause DocuSign processing delays.

To set up the remote DocuSign site:

1. From **Setup**, in the **Quick Find** box, enter Remote Site Settings.
2. Click **Remote Site Settings**.
3. Click **New Remote Site**.
4. Enter these details:
    1. **Remote Site Name**: {Add a remote site name}
    2. **Remote Site URL**: Your company’s DocuSign URL. For example, https://www.docusign.net.
5. Save your changes.