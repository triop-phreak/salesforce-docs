---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b3ff7127e0897e944f5654e5510b1f68eb0da14f469afbdffdc6a9abe1dfc9d
title: Manually Enable SSL for Tracker Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_tracker_domain_ssl_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_tracker_domain_ssl_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6c4996c0aa8bd2795fe6e827f404826be5d866d40b14ec4f126c8cbf092bacf
description: If your business unit was created before February 15, 2021, you can enable SSL for individual tracker domains to access content over HTTPS. Business units created after February 15, 2021 automatically enable SSL for all tracker domains.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Manually Enable SSL for Tracker Domains

If your business unit was created before February 15, 2021, you can enable SSL for individual tracker domains to access content over HTTPS. Business units created after February 15, 2021 automatically enable SSL for all tracker domains.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110866e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110866e38 ">To enable SSL for a tracker domain:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110866e38 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_important.png)

Important Make sure that all your assets and links use HTTPS. When a domain defaults to HTTPS and tries to serve unsecured content, visitors receive security warnings and the page doesn't render correctly.

Before you can secure a domain, it must be validated on the Domain Management page in Account Engagement.

1. Open the Domain Management page.
    - In Account Engagement, select **Admin** and then select **Domain Management**.
    - In the Lightning app, select **Account Engagement Settings** and then **Domain Management**.
2. Next to the domain you want to secure, click the gear icon, and then select **Enable SSL**.

The SSL certificate is typically ready within 15 minutes, as indicated by the SSL Status column. After the certificate is ready, you can set the domain to default to HTTPS.