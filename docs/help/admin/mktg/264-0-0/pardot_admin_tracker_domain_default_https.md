---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6f2449c702733d69cc0ed80593b222faef85e30cd6fe6c1725f2f0d4e2e0387
title: Change the Default Protocol for Tracker Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_tracker_domain_default_https.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_tracker_domain_default_https.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4492938f5c02a8451bf98beb9829bd3320b81688c0f1749e72e1f39c467b5f3
description: If your business unit was created before February 15, 2021, you can default tracker domains to use HTTP or HTTPS. We recommend securing all tracker domains by defaulting them to HTTPS. Business units created after February 15, 2021 default all tracker domains to HTTPS.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Change the Default Protocol for Tracker Domains

If your business unit was created before February 15, 2021, you can default tracker domains to use HTTP or HTTPS. We recommend securing all tracker domains by defaulting them to HTTPS. Business units created after February 15, 2021 default all tracker domains to HTTPS.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76180e31">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76180e31 ">To set a tracker domain to HTTPS:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76180e31 "><span>Account Engagement Administrator role</span></td>
          </tr>
        </tbody>
      </table>

To default a domain to HTTPS, first enable an SSL certificate for the tracker domain and set your company website to HTTPS. Resolve any mixed content in your marketing assets so that all external resources load over HTTPS.

1. Open the Domain Management page.
    - In Account Engagement, select **Admin** and then select **Domain Management**.
    - In the Lightning app, select **Account Engagement Settings** and then **Domain Management**.
2. Next to the domain you want to secure, click the ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png), and select **Default HTTPS** or **Default HTTP**.