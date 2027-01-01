---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7be3ece975732934d9ddcd84f374084aa0fe2d2ae095ca9fee1edd51413cae5c
title: IP Addresses to Allow for Government Cloud Plus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_gov_cloud_plus_ips.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_gov_cloud_plus_ips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 279345c6e81ba14a0fd6238cd63aad4627e8d815c666b16ec1e9a253d5015639
description: Allow Government Cloud Plus inbound, email, and outbound API addresses by instance. The commercial Hyperforce JSON file does not apply. Prefer allowing required domains and using My Domain when you can.
products:
  - Cross Cloud
release: "264"
---
# IP Addresses to Allow for Government Cloud Plus

Allow Government Cloud Plus inbound, email, and outbound API addresses by instance. The commercial Hyperforce JSON file does not apply. Prefer allowing required domains and using My Domain when you can.

Prefer [allowing the required domains](https://help.salesforce.com/s/articleView?id=sf.setup_domains.htm&type=5&language=en_US) and using [My Domain](https://help.salesforce.com/s/articleView?id=sf.domain_name_overview.htm&type=5&language=en_US) over an IP allowlist. Government Cloud Plus addresses can change. Use this list only when policy still requires an allowlist.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-hyperforce-264-0-0-production-enus/d8facb9f-0261-4c17-a617-c652c638029d/images/icon_note.png)

Note The IP ranges below don’t apply to customers using a .mil My Domain with Government Cloud Plus - Defense. To obtain our NIPRNet IP ranges, reference the Ports, Protocols, and Services Management (PPSM) file made available with our DoD compliance documentation via our Public Sector Compliance Documentation Portal: [Access Government Cloud Compliance Documentation](https://help.salesforce.com/s/articleView?id=ind.government_cloud_access_documentation.htm&type=5&language=en_US).

## How to Use This List

Newest addresses, including IPv6 subnets for OMB-21.07, appear in **bold**. All addresses can change at any time, without prior warning.

IP addresses are identified by associated instances. To identify your Government Cloud Plus instance, visit [View Instance Information for Your Salesforce Organization](https://help.salesforce.com/s/articleView?id=xcloud.hf_view_instance_information.htm&release=264.0.0&type=5 "Find your Salesforce instance name in Company Information or on the Salesforce Status site, and learn how to tell whether your instance is on Hyperforce.").

## Inbound IP Addresses

The IP addresses below enable general connections to Salesforce, including inbound API and Browser connections.

 
| Instance | Inbound IP Addresses |
| --- | --- |
| USA9002 | 18.253.163.201 18.254.64.73 18.254.158.140 |
| USA9002 - Custom Domain | 18.252.199.17 18.253.117.20 18.253.252.111 |
| USA9004s | 18.252.213.12 18.253.83.198 18.253.223.165 |
| USA9004s - Custom Domain | 18.254.86.53 18.254.208.143 18.254.242.45 |
| USA9006s | 18.252.128.210 18.252.168.93 18.253.209.151 |
| USA9006s - Custom Domain | 18.252.22.28 18.253.80.222 18.254.207.239 |
| USA9008 | 18.254.92.188 18.254.116.174 182.30.1.8 |
| USA9008 - Custom Domain | 18.252.155.114 18.253.118.54 182.30.19.218 |
| USA9010s | 18.252.138.213 18.254.112.65 18.254.154.92 |
| USA9010s - Custom Domain | 18.252.207.237 18.254.255.161 182.30.25.141 |
| USA9012s | 18.252.16.198 18.254.95.81 18.254.157.183 |
| USA9012s - Custom Domain | 18.252.243.65 18.253.155.234 18.254.81.182 |
| USA9014 | 18.253.97.243 18.253.156.83 18.254.252.205 |
| USA9014 - Custom Domain | 182.30.12.44 182.30.19.253 182.30.27.130 |
| USA9016s | 18.253.79.149 18.254.195.201 18.254.238.186 |
| USA9016s - Custom Domain | 18.254.60.169 18.254.66.102 18.254.111.125 |
| USA9018s | 18.252.190.9 18.252.225.41 18.254.70.57 |
| USA9018s - Custom Domain | 18.253.115.71 18.254.66.88 182.30.7.11 |
| USA9020 | 18.252.16.26 18.252.20.55 18.254.199.158 |
| USA9020 - Custom Domain | 18.252.90.129 18.254.215.169 182.30.36.72 |
| USA9022s | 18.252.172.171 18.253.224.225 18.254.124.200 |
| USA9022s - Custom Domain | 18.252.210.130 18.253.209.82 18.254.118.9 |
| USA9024s | 18.254.147.238 182.30.19.181 182.30.69.110 |
| USA9024s - Custom Domain | 18.254.254.249 182.30.14.164 182.30.70.21 |
| USA9026 | 182.30.4.254 182.30.124.35 18.253.195.139 |
| USA9026 - Custom Domain | 18.252.215.160 18.252.254.55 182.30.128.143 |
| **USA9028s** | **182.30.83.162 182.30.24.214 16.64.115.228** |

## IP Addresses Enabling Email Delivery

 
| Instance | IP Addresses Enabling Email Delivery |
| --- | --- |
| USA9002, USA9008, USA9014, USA9020, USA9026, USA9004s, USA9006s, USA9010s, USA9012s, USA9016s, USA9018s, USA9022s, USA9024s, **USA9028s** | 18.252.111.11 18.252.115.73 18.252.118.67 18.252.123.43 18.252.124.241 18.252.162.68 18.252.177.157 18.252.184.216 18.252.206.127 18.252.219.112 18.252.96.59 18.253.102.163 18.253.156.10 18.253.200.131 18.253.210.110 18.253.248.130 18.253.252.54 18.253.37.6 18.253.77.55 18.254.10.163 18.254.103.190 18.254.110.166 18.254.115.224 18.254.116.254 18.254.121.102 18.254.128.163 18.254.152.146 18.254.155.196 18.254.156.154 18.254.157.7 18.254.158.174 18.254.162.163 18.254.163.11 18.254.17.214 18.254.186.215 18.254.186.97 18.254.19.125 18.254.190.212 18.254.196.54 18.254.196.78 18.254.197.102 18.254.201.109 18.254.201.53 18.254.29.173 18.254.31.117 18.254.60.55 18.254.75.237 18.254.85.178 18.254.88.147 18.254.89.101 18.254.95.39 |

## Outbound API Calls from Salesforce

 
| Instance | Outbound API calls from Salesforce |
| --- | --- |
| USA9002, USA9008, USA9014, USA9020, USA9026, USA9004s, USA9006s, USA9010s, USA9012s, USA9016s, USA9018s, USA9022s, USA9024s, **USA9028s** | 18.252.112.160 18.252.114.180 18.252.170.226 18.253.34.110 18.253.242.236 18.254.32.123 |

## Sender Policy Framework (SPF)

Government Cloud Plus customers may choose to restrict authorization of Salesforce Commercial IP addresses and instead leverage Sender Policy Framework (SPF) records to validate the legitimacy of inbound traffic.

SPF is a simple email validation system designed to detect email spoofing. SPF provides a process to verify which providers can send emails on your behalf. It also aims to reduce spam and fraud by making it harder for anyone to hide their identity. For more on SPF at Salesforce, see [Sender Policy Framework and Salesforce SPF Records](https://help.salesforce.com/s/articleView?id=000382664&type=1&language=en_US) and [Include Salesforce in Your SPF Record](https://help.salesforce.com/s/articleView?id=sales.emailadmin_spf_include_salesforce.htm&type=5&language=en_US).

To enable SPF records for Government Cloud Plus, include the domain `_spfg.salesforce.com` in your SPF record when sending mail from the Salesforce application.

Sample SPF record: `v=spf1 mx include:_spfg.salesforce.com -all`