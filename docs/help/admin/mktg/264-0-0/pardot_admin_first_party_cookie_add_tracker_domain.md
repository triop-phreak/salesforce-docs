---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8432a1fc3c122d610c04ad1f0b926a000f3f9a200f8e212aea23e6e690b7201a
title: Add a Tracker Domain in Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_first_party_cookie_add_tracker_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_first_party_cookie_add_tracker_domain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cf7c1e1375a60008651603a60d22ceeb9b186fe2ef9aa8f8954e2aba0a79149
description: Use a tracker domain in Account Engagement to rewrite links and vanity URLs for tracking. To set up a tracker domain, work with an IT partner or a hosting provider to edit CNAME records.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add a Tracker Domain in Account Engagement

Use a tracker domain in Account Engagement to rewrite links and vanity URLs for tracking. To set up a tracker domain, work with an IT partner or a hosting provider to edit CNAME records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34057e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34057e43 ">To manage domains in <span>Account Engagement</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34057e43 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

1. Open the Domain Management page.
    - In Account Engagement, select **Admin** and then select **Domain Management**.
    - In the Lightning app, select **Account Engagement Settings** and then **Domain Management**.
2. Click **Add Tracker Domain**.
3. Enter a tracking domain.
    
    If you use multiple tracker domains, make sure that each subdomain matches the root domain. For example, use go.siteA.com for the root domain siteA.com.
4. To allow Account Engagement form code to be used on web pages associated with the tracker domain, select **Allow iframed assets on this domain**.
    
    Allowing iframing only for specific domains is an added layer of security for your Account Engagement assets. You can control general iframing restrictions in your Business Unit Settings. See [Restrict or Limit Iframing for Account Engagement Assets](https://help.salesforce.com/s/articleView?id=mktg.mcae_admin_restrict_iframing.htm&type=5&language=en_US).
5. Select a default campaign.
6. Work with your IT team or hosting provider to set up a CNAME record for the subdomain you want to use. Set the record to point to go.pardot.com.
7. Work with your IT team or hosting provider to add validation keys to the DNS TXT record for your root domain.
    
    To download a validation file in TXT format, click **Tools**. You can also copy the validation key for the domain and add it to a TXT file that you create.
8. Wait for your DNS to propagate, which can take up to 24 hours.
9. From the Domain Management page, click the gear icon for your domain, and click **Validate**.

After you validate a domain, change the default protocol to HTTPS. Then, add the tracking code on your web pages.

Business units created after February 15, 2021 use HTTPS for tracker domains by default. If your business unit was created before February 15, 2021, enable SSL for individual tracker domains to secure them with HTTPS.

#### See Also

- [Manually Enable SSL for Tracker Domains](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_tracker_domain_ssl_enable.htm&release=264.0.0&type=5 "If your business unit was created before February 15, 2021, you can enable SSL for individual tracker domains to access content over HTTPS. Business units created after February 15, 2021 automatically enable SSL for all tracker domains.")