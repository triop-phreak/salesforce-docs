---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf23f9f6b5c3c724170682a2d015cbcc4f98f05dbaa5c828a3482f2bf201bc66
title: Considerations and Limitations for Document Upload for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_disclosure_consent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_disclosure_consent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0c286d7dd383aa90aa24b3bab7650cd08fa563075400564ebedf378b9ed6910
description: There are certain points to consider when you set up document upload.
products:
  - Financial Services
release: "264"
---
# Considerations and Limitations for Document Upload for Digital Origination for Lending

There are certain points to consider when you set up document upload.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

These considerations and limitations are relevant to Digital Origination for Lending Financial Services Cloud sample data when you set up Lending following the steps in this guide or by using the GitHub sample data.

- Customize Salesforce Files settings and understand file sharing and visibility to get the most out of Files in your Experience Cloud site. [Limit files in your experience cloud sites](https://help.salesforce.com/s/articleView?id=experience.networks_enable_file_limits.htm&type=5&language=en_US).
- To provide more security, control the way some file types are handled during upload and download. [Configure file upload and download security settings](https://help.salesforce.com/s/articleView?id=experience.admin_files_type_security.htm&type=5&language=en_US).
- When sharing and viewing files, context matters. Experience Cloud site files are tied to the site context in which they’re created or uploaded, with a few exceptions. View [file visibilty and sharing in experience cloud sites](https://help.salesforce.com/s/articleView?id=experience.networks_files_visibility_and_sharing.htm&type=5&language=en_US).
- To apply file type restrictions to your Salesforce org, create an apex trigger on ContentVersion object similar to [restrict certain file extension from being uploaded to chatter](https://help.salesforce.com/s/articleView?id=000383955&type=1&language=en_US). Created the trigger on the ContentVersion object.