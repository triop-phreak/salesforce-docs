---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da1260df52244f4570a708d98fb1e32b13abb538019590497c9534b6a014cecf
title: Send Presentations as Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_send_as_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_send_as_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c3cf343dcc4daf1a02b47732771cb4f85ef7788e7dd2dea2bbe2aa5e7c54258
description: Help your users improve engagement with healthcare professionals (HCPs) by sending presentations as secure links. Field users can select multiple presentations and embed links automatically into approved email templates, and HCPs can review presentations in a dedicated portal without downloading email attachments. Links reflect the latest version of the presentation and expire after a defined amount of time, so HCPs know they’re seeing the most up-to-date content. Rich engagement data—including pages viewed, time spent per page, and the HCP’s navigation path—helps you to optimize presentations for future interactions.
products:
  - Life Sciences
release: "264"
---
# Send Presentations as Links

Help your users improve engagement with healthcare professionals (HCPs) by sending presentations as secure links. Field users can select multiple presentations and embed links automatically into approved email templates, and HCPs can review presentations in a dedicated portal without downloading email attachments. Links reflect the latest version of the presentation and expire after a defined amount of time, so HCPs know they’re seeing the most up-to-date content. Rich engagement data—including pages viewed, time spent per page, and the HCP’s navigation path—helps you to optimize presentations for future interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Presentation File Size and Storage

Review file size limits and storage implications.

- Users can send presentation files of up to 1 GB as links.
- To optimize network speed and browser performance, send files that are 100 MB or smaller.
- Sending presentation links requires no additional storage because the links reference the latest version of the presentation in your org.

## Link Generation and Tracking

When field users email presentations to HCPs, the presentation links are generated automatically just before the email is sent. To generate unique links, Salesforce creates a presentation party access record for each presentation, account, and sharing event that includes:

- The email recipient
- The start and end dates for when the link is valid
- The link's unique access identifier token

When HCPs view presentations, Salesforce captures metrics for the account referenced in the Party field on the presentation party access record.

## Link Expiration

Links are valid only for the amount of time that you define, and recipients lose access to deactivated presentations automatically. By default, links expire after 7 days. If the HCP forwards the email or shares the link, the link expiration dates and visibility controls still apply.

1. **[Create an Experience Cloud Site for Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_experience_cloud_site.htm&release=264.0.0&type=5)**  
    Provide healthcare professionals (HCPs) with secure, token based access to a dedicated portal for reviewing presentations. When field users share presentations as email links, HCPs can view content in the presentation player without logging in or downloading attachments. In your Experience Cloud site, HCPs always see the latest version of the presentation content, and Life Sciences Cloud for Customer Engagement tracks presentation metrics and engagement data.
2. **[Configure Guest User Access for Your Presentation Site](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_grant_site_access.htm&release=264.0.0&type=5)**  
    Assign required permission sets so that healthcare professionals (HCPs) can open email links and view presentations in your Experience Cloud site without logging in.
3. **[Configure Email Templates and Presentation Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_configure_send_as_link.htm&release=264.0.0&type=5)**  
    Update the email templates that support sharing presentations with healthcare professionals (HCPs). Configure presentations and settings so that field users can share presentations as unique links in the email content. Together, these settings provide control over where presentation links appear and what presentations users can share.