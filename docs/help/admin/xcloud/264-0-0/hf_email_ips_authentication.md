---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 229810e3612b5401542e1376a5d76042e8e828bac4caca3092519d5ff6637a03
title: Email IPs and Authentication for Hyperforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_email_ips_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_email_ips_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 068e3e12d9bc34fee678e3eb53e77aebfcce0ffa1683d1754df906a857e265f9
description: Prefer TLS, SPF, DKIM, and DMARC over an email IP allowlist. Salesforce sends mail from a growing set of addresses; blocking any of them can stop delivery to your users.
products:
  - Cross Cloud
release: "264"
---
# Email IPs and Authentication for Hyperforce

Prefer TLS, SPF, DKIM, and DMARC over an email IP allowlist. Salesforce sends mail from a growing set of addresses; blocking any of them can stop delivery to your users.

Government Cloud Plus uses a different email list — see [IP Addresses to Allow for Government Cloud Plus](https://help.salesforce.com/s/articleView?id=xcloud.hf_gov_cloud_plus_ips.htm&release=264.0.0&type=5 "Allow Government Cloud Plus inbound, email, and outbound API addresses by instance. The commercial Hyperforce JSON file does not apply. Prefer allowing required domains and using My Domain when you can.").

Addresses in this topic were last updated on September 9, 2026. Routing mail through AWS Direct Connect is covered separately.

## What We Recommend

Instead of allow lists, we recommend relying on standard email security protocols — [TLS, SPF, DKIM, and DMARC](https://help.salesforce.com/s/articleView?id=sales.emailadmin_email_security.htm&type=5&language=en_US). Salesforce supports everything you need in order to set up your mail to be safely sent from Salesforce and received by your organization's email services using these standards. For more information on deliverability settings for emails sent from Salesforce, see [Guidelines for Configuring Deliverability Settings for Emails Sent from Salesforce](https://help.salesforce.com/s/articleView?id=sf.emailadmin_deliverability.htm&type=5&language=en_US).

## Hyperforce Email Relay

Salesforce does not publish CIDR blocks for non-relayed Hyperforce mail. Those addresses change too often for an allowlist. Use TLS, SPF, DKIM, and DMARC instead. Most IP address ranges in this list are for Hyperforce on AWS. Rows for Hyperforce on Google Cloud include Google Cloud in the label. Allow only the IP address ranges for the Hyperforce substrate and country where your org is hosted.

Email Relay MTA addresses are reasonably static. They are listed by country. Last updated December 7, 2026.

| HYPERFORCE - Email Relay |
| --- |
| **ARE:** 3.29.163.192, 3.28.89.26, 3.29.83.219 |
| **AUS:** 13.54.43.20, 54.66.242.237, 54.206.164.56 |
| **BRA:** 54.94.139.189, 54.94.252.6, 54.207.210.244 |
| **CAN:** 3.96.71.110, 3.97.251.124, 3.98.73.96 |
| **CHE:** 16.62.45.212, 16.62.237.36, 16.62.27.47 |
| **DEU:** 3.66.248.99, 3.121.187.196, 18.185.207.145, 3.74.55.255, 3.127.181.81, 35.158.173.137 |
| **DEU Google Cloud:** 163.79.131.42, 163.79.131.43, 163.79.131.44 |
| **FRA:** 13.37.85.110, 13.37.87.115, 52.47.144.25 |
| **GBR:** 18.169.40.169, 3.8.26.178, 3.9.202.24 |
| **IDN:** 43.218.27.204, 108.136.69.223, 108.136.197.148 |
| **IND:** 13.234.164.158, 15.206.140.45, 15.206.118.168, 18.60.135.193, 18.61.128.49, 98.130.87.97 |
| **ISR:** 51.17.175.217, 51.17.203.231, 51.17.181.227 |
| **ITA:** 15.160.6.196, 18.102.119.4, 18.102.41.242 |
| **JPN:** 35.73.144.221, 52.193.67.178, 52.194.154.211, 15.168.205.205, 15.152.196.117, 13.208.86.10 |
| **KOR:** 3.34.85.232, 3.35.99.244, 43.200.99.171 |
| **SGP:** 13.213.98.186, 18.140.209.236, 18.142.6.141 |
| **SWE:** 13.48.79.243, 13.50.30.46, 16.170.197.45 |
| **USA:** 44.238.67.234, 52.88.39.26, 44.236.41.178, 44.234.243.86, 44.237.70.168, 54.148.13.220, 3.211.218.161, 52.201.77.107, 54.166.102.102, 100.21.3.223, 52.13.153.245, 52.13.32.219, 18.116.99.79, 18.223.105.148, 3.136.176.246, 35.174.74.221, 98.94.157.179, 44.193.55.198, 184.33.255.202, 184.32.11.37, 54.214.103.247, 155.226.136.88, 155.226.136.99, 155.226.136.102, 155.226.151.26, 155.226.151.38, 155.226.151.58, 155.226.137.139, 155.226.137.167, 155.226.137.155 |
| **USA Google Cloud:** 129.77.12.42, 129.77.12.43, 129.77.12.44, 129.77.13.42, 129.77.13.43, 129.77.13.44 |
| **ZAF:** 15.240.77.124, 13.245.174.76, 13.245.26.0 |

If you use SPF, see [Include Salesforce in Your SPF Record](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_spf_include_salesforce.htm&type=5&language=en_US).

## Securing Email Relay

Salesforce supports the ability for customers to relay mail through their own servers which in turn send the mail to the Internet rather than having the mail egress directly from Salesforce servers. There are many reasons customers may choose to do this — auditing requirements, internal policy or security requirements, and so on. This relay is a server to server relay (not client to server which uses auth SMTP). When a customer sets up relay, we typically suggest they do the following things to make sure that the relay is secure:

- Configure Salesforce relay to utilize TLS (optionally require TLS or require verify to verify the hostname on the receiver's certificate).
- Configure the receiving MTA to check the sender's certificate and domain name to make sure that it matches the certificate presented.
- Configure the receiving MTA to make sure that the sending domain is your email domain.
- Configure the receiving MTA to verify that there is an X-SFDC-LK header with your org ID in it.
- Set up DKIM signing in Salesforce.
- Configure the receiving MTA to verify that DKIM passes and that the domain it was signed for is your domain.
- Configure SMTP Auth (if it works with your MTA).
- Configure the receiving MTA to only allow mail sent from the Salesforce relay IPs (and any other IPs you expect mail from). You may not need this if you can use SMTP Auth or rely on DKIM — using allow lists is dynamic and needing manual maintenance and thus problematic. We don’t recommend doing this approach.

## Issues Receiving Email

If you are experiencing issues receiving email from Salesforce, check with your IT/Network department or the person managing your system to make sure that:

- Antivirus system is not blocking Salesforce emails (including how your rules and filters are set up)
- SPF, DKIM, and DMARC are properly configured
- Firewall is not blocking IPs
- Mail is arriving in the SPAM folder
- [Issues with TLS](https://help.salesforce.com/s/articleView?id=000326722&type=1&language=en_US) — Salesforce currently only supports TLS 1.2 for email encryption
- [Salesforce Mail Delivery: Supported TLS 1.2 Cipher Suites for Email Transfer Agent (MTA) Connections](https://help.salesforce.com/s/articleView?id=000383092&type=1&language=en_US)
- [Troubleshoot Delivery Problems for Salesforce Emails](https://help.salesforce.com/s/articleView?id=000386389&type=1&language=en_US)

**First-Party customers:** If your org is still hosted on Salesforce-managed, first-party (1P) infrastructure, see [Ensure You Can Receive Email From Salesforce](https://help.salesforce.com/s/articleView?id=000388992&type=1&language=en_US) for 1P MTA CIDR ranges. Your org is on first-party infrastructure if your instance name has a two-letter prefix, such as NA243. To find your instance name, see [View Instance Information for Your Salesforce Organization](https://help.salesforce.com/s/articleView?id=xcloud.hf_view_instance_information.htm&release=264.0.0&type=5 "Find your Salesforce instance name in Company Information or on the Salesforce Status site, and learn how to tell whether your instance is on Hyperforce.").