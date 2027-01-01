---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b6508705b8a579a2934fb6a3bf71f2730faabdc978df4427fa602e1596204e7
title: Dynamic Capabilities for Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_template_dynamic_capabilities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_dynamic_capabilities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7876067cb502509b3c82d6b2cf2032c472f7995c54256bb0393fc19c95ab89e
description: Life Sciences Customer Engagement uses a Mustache template processor to process and display dynamic content in email templates. Before a page loads, data is collected as a JSON string and fed into the Mustache template processor, which uses it to fill in the content placeholders in the email template. In the Send Email window, users see the populated email template.
products:
  - Life Sciences
release: "264"
---
# Dynamic Capabilities for Email Templates

Life Sciences Customer Engagement uses a Mustache template processor to process and display dynamic content in email templates. Before a page loads, data is collected as a JSON string and fed into the Mustache template processor, which uses it to fill in the content placeholders in the email template. In the Send Email window, users see the populated email template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- **[Supported Attributes in Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_attributes.htm&release=264.0.0&type=5)**  
    By using Mustache variables, you can access Life Sciences attributes dynamically from an email template.
- **[Supported Content in Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_supported_content.htm&release=264.0.0&type=5)**  
    Add additional content into email template HTML and ZIP files.
- **[JSON Structure for Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_json_structure.htm&release=264.0.0&type=5)**  
    Understand the hierarchy and structure of the JSON properties that are available to the Mustache template processor in Life Sciences Customer Engagement email templates.
- **[Querying Data in Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_queries.htm&release=264.0.0&type=5)**  
    Query Life Sciences Customer Engagement data in email templates and show results in emails.