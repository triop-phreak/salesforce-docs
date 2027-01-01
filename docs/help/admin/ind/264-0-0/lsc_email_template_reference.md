---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2750fddd6035fca585c1c4aeccaf4dd7492d6796b0f7c0833a32a8d461ef502
title: Guidelines for Life Sciences Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_template_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da0482fbf963d14bad1d481a2f49042e9bf83b8ae972656650034248f849001b
description: Create predefined email templates with dynamic variables, rich text, content fragments, and advanced queries so that field users can send personalized emails to healthcare professionals (HCPs). In the email template ZIP file, include structured layouts, images, text, fragments, and attachments. Then, admins can upload the ZIP files to Life Sciences Customer Engagement and create email templates.
products:
  - Life Sciences
release: "264"
---
# Guidelines for Life Sciences Email Templates

Create predefined email templates with dynamic variables, rich text, content fragments, and advanced queries so that field users can send personalized emails to healthcare professionals (HCPs). In the email template ZIP file, include structured layouts, images, text, fragments, and attachments. Then, admins can upload the ZIP files to Life Sciences Customer Engagement and create email templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- **[Email Template ZIP Files](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_zip_files.htm&release=264.0.0&type=5)**  
    Create a ZIP file that contains email template data. In Life Sciences Customer Engagement, admins upload these ZIP files to create and share email templates with field users.
- **[Dynamic Capabilities for Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_dynamic_capabilities.htm&release=264.0.0&type=5)**  
    Life Sciences Customer Engagement uses a Mustache template processor to process and display dynamic content in email templates. Before a page loads, data is collected as a JSON string and fed into the Mustache template processor, which uses it to fill in the content placeholders in the email template. In the Send Email window, users see the populated email template.