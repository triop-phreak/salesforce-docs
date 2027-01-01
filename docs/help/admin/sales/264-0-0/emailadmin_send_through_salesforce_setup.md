---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16fbefcb36da54f5b28d837447c5886cf7a785202628cbd7241478b513ecbafb
title: Set Up Send Email Through Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_send_through_salesforce_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_send_through_salesforce_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a96d292f0807de037420eb8a6e2c034268400557d86326d23b34db5e6541f1e
description: Follow these steps for setting up Send through Salesforce, including details for companies that do and don’t own a domain.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Send Email Through Salesforce

Follow these steps for setting up Send through Salesforce, including details for companies that do and don’t own a domain.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions</td></tr></tbody></table>

## For Companies That Own a Domain (mycompany.com)

- Turn off “Enable compliance with standard email security mechanisms.”
- Turn off “Enable Sender ID compliance.”
- [Add Salesforce’s SPF record](https://help.salesforce.com/apex/HTViewSolution?id=000232181&language=en_US) to client’s domain DNS to indicate that Salesforce is an approved sender.
- [DomainKeys Identified Mail (DKIM) Keys](https://help.salesforce.com/s/articleView?id=sales.emailadmin_setup_dkim_key.htm&type=5&language=en_US) for better deliverability.

## For Companies That Don’t Own a Domain

If your company doesn’t own its email address domain, and the domain name ends in @gmail.com, @aol.com or @yahoo.com, register for a domain that your company controls. Use this new domain for all of your emails sent from Salesforce, because of the Domain-based Message Authentication, Reporting & Conformance (DMARC) policy at Gmail, AOL™, and Yahoo™. [Learn More](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Outbound-Emails-Impacted-by-Google-DMARC-Policy-Adoption&language=en_US)

- Turn on “Enable compliance with standard email security mechanisms.”
- Turn off “Enable Sender ID compliance.”
    
    We recommend enabling Sender ID compliance only if you have recipients using the Sender ID email authentication protocol, which isn’t widely used.