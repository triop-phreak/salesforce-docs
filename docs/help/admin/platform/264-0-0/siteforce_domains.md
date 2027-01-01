---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d95f5b2ba74fd533cb08298af890368539f5775c8eda59f3bd3615adcf3e019c
title: Add Domains Using CNAME Records in Site.com
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 319fd8947a09f176ad131d9df92cedf773de6af9003f5ddf8584a8e6014a11a8
description: To publish a site to the Internet, you must first set its domain information. Add a domain name using a CNAME record if you're creating a domain name, or if you're adding a domain name that's currently not in use.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Add Domains Using CNAME Records in Site.com

To publish a site to the Internet, you must first set its domain information. Add a domain name using a CNAME record if you're creating a domain name, or if you're adding a domain name that's currently not in use.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d183149e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183149e74 ">To manage domains and publish Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183149e74 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator role assigned at the
                site level</p>
            </td>

          </tr>
        </tbody>
      </table>

If you don't already have a branded, custom Web address, such as www.mycompany.com, create one by registering through a domain name registrar.

Each domain name in Site.com must be unique. Salesforce verifies your domain name when you add it to the site's list of domains, and again when you publish the site.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip It can take up to 48 hours for domain changes to become available on the Internet. However, you can reduce this time by lowering the time to live (TTL) value in the account management settings of your DNS provider. Because the current remaining time must expire before your new setting takes effect, you must update this value a few days before going live.

You can also add a custom path to your domain name to create a custom URL. A custom URL consists of the domain and a custom path. The same path name can be used on more than one domain, but it can't be used more than one time within the same domain. When adding a domain, the / is required for the path. It indicates the root. You can add another custom name after the /, but you must at least use the / to indicate the root. For example, if the domain name is https://oursite.com and the path is /products, the site URL is https://oursite.com/products. If you added the custom URL to the root, the URL is https://oursite.com.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note You can also manage domains and paths in Setup using Domain Management.

1. In the account management settings of your DNS provider, create a CNAME record. CNAME records must include your domain name, your 18–character organization ID, and the suffix live.siteforce.com. For example, if your domain name is www.mycompany.com and your organization ID is 00dx00000000001aaa, then the CNAME must be www.mycompany.com.00dx00000000001aaa.live.siteforce.com. You can find the organization ID on the new domain page in Domain Management within Setup.
2. When your CNAME record is available on the Internet, open Site.com Studio and click **Site Configuration** | **Domains** on the Overview tab.
3. Enter the domain name in the text box provided—for example, www.mycompany.com.
4. Add an optional path name.
5. click **Add**.
6. Repeat for any additional domain names. For example, you want to include common misspellings of the domain name in case users make typing mistakes. You must create a corresponding unique CNAME record for each domain name. You can add up to ten domain names.
7. When you're ready to go live, [publish the site](https://help.salesforce.com/s/articleView?id=platform.siteforce_publish.htm&release=264.0.0&type=5 "When you publish a site in Site.com, you make its pages and assets live on the Internet so site visitors can access them.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

- If you have an MX record set up for your domain's mail service, the domain assigned to the MX record can't be the same as the domain you assign to your CNAME record. If you create a CNAME record using the same domain as your MX record, your mail service is disabled.
    
    For example, if you have mydomain.com assigned to your MX record, and you want to use it for your CNAME record, we recommend assigning www.mydomain.com to your CNAME record instead, and then working with your DNS provider to redirect mydomain.com to www.mydomain.com.
- When you update existing domain information, you must publish your changes for them to take effect. If you see a message that there are no changes to publish, first update a page in your site and then publish your changes.
- A records aren’t supported.

#### See Also

- [Add Domains Using TXT Records in Site.com](https://help.salesforce.com/s/articleView?id=platform.siteforce_domains_migrating.htm&release=264.0.0&type=5 "To publish a site to the Internet, you must first set its domain information. Add a domain name using a TXT record if you're reusing a domain name that's currently in use. For example, if you're migrating from an existing site to a new Site.com site, you can transition seamlessly to the new site when you're ready to go live. This method is suitable only for existing sites that use DNS A records.")
- [Manage Domains in Site.com](https://help.salesforce.com/s/articleView?id=platform.siteforce_domains_map.htm&release=264.0.0&type=5 "Before you can publish your site to the Internet, you must set the site's domain information.")