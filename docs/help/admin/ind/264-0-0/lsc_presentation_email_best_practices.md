---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 079348f7049ffdcb160c225bd9a8014f98a938f7ca8a85636bb0e20676c09dec
title: Best Practices to Send Presentations in Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_email_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_email_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7bc3bd190036262e67990f31a091578943164dcc5312d0dd03e2ad1a62e6083
description: Follow this guidance when you create presentation source files to send in emails in Life Sciences Customer Engagement.
products:
  - Life Sciences
release: "264"
---
# Best Practices to Send Presentations in Emails

Follow this guidance when you create presentation source files to send in emails in Life Sciences Customer Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- In ZIP source files for presentations, also include a PDF file of the presentation. The PDF file is sent as the email attachment.
- To make the page or presentation file mandatory, add the `required__` prefix to the file name in the email template ZIP file. If the presentation is marked as required, users can’t deselect the attachment when they send an email that uses the template.
- When an admin user uploads a PDF or ZIP file, the files are uploaded to Salesforce. When the PDF is less than 3 MB, it’s attached to the presentation page record by default. For files that are larger than 3 MB, add the PDF file to the presentation page’s files manually.