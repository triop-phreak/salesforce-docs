---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f667f63f373c697b7207b05932e22b03f0937a33dd7100d59a5fdf6e2437c615
title: Add Domains Using TXT Records in Site.com
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_domains_migrating.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_domains_migrating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ef21760265bfb6eb901b49fb07f59cb8fe46e0f84299a08ff67e086056773c7
description: To publish a site to the Internet, you must first set its domain information. Add a domain name using a TXT record if you're reusing a domain name that's currently in use. For example, if you're migrating from an existing site to a new Site.com site, you can transition seamlessly to the new site when you're ready to go live. This method is suitable only for existing sites that use DNS A records.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Add Domains Using TXT Records in Site.com

To publish a site to the Internet, you must first set its domain information. Add a domain name using a TXT record if you're reusing a domain name that's currently in use. For example, if you're migrating from an existing site to a new Site.com site, you can transition seamlessly to the new site when you're ready to go live. This method is suitable only for existing sites that use DNS A records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>,
                and <strong>Unlimited</strong> Editions</p>
              <p style="margin-bottom:0;">Available (with limitations) in:
                <strong>Developer</strong> Edition
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159510e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159510e74 ">To manage domains and publish Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159510e74 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator role assigned at the
                site level</p>
            </td>

          </tr>
        </tbody>
      </table>

Each domain name in Site.com must be unique. Salesforce verifies your domain name when you add it to the site's list of domains, and again when you publish the site.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip It can take up to 48 hours for domain changes to become available on the Internet. However, you can reduce this time by lowering the time to live (TTL) value in the account management settings of your DNS provider. Because the current remaining time must expire before your new setting takes effect, you must update this value a few days before going live.

1. In the account management settings of your DNS provider, create a TXT record that contains your organization's ID. To find the ID, open Site.com Studio, click **Site Configuration** | **Domains** on the Overview tab, and copy the organization ID displayed there.
    
    Contact your DNS provider if you're unsure how to create a TXT record.
2. When your TXT record is available on the Internet, enter the domain name in the text box provided in the Domains view—for example, www.mycompany.com—and click **Add**.
3. Repeat for any additional domain names. For example, you want to include common misspellings of the domain name in case users make typing mistakes.
    
    You can add up to ten domain names.
4. [Publish](https://help.salesforce.com/s/articleView?id=platform.siteforce_publish.htm&release=264.0.0&type=5 "When you publish a site in Site.com, you make its pages and assets live on the Internet so site visitors can access them.") your Site.com site when it's ready. It isn’t yet live on the Internet.
5. To go live, in your DNS account management settings:
    1. Create a CNAME that meets the following criteria. CNAME records must include your domain name, your 18–character organization ID, and the suffix live.siteforce.com. For example, if your domain name is www.mycompany.com and your organization ID is 00dx00000000001aaa, then the CNAME must be www.mycompany.com.00dx00000000001aaa.live.siteforce.com. You can find the organization ID on the new domain page in Domain Management within Setup.
    2. Delete the old A record, and also the TXT record that you created in step 1.

#### See Also

- [Add Domains Using CNAME Records in Site.com](https://help.salesforce.com/s/articleView?id=platform.siteforce_domains.htm&release=264.0.0&type=5 "To publish a site to the Internet, you must first set its domain information. Add a domain name using a CNAME record if you're creating a domain name, or if you're adding a domain name that's currently not in use.")
- [Manage Domains in Site.com](https://help.salesforce.com/s/articleView?id=platform.siteforce_domains_map.htm&release=264.0.0&type=5 "Before you can publish your site to the Internet, you must set the site's domain information.")