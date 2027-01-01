---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1b0f5d38ec9d1dafaf786a4ba888617529b0b437860c7c00a7dff83563a8c02
title: Configure the Data Warehouse IP Allowlist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_data_warehouse_ip_allowlist_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_data_warehouse_ip_allowlist_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d58d6c9cbefb11f8a2ef7d1391f8ff4850862d0c6ee97bb703b4a779e3607ba7
description: Use the Data Warehouse IP Allowlist to improve system security and help prevent unauthorized access to your Data Warehouse. Marketing Cloud Personalization permits connections only from the IP ranges on the Allowlist. If the Allowlist is empty, the Data Warehouse doesn’t accept connections from any IP address.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Configure the Data Warehouse IP Allowlist

Use the Data Warehouse IP Allowlist to improve system security and help prevent unauthorized access to your Data Warehouse. Marketing Cloud Personalization permits connections only from the IP ranges on the Allowlist. If the Allowlist is empty, the Data Warehouse doesn’t accept connections from any IP address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12395e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12395e38 ">To create an IP Allowlist:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12395e38 ">Administrator permissions</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note The Data Warehouse is available only for customers who have already purchased the Marketing Cloud Personalization - Data Warehouse add-on product.

Data Warehouse IP Allowlist rules apply to all datasets in an account. Marketing Cloud Personalization supports only IPv4 and IPv6 ranges in CIDR notation.

1. From the main navigation menu, select **Security** | **Manage Data Warehouse.**
2. Click the **Data Warehouse IP Allowlist** tab.
3. To add an IP address or range, click **Add IP Range**.
4. Enter an IPv4 or IPv6 range in CIDR notation.
    
    For example: IPv4 range: 54.161.29.212/24, IPv6 range: 2001:db8:1234::/48
5. Enter a short description for the IP range, such as “Office Network”.
6. Save the entry.

To delete an IP range, click the trash can icon.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_example.png)

Example

Specify a range of IP addresses that belongs to your office network. When someone attempts to log in from outside your network, Data Warehouse denies access to that person. An empty IP Allowlist blocks connections from all IP addresses.