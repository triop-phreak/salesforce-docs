---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bdc773fd70e17bd0c8bd4b5614e5561f06ea1f415ba854a6e680ccf293ccf68
title: List Email Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/limitations_email_list_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.limitations_email_list_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49e808f1910d1790bef2175a4dfe15f39587d9ccbcbc0edb4e611adca2ae27a3
description: See the limitations for sending list emails.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# List Email Limitations

See the limitations for sending list emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The following limitations apply to list emails.

- List emails can contain up to 32,000 characters for the body and 3,000 characters for the subject. These limits include visible characters and other characters in the email, including markup.
- The maximum size of email messages for email services is 35 MB and includes the email header, subject, body, and attachments. Because attachments are sent as links, a large attachment doesn’t cause an email message to exceed these limits. Email size can also vary due to things beyond user control, such as character set and transfer encoding of the parts of the email.
- You can manually select up to 200 contacts or leads from a contact or lead list view.
- An individual list email can’t have more than 50 recipients (in the CC or BCC fields) or attachments.
- You can add up to 10 list views in the Recipients field.
- List emails count against an org’s mass email daily send limit, which is typically 5,000 email recipients per day.
- In Developer Edition orgs and trial orgs, you can send to no more than 10 external email recipients per day using mass email and list email. This lower limit doesn’t apply if your org was created before the Winter ’12 release and already had mass email enabled with a higher limit. Additionally, you can send emails to a maximum of 50 recipient addresses per day.

#### See Also

- [Email Allocations per Edition](https://help.salesforce.com/s/articleView?id=sales.allocations_email_general.htm&release=264.0.0&type=5 "See the allocations for email and email templates per edition.")