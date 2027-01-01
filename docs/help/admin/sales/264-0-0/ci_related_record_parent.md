---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0cd949a7419456155a91ab55c6d9db2db802724c0e7184a87dee72cefbe8039
title: Einstein Conversation Insights Related Record Matching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ci_related_record_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ci_related_record_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c83f5bc6dd9cc91e606058688449c038c92f2ddf097fc2763cdf1419ec86475
description: Einstein Conversation Insights (ECI) can match related records to voice and video calls automatically. This includes matching call records with related opportunities or accounts, and matching call participants with the right user, contact, or lead. These record connections are important for associating sales calls with corresponding deals, and ensuring that vital details remain accessible and context-specific.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Einstein Conversation Insights Related Record Matching

Einstein Conversation Insights (ECI) can match related records to voice and video calls automatically. This includes matching call records with related opportunities or accounts, and matching call participants with the right user, contact, or lead. These record connections are important for associating sales calls with corresponding deals, and ensuring that vital details remain accessible and context-specific.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

Salesforce admins can turn on the Related Record Matching feature if it's not already enabled. From Setup, enter Einstein Conversation Insights in the Quick Find box, then select **General Settings** and enable Related Record Matching.

Voice and video calls are matched at an overall record level using the Related Record field. Individual participants on calls are also matched to existing records based on meeting data.

Related Record Matching uses call participant details to match opportunities and accounts to calls. Closed opportunities and opportunities that haven’t been modified within two years aren’t included.

Linked records can display conversation data, including insights and call transcript snippets, from the activity timeline of related records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Call data also appears in the activity timeline separately for call participants, such as users, contacts, and leads. This applies even if these records are not listed in the call records’ Related Record field.

Salesforce attempts to populate the Related Record field when a call is first processed, though users with record access can manually update the field later. If no match is found initially, ECI attempts to find a match each day for 7 days after the call was created in the event that a new related record is found.

If no match is initially found for video call participants, ECI also attempts to find a match each day for 7 days after the call was created as well. This match is based on the email address and alias name of call participants.

The way records are matched is different for voice and video calls.

- **[Related Record Matching for Video Calls](https://help.salesforce.com/s/articleView?id=sales.ci_related_records.htm&release=264.0.0&type=5)**  
    With the Einstein Conversation Insights (ECI) Related Record Matching setting enabled, ECI uses participant details to link useful information between video calls and relevant records, typically an opportunity. Call participants are also matched based on call details.
- **[Related Record Matching for Voice Calls](https://help.salesforce.com/s/articleView?id=sales.ci_related_record_voice.htm&release=264.0.0&type=5)**  
    With the Einstein Conversation Insights (ECI) Related Record Matching setting enabled, ECI uses participant details to link useful information between voice calls and relevant records, typically an opportunity. Call participants are also matched based on phone numbers.
- **[Troubleshooting Record Matching for Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.ci_related_record_troubleshooting.htm&release=264.0.0&type=5)**  
    Check common issues as you troubleshoot record matching issues.