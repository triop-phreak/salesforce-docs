---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1a488afdcf363d8166de3c838e875f599e8ff17312199ce82b5c19ca6d0514a
title: CNAME Records for Functional Subdomains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_cname_records_for_functional_subdomains.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_cname_records_for_functional_subdomains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45d620750d35e0c15a17971098c9fa1d7c02e066332dffd9e847012c055050ba
description: To route inbound email responses correctly, each functional subdomain must have a corresponding CNAME record in your DNS provider.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# CNAME Records for Functional Subdomains

To route inbound email responses correctly, each functional subdomain must have a corresponding CNAME record in your DNS provider.

A CNAME record creates an alias that points your subdomain to a Salesforce-managed inbound mail server.

For example, for `marketing.yourcompany.com`, you add these records to your DNS provider to route inbound email functions, such as replies, bounces, unsubscribes, and complaints.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note In the CNAME values, \[tenant\] represents the unique tenant identifier assigned to your Marketing Cloud account. Replace \[tenant\] with the value shown in your Authenticated Domains page.

   
| Purpose | Record Type | Name | Value |
| --- | --- | --- | --- |
| Reply | CNAME | `reply.marketing.yourcompany.com` | `reply.marketing.yourcompany.com.inbound.[tenant].mx.salesforce.com` |
| Bounce | CNAME | `bounce.marketing.yourcompany.com` | `bounce.marketing.yourcompany.com.inbound.[tenant].mx.salesforce.com` |
| Unsubscribe | CNAME | `leave.marketing.yourcompany.com` | `leave.marketing.yourcompany.com.inbound.[tenant].mx.salesforce.com` |

## Message Security

Email Service Providers (ESPs) or mailbox providers require authenticated email. Unified Messaging provides the DNS entries that you must implement SPF, DKIM, and DMARC. These standards work together to verify your sender identity, prevent spoofing, and improve deliverability.

## DKIM CNAME Records

DomainKeys Identified Mail (DKIM) lets ESPs or mailbox providers verify that your messages are authentic and aren't modified during delivery.

Here are Salesforce generated DKIM CNAME entries that you add to your DNS provider.

  
| record type | Name | Value |
| --- | --- | --- |
| CNAME | `s1-e360-[DKIM Key]._domainkey.marketing.yourcompany.com` | `s1-e360-[DKIM Key].marketing.yourcompany.com.dkim.[tenant].mx.salesforce.com` |
| CNAME | `s2-e360-[DKIM Key]._domainkey.marketing.yourcompany.com` | `s2-e360-[DKIM Key].marketing.yourcompany.com.dkim.[tenant].mx.salesforce.com` |
| CNAME | `s3-e360-[DKIM Key]._domainkey.marketing.yourcompany.com` | `s3-e360-[DKIM Key].marketing.yourcompany.com.dkim.[tenant].mx.salesforce.com` |

## DMARC Record

DMARC (Domain-based Message Authentication, Reporting & Conformance) tells ESPs or mailbox providers how to handle email that fails SPF or DKIM checks. Add the DMARC TXT record generated for your domain to your DNS provider.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note Applying a DMARC policy such as **p=reject** at your organizational (root) domain can affect all corporate email sent from that domain. Misconfigured DMARC policies can cause legitimate mail to fail. Review the configuration carefully and coordinate with your IT or network team before enforcing a DMARC policy on your root domain.

  
| record type | Name | Value |
| --- | --- | --- |
| TXT | `_dmarc` | `v=DMARC1; p=reject; adkim=r; aspf=r; pct=100;` |

#### See Also

- [Knowledge Article: Marketing Cloud Next Email Authenticated Domains Setup and DNS Tips](https://help.salesforce.com/s/articleView?id=001533984&type=1&language=en_US)