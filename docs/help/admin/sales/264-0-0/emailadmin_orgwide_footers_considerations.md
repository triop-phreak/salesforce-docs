---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2356d92bb03433172efd9911177d5b2267fd2c601856ba2826b52c9c03b32b7b
title: Considerations for Setting Up Organization-Wide Email Footers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_orgwide_footers_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_orgwide_footers_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3466e3d5d0d800b0449215a2018c50bdbef8e7adab0918dc5d8267622111f09c
description: Before creating organization-wide footers for users in your Salesforce org, review a few details, including information about encoding and defaults.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Setting Up Organization-Wide Email Footers

Before creating organization-wide footers for users in your Salesforce org, review a few details, including information about encoding and defaults.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

- Footers are text only. HTML tags aren't rendered.
- You can choose one default footer for single email and one for mass email or list email. These defaults are used when no footer matches an outgoing email's encoding.
- The maximum size of a footer is 32 KB.
- Encoding
    - In Lightning Experience, the footers are sent in the user’s encoding setting.
    - In Salesforce Classic, the Email encoding field lets you determine which emails the footer appears on. For each encoding, you can have one active single email footer and one active mass email footer.

#### See Also

- [Organization-Wide Email Footers](https://help.salesforce.com/s/articleView?id=sales.emailadmin_disclaimer.htm&release=264.0.0&type=5 "Let your users save time and apply common messaging to all emails sent from Salesforce by creating organization-wide email footers. You can create a separate email footer for each encoding and choose default email footers for single emails, mass email, and list email. In Lightning Experience, email sent via Gmail or Office 365 can contain an organization-wide email footer: you choose if it’s included.")
- [Set Up Organization-Wide Email Footers](https://help.salesforce.com/s/articleView?id=sales.emailadmin_orgwide_footers_manage.htm&release=264.0.0&type=5 "With organization-wide email footers, you can apply common messaging to all emails sent from Salesforce. In just a few clicks, you can create, edit, and deactivate footers, and set default footers.")