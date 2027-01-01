---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3c7820765e7c7ae508cb363d35515fa6fcf846b79cdd5783a316952b9b2fe71
title: Allowlist IP Ranges for Salesforce Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_ip_addresses_for_salesforce_managed_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_ip_addresses_for_salesforce_managed_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cacffed481ba875014908bbd67e1568e2bd0e90068601bb6b5b8cd90f92ecc1
description: View the addresses to allowlist for Salesforce managed packages when using them with Marketing Cloud Engagement and Marketing Cloud Connect.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Allowlist IP Ranges for Salesforce Managed Packages

View the addresses to allowlist for Salesforce managed packages when using them with Marketing Cloud Engagement and Marketing Cloud Connect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note We recommend using tenant-specific endpoints for all new managed package and Marketing Cloud Connect integrations. The addresses in this document apply only to existing customers who use legacy connections. Upgrade to your new endpoints as soon as possible.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Review the User Profile IP restrictions if you experience issues after adding the IP addresses to your allowlist.

## Notification and Identity Validation Emails

- S1 Instance: 207.67.38.45
- S4 Instance: 68.232.207.20
- S6 Instance: 207.67.38.45

## Engagement

- 52.202.243.196/32
- 54.146.5.111/32
- 34.239.32.249/32
- 3.7.40.253/32
- 13.127.242.165/32
- 3.111.207.196/32

## IP Allowlist Ranges

- 207.67.38.20
- 207.67.38.21
- 207.67.38.30 (xtinmta02-30.exacttarget.com)
- 207.67.38.40
- 207.67.38.41
- 207.67.38.42 (xtinmta06-42.exacttarget.com)
- 207.67.38.43
- 207.250.68.26 (xtinmta04-26.exacttarget.com)
- 207.250.68.36
- 66.231.85.170
- 66.231.85.201 (ai201.mta.exacttarget.com)
- 66.231.90.212 (ak212.mta.exacttarget.com)
- 64.132.92.251
- 64.132.92.253 (av253.mta.exacttarget.com)
- 64.132.92.254
- 66.231.93.28 (ap28.mta.exacttarget.com)
- 66.231.93.184
- 66.231.93.185
- 66.231.93.186

- 68.232.199.1 (bz1.mta.exacttarget.com)
- 68.232.192.104 (ar104.mta.exacttarget.com)
- 68.232.192.105 (ar105.mta.exacttarget.com)
- 68.232.192.106 (ar106.mta.exacttarget.com)
- 68.232.193.146 (as146.mta.exacttarget.com)
- 68.232.193.193 (as193.mta.exacttarget.com)
- 68.232.192.196 (ar196.mta.exacttarget.com)
- 68.232.192.198 (ar198.mta.exacttarget.com)

- 68.232.200.1
- 68.232.200.2
- 68.232.200.3

## Marketing Cloud Connect

Allowlist these Salesforce IP ranges for the Salesforce integration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">10.166.0.0</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">10.166.127.254</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">13.111.17.0</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">13.111.17.17</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">13.111.250.1</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">13.111.250.14</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">13.111.250.16</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">13.111.250.31</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">13.111.251.0</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">13.111.251.28</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">64.79.134.164</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">64.79.134.164</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">66.231.91.195</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">66.231.91.195</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">66.231.91.251</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">66.231.91.251</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">66.231.94.247</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">66.231.94.247</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">66.231.94.250</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">66.231.94.252</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">68.232.200.1</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">68.232.200.2</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">68.232.203.56</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">68.232.203.63</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">68.232.204.99</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">68.232.204.99</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">99.50.81.121</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">99.50.81.140</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">100.64.0.0</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">100.65.255.254</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">136.147.128.1</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">136.147.128.14</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">136.147.129.15</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">136.147.129.15</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">136.147.131.11</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">136.147.131.18</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">161.71.32.0</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">161.71.35.254</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">172.30.0.0</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">172.30.127.254</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">184.72.230.214</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">184.72.230.214</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">199.122.126.99</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">199.122.126.99</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">206.246.157.1</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">206.246.157.6</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">207.67.53.64</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">207.67.53.78</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">207.67.66.192</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">207.67.66.222</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">207.67.98.216</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">207.67.98.216</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">207.250.76.176</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">207.250.76.183</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">207.250.79.96</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">207.250.79.110</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">209.43.14.97</td><td class="slds-cell-wrap" style="vertical-align:top;">to</td><td class="slds-cell-wrap" style="vertical-align:top;">209.43.14.97</td></tr></tbody></table>