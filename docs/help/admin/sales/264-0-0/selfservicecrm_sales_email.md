---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eba8b0ab747f34239d8e6523d640977b9f02fb17f5700702384956fb3cc19749
title: Email and Outreach Considerations for Salesforce Starter and Pro Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/selfservicecrm_sales_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.selfservicecrm_sales_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0450ecf6ac288f4513816e79e19bde70a28f8dfb30e5c2f41ac7d7286ffd5b2e
description: Respect your prospects’ and customers’ wishes when they request only specific forms of contact from your company. These requests can include being able to opt in or opt out of specific communication types, or requesting to receive no communications at all.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Email and Outreach Considerations for Salesforce Starter and Pro Suite

Respect your prospects’ and customers’ wishes when they request only specific forms of contact from your company. These requests can include being able to opt in or opt out of specific communication types, or requesting to receive no communications at all.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong> and <strong>Pro Suite</strong> Editions. Your edition determines the options you have.</td></tr></tbody></table>

Data protection and privacy regulations require you and your company to honor people’s requests about how you use their data and how you communicate with them. Regions and countries have specific regulations, such as:

- General Data Protection Regulation (GDPR), European Union
- California Consumer Privacy Act (CCPA), United States
- Canada’s Anti-Spam Law (CASL)

Familiarize yourself with the regulations for the regions you sell to, and follow that region’s local rules.

It’s your company’s responsibility to provide a consent management path for your prospects and customers. For example, your consent path can use Salesforce to include opt-in, opt-out, or unsubscribe information in email footers. Directions could instruct recipients to reply with their consent preferences or provide a link to an Unsubscribe page hosted on your company’s website. In Salesforce, use the Email Opt Out and Do Not Call fields on leads and contacts to indicate the preference. Leads and contacts with the Email Opt-Out option don’t receive emails when added to a list email.