---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 791642c56c6d7a899117734b87a9bafa6e46d17d2b21ae82b22394e9ddc2785c
title: Hyperforce IP Ranges to Allow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_ip_ranges_to_allow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_ranges_to_allow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 750aac9a990f94627c491dadefc97d0dba8c7989df96f2ab73794ad1e46c6f4d
description: Download the published Hyperforce IP ranges, allow the full set for your provider, and watch for updates. Salesforce publishes new ranges at least 30 days before they carry traffic.
products:
  - Cross Cloud
release: "264"
---
# Hyperforce IP Ranges to Allow

Download the published Hyperforce IP ranges, allow the full set for your provider, and watch for updates. Salesforce publishes new ranges at least 30 days before they carry traffic.

If you maintain an IP allowlist, use the JSON file at [https://ip-ranges.salesforce.com/ip-ranges.json](https://ip-ranges.salesforce.com/ip-ranges.json). Prefer mutual TLS, Private Connect, or domain allowlisting when you can — see [Preferred Alternatives to IP Allowlisting](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_allowlisting_alternatives.htm&release=264.0.0&type=5 "Hyperforce runs on public cloud infrastructure, so IP addresses change often. Mutual TLS, Private Connect, and domain allowlisting stay valid when those addresses change.").

Outbound Apex callouts to a system you control often still need this allowlist. Those source addresses are not always registered in DNS under `*.salesforce.com`.

## Access the IP List

Hyperforce public IP ranges are available for download in JSON format at:

[https://ip-ranges.salesforce.com/ip-ranges.json](https://ip-ranges.salesforce.com/ip-ranges.json)

**_Allowlist the full published ranges for your respective regions rather than individual IP addresses._** This list currently contains the full set of IP addresses for outbound traffic originating from Hyperforce and going to third-party infrastructure, such as customers’ networks. It also includes IPs for inbound traffic to Hyperforce from external sources, including [Salesforce Edge](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network.htm&type=5&language=en_US) IPs. These addresses are for products built on the Salesforce platform, including Sales, Service, Industries, and Tableau Clouds, and for the MuleSoft Anypoint Platform. These addresses are not for email, and not for Marketing Cloud, Commerce Cloud, or Slack. IPs for other traffic patterns such as mail traffic may be included in this list in the future.

Some clouds and products publish IPs in separate articles. See Additional Resources.

Hyperforce is available primarily on AWS with IPv4, but there is also limited support for AWS with IPv6. Hyperforce is available on GCP in limited locations. Be sure to check the `provider` field in the JSON file and allow only the IP addresses that match your Hyperforce infrastructure provider. Also check the `ip_prefix` or `ipv6_prefix` field to find the ranges that match your supported IP version.

This information is subject to change. Check back quarterly for the addition of new IP ranges.

## Short-Term Edge IP Ranges

As of July 21, 2026, Salesforce relocated all Edge IPs into the Hyperforce Public IP ranges list at [https://ip-ranges.salesforce.com/ip-ranges.json](https://ip-ranges.salesforce.com/ip-ranges.json). If you previously allowlisted the short-term AWS IP ranges for Hyperforce Edge, you can now retire `141.163.216.224/28` and `141.163.214.224/28`. These IP ranges no longer need to be polled, allowed, or filtered.

## Lead Time for Updates

As Hyperforce evolves, Salesforce adds and modifies IP addresses in the JSON file at least 30 days before using the IPs.

## Maintain Your Allowlist

Update your allowlist promptly when there are changes to the Hyperforce IP address list.

The JSON file categorizes IPs by region and infrastructure provider. Customers are advised to allow all the IPs in the file. If you only allow the ranges in your country or region, you will block incoming traffic from users in other locations.

When Salesforce updates the IP list, we change the included publication date. To track changes, save successive versions of the JSON file locally, and compare the publication date of the current file with the one you previously saved.

## Receive Notifications for IP List Changes for Sales and Service Cloud

You can subscribe to notifications about IP address updates, so that you can proactively update your network firewall and security configurations. This notification is sent for changes to Sales, Service, and Industries Cloud IPs when IPs in the JSON file are added or changed. Notifications are not yet supported for Tableau Cloud IPs. We recommend that Tableau Cloud customers poll the IP list at least twice in each 30-day period to stay informed of IP changes.

1. Follow the instructions in [Subscribe to Trust Notifications](https://help.salesforce.com/s/articleView?id=sf.subscribe_to_trust_notifications.htm&type=5&language=en_US) to sign up for notifications for your instance. If you're unsure of your instance, see [View Instance Information for Your Salesforce Organization](https://help.salesforce.com/s/articleView?id=xcloud.hf_view_instance_information.htm&release=264.0.0&type=5 "Find your Salesforce instance name in Company Information or on the Salesforce Status site, and learn how to tell whether your instance is on Hyperforce.").
2. When selecting the services and events that you want to receive notifications about, find the **Core Service** row and select the **Maintenance** checkbox.
3. When the IP list changes for your instance, you receive notifications with the subject line “UPCOMING MAINTENANCE - External IP List Update - \[Your Region\] - Core Service.”
4. Within 30 days of receiving a notification, review the updated IP address list and make necessary adjustments to your network configurations, such as firewall rules and security policies.

## IP Geolocation

If you are experiencing problems resulting from incorrect IP geolocation data, contact [customer support](https://help.salesforce.com/s/articleView?id=000384365&type=1&language=en_US) with the IPs and geolocation database in question.

Salesforce's strong recommendation remains to use [preferred alternatives to IP allowlisting](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_allowlisting_alternatives.htm&release=264.0.0&type=5 "Hyperforce runs on public cloud infrastructure, so IP addresses change often. Mutual TLS, Private Connect, and domain allowlisting stay valid when those addresses change.") (mTLS, Private Connect, domain allowlisting) due to the dynamic nature of cloud IPs.

## Bring Your Own LLM and Open Connector IP Addresses

Salesforce uses these IP addresses to communicate with an LLM that you host yourself and configure in Einstein Studio or a service that implements the LLM Open Connector API specification.

With [Bring Your Own LLM (BYOLLM)](https://help.salesforce.com/s/articleView?id=sf.c360_a_ai_foundation_models.htm&type=5&language=en_US), you can use Einstein Studio to add a foundation model from a supported provider, configure your own instance of the model, and connect to the model using your own credentials. The [LLM Open Connector](https://opensource.salesforce.com/einstein-platform/open-connector) enables you to connect any language model to the Einstein AI Platform. If your security policy requires a strict network Access Control List (ACL), add these IP addresses to your allowlists.

In addition to the IPs below, allowlist the Hyperforce IP ranges listed at [https://ip-ranges.salesforce.com/ip-ranges.json](https://ip-ranges.salesforce.com/ip-ranges.json). Eventually, all IPs relevant to you will be relocated to that JSON file. Watch for future communication on when you can retire the AWS IP ranges shown in the table.

These IP addresses are likely to change over time. Periodically check this list to make sure that your allowlist is up to date.

  
| SF Instance Name | AWS Region | BYO Models and Open Connector IP Addresses |
| --- | --- | --- |
| prod0 | uswest2 | 100.20.8.47/32 |
| prod0 | uswest2 | 54.214.223.28/32 |
| prod0 | uswest2 | 44.227.245.234/32 |
| prod0 | uswest2 | 54.214.230.123/32 |
| prod0 | uswest2 | 35.81.97.53/32 |
| prod0 | uswest2 | 44.232.118.84/32 |
| prod1 | useast1 | 34.238.21.131/32 |
| prod1 | useast1 | 3.224.177.34/32 |
| prod1 | useast1 | 54.237.22.177/32 |
| prod1 | useast1 | 3.220.205.155/32 |
| prod1 | useast1 | 52.55.32.35/32 |
| prod1 | useast1 | 3.220.253.146/32 |
| prod1 | useast1 | 3.229.91.235/32 |
| prod1 | useast1 | 34.207.2.81/32 |
| prod1 | useast1 | 100.28.155.43/32 |
| prod1 | useast1 | 18.205.65.180/32 |
| prod1 | useast1 | 54.145.109.78/32 |
| prod1 | useast1 | 54.83.235.217/32 |
| prod2 | apsouth1 | 3.108.142.253/32 |
| prod2 | apsouth1 | 3.110.250.47/32 |
| prod2 | apsouth1 | 15.206.121.241/32 |
| prod2 | apsouth1 | 43.204.14.2/32 |
| prod2 | apsouth1 | 43.204.62.144/32 |
| prod2 | apsouth1 | 65.0.219.99/32 |
| prod2 | apsouth1 | 3.109.180.35/32 |
| prod2 | apsouth1 | 3.7.182.145/32 |
| prod2 | apsouth1 | 3.108.205.172/32 |
| prod2 | apsouth1 | 13.234.139.246/32 |
| prod2 | apsouth1 | 3.109.245.36/32 |
| prod2 | apsouth1 | 43.204.189.211/32 |
| prod3 | eucentral1 | 3.121.156.71/32 |
| prod3 | eucentral1 | 18.197.63.0/32 |
| prod3 | eucentral1 | 18.197.54.134/32 |
| prod3 | eucentral1 | 3.71.152.110/32 |
| prod3 | eucentral1 | 18.184.48.162/32 |
| prod3 | eucentral1 | 3.125.254.14/32 |
| prod3 | eucentral1 | 3.73.249.80/32 |
| prod3 | eucentral1 | 52.28.240.147/32 |
| prod3 | eucentral1 | 52.59.29.183/32 |
| prod3 | eucentral1 | 3.77.174.1/32 |
| prod3 | eucentral1 | 52.29.12.45/32 |
| prod3 | eucentral1 | 18.194.60.96/32 |
| prod4 | apsoutheast2 | 3.24.132.31/32 |
| prod4 | apsoutheast2 | 13.236.74.124/32 |
| prod4 | apsoutheast2 | 13.238.56.174/32 |
| prod4 | apsoutheast2 | 13.237.1.48/32 |
| prod4 | apsoutheast2 | 54.79.171.107/32 |
| prod4 | apsoutheast2 | 52.62.126.31/32 |
| prod5 | uswest2 | 34.208.5.10/32 |
| prod5 | uswest2 | 52.13.250.126/32 |
| prod5 | uswest2 | 54.188.79.241/32 |
| prod5 | uswest2 | 54.200.45.180/32 |
| prod5 | uswest2 | 52.34.45.63/32 |
| prod5 | uswest2 | 54.218.193.17/32 |
| prod5 | uswest2 | 52.41.34.212/32 |
| prod5 | uswest2 | 54.212.126.141/32 |
| prod5 | uswest2 | 52.39.154.254/32 |
| prod5 | uswest2 | 44.234.229.153/32 |
| prod5 | uswest2 | 54.188.164.118/32 |
| prod5 | uswest2 | 52.41.102.181/32 |
| prod8 | cacentral1 | 15.157.153.245/32 |
| prod8 | cacentral1 | 99.79.21.163/32 |
| prod8 | cacentral1 | 3.96.95.234/32 |
| prod8 | cacentral1 | 15.157.137.3/32 |
| prod8 | cacentral1 | 3.98.115.14/32 |
| prod8 | cacentral1 | 15.222.83.6/32 |
| prod9 | apnortheast1 | 54.248.34.19/32 |
| prod9 | apnortheast1 | 52.195.52.255/32 |
| prod9 | apnortheast1 | 52.197.2.243/32 |
| prod9 | apnortheast1 | 13.113.104.206/32 |
| prod9 | apnortheast1 | 54.178.73.144/32 |
| prod9 | apnortheast1 | 52.193.130.46/32 |
| prod10 | apsoutheast1 | 3.1.122.171/32 |
| prod10 | apsoutheast1 | 18.143.0.106/32 |
| prod10 | apsoutheast1 | 18.138.0.100/32 |
| prod10 | apsoutheast1 | 54.179.9.47/32 |
| prod10 | apsoutheast1 | 54.179.99.250/32 |
| prod10 | apsoutheast1 | 18.142.131.109/32 |
| prod11 | saeast1 | 52.67.202.131/32 |
| prod11 | saeast1 | 18.229.50.218/32 |
| prod11 | saeast1 | 18.229.130.141/32 |
| prod11 | saeast1 | 52.67.49.199/32 |
| prod11 | saeast1 | 52.67.0.81/32 |
| prod11 | saeast1 | 15.229.95.180/32 |
| prod12 | euwest3 | 13.36.150.253/32 |
| prod12 | euwest3 | 13.36.20.200/32 |
| prod12 | euwest3 | 52.47.65.168/32 |
| prod12 | euwest3 | 13.36.143.253/32 |
| prod12 | euwest3 | 35.180.224.212/32 |
| prod12 | euwest3 | 13.39.45.11/32 |
| prod13 | euwest2 | 13.43.148.33/32 |
| prod13 | euwest2 | 18.130.162.182/32 |
| prod13 | euwest2 | 18.170.84.175/32 |
| prod13 | euwest2 | 35.177.128.93/32 |
| prod13 | euwest2 | 18.171.121.22/32 |
| prod13 | euwest2 | 3.11.125.124/32 |
| prod14 | apnortheast2 | 52.79.165.197/32 |
| prod14 | apnortheast2 | 43.201.188.168/32 |
| prod14 | apnortheast2 | 15.165.132.221/32 |
| prod14 | apnortheast2 | 15.164.248.43/32 |
| prod14 | apnortheast2 | 13.125.137.153/32 |
| prod14 | apnortheast2 | 3.37.114.93/32 |
| prod15 | eucentral2 | 16.63.227.204/32 |
| prod15 | eucentral2 | 16.63.248.156/32 |
| prod15 | eucentral2 | 16.63.84.96/32 |
| prod15 | eucentral2 | 16.63.186.2/32 |
| prod15 | eucentral2 | 16.63.154.91/32 |
| prod15 | eucentral2 | 16.63.193.108/32 |
| prod16 | eunorth1 | 16.171.123.179/32 |
| prod16 | eunorth1 | 13.60.147.39/32 |
| prod16 | eunorth1 | 13.60.112.26/32 |
| prod16 | eunorth1 | 16.170.33.212/32 |
| prod16 | eunorth1 | 13.60.132.148/32 |
| prod16 | eunorth1 | 16.16.234.238/32 |
| prod17 | apsoutheast3 | 108.137.184.212/32 |
| prod17 | apsoutheast3 | 16.78.36.95/32 |
| prod17 | apsoutheast3 | 16.78.139.37/32 |
| prod17 | apsoutheast3 | 43.218.253.9/32 |
| prod17 | apsoutheast3 | 16.78.130.238/32 |
| prod17 | apsoutheast3 | 43.218.64.141/32 |
| prod18 | mecentral1 | 40.172.5.102/32 |
| prod18 | mecentral1 | 3.28.235.200/32 |
| prod18 | mecentral1 | 51.112.133.38/32 |
| prod18 | mecentral1 | 40.172.72.194/32 |
| prod18 | mecentral1 | 51.112.65.75/32 |
| prod18 | mecentral1 | 3.28.171.227/32 |
| prod19 | eusouth1 | 18.102.37.207/32 |
| prod19 | eusouth1 | 18.102.253.33/32 |
| prod19 | eusouth1 | 15.161.117.12/32 |
| prod19 | eusouth1 | 35.152.117.200/32 |
| prod19 | eusouth1 | 15.161.31.139/32 |
| prod19 | eusouth1 | 15.161.122.134/32 |
| prod20 | ilcentral1 | 51.17.149.232/32 |
| prod20 | ilcentral1 | 51.17.188.148/32 |
| prod20 | ilcentral1 | 51.17.143.61/32 |
| prod20 | ilcentral1 | 51.16.246.241/32 |
| prod20 | ilcentral1 | 51.16.194.202/32 |
| prod20 | ilcentral1 | 51.17.119.175/32 |
| prod21 | useast2 | 18.220.72.169/32 |
| prod21 | useast2 | 3.16.227.154/32 |
| prod21 | useast2 | 3.128.44.52/32 |
| prod21 | useast2 | 3.23.58.253/32 |
| prod21 | useast2 | 3.134.18.129/32 |
| prod21 | useast2 | 18.224.234.3/32 |
| prod21 | useast2 | 13.58.230.133/32 |
| prod21 | useast2 | 13.58.166.139/32 |
| prod21 | useast2 | 18.223.61.186/32 |
| prod21 | useast2 | 3.15.123.216/32 |
| prod21 | useast2 | 3.132.64.235/32 |
| prod21 | useast2 | 18.189.74.117/32 |
| prod22 | apnortheast3 | 15.168.196.99/32 |
| prod22 | apnortheast3 | 15.168.106.33/32 |
| prod22 | apnortheast3 | 13.208.57.88/32 |
| prod22 | apnortheast3 | 15.168.120.98/32 |
| prod22 | apnortheast3 | 15.168.146.194/32 |
| prod22 | apnortheast3 | 15.168.203.85/32 |
| prod24 | apsouth2 | 18.60.209.20/32 |
| prod24 | apsouth2 | 98.130.40.211/32 |
| prod24 | apsouth2 | 18.61.180.230/32 |
| prod24 | apsouth2 | 98.130.27.97/32 |
| prod24 | apsouth2 | 18.61.213.67/32 |
| prod24 | apsouth2 | 18.60.197.131/32 |

## Additional Resources

Some Salesforce products and services still publish their own IP ranges. Enable those ranges in addition to the Hyperforce JSON file. This list may not be exhaustive, so be sure to search for all of your specific products and services.

- **Government Cloud Plus:** [IP Addresses to Allow for Government Cloud Plus](https://help.salesforce.com/s/articleView?id=xcloud.hf_gov_cloud_plus_ips.htm&release=264.0.0&type=5 "Allow Government Cloud Plus inbound, email, and outbound API addresses by instance. The commercial Hyperforce JSON file does not apply. Prefer allowing required domains and using My Domain when you can.")
- **Einstein Activity Capture:** [Network Connection](https://help.salesforce.com/s/articleView?id=sales.aac_setup_allow_access.htm&type=5&language=en_US) in Einstein Activity Capture Security, [Einstein Activity Capture Security Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/sales_activity_capture_security.pdf), and [Salesforce Email Integration Security Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/sales_email_integration_security.pdf)
- **Email:** [Ensure that you can receive email from Salesforce](https://help.salesforce.com/s/articleView?id=000388992&type=1&language=en_US), and if you use SPF, [Include Salesforce in Your SPF Record](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_spf_include_salesforce.htm&type=5&language=en_US). Instead of allowlists, rely on standard email security protocols — TLS, SPF, DKIM, and DMARC. See [Email IPs and Authentication for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_email_ips_authentication.htm&release=264.0.0&type=5 "Prefer TLS, SPF, DKIM, and DMARC over an email IP allowlist. Salesforce sends mail from a growing set of addresses; blocking any of them can stop delivery to your users."). Email Relay MTA IPs are listed in that topic.
- **Tableau:** [Tableau Cloud - Keep Data Fresh](https://help.tableau.com/current/online/en-us/to_keep_data_fresh.htm#tableau-cloud-ip-addresses-for-data-provider-authorization)
- **Data 360:** [IP Addresses Used by Data 360 Services](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5&language=en_US)
- **MuleSoft:** [How to allowlist Anypoint Platform IP ranges](https://help.salesforce.com/s/articleView?id=001117041&type=1&language=en_US) and [CloudHub Networking Guide](https://docs.mulesoft.com/cloudhub/cloudhub-networking-guide)
- **Marketing Cloud:** For Marketing Cloud Engagement on Hyperforce, include [IP Address for Marketing Cloud Hyperforce 402 Instance](https://help.salesforce.com/s/articleView?id=001328500&type=1&language=en_US). For Marketing Cloud Engagement still on first-party infrastructure, use [IP Addresses for Inclusion on Allowlists in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_ip_addresses_for_inclusion.htm&type=5&language=en_US). Salesforce requires that all Marketing Cloud Engagement (MCE) customers use IP allowlisting in enforcement (blocking) mode: [Mandatory IP Allowlisting in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=005387198&type=1&language=en_US).
- **First-Party Core IPs:** [Salesforce Core Services - IP Addresses and Domains to Allow](https://help.salesforce.com/s/articleView?id=000384438&type=1&language=en_US) remains the first-party article.
- **Commerce Cloud (B2C):** [B2C Commerce Hyperforce Realm Move — Pre-Move Checklist, Move Timeline, and Post-Move Verification](https://help.salesforce.com/s/articleView?id=002888834&type=1&language=en_US). Outbound (egress) allowlist. Inbound uses an eCDN (Cloudflare) — no fixed published inbound IP list.