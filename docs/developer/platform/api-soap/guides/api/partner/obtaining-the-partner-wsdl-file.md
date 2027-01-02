---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac559c91365021966f4acb89bb11f6a44415c759ba5318336689f2f561514caf
title: Obtaining the Partner WSDL File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/partner/obtaining-the-partner-wsdl-file.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/obtaining-the-partner-wsdl-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3c89a4cba21f7a3cb4b19aac6f7d389e5bd0bf0c5ad62f614014f1b1785faec
products:
  - Salesforce Platform
---

# Obtaining the Partner WSDL File

To use the partner WSDL, download a copy of the file using either of the following methods:

- Obtain it from your organization’s Salesforce administrator, or
- Generate from Setup in Salesforce (enter `API` in the `Quick Find` box, then select **API**) according to the instructions in [Step 2: Generate or Obtain the Web Service WSDL](https://developer.salesforce.com/docs/platform/api/quickstart/sforce-api-quickstart-steps-generate-wsdl.md).

While the enterprise WSDL file needs to be regenerated whenever custom fields or custom objects are added to an organization’s Salesforce information, the partner WSDL file remains the same regardless of underlying changes in the organization’s Salesforce data.
