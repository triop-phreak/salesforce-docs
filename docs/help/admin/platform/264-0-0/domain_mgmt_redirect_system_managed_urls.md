---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: add6f62bad4afa4aea2e84a0caac849dfba4387024c41db7b14a6c30944793a2
title: Redirect System-Managed Site URLs to Your Custom Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/domain_mgmt_redirect_system_managed_urls.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_redirect_system_managed_urls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4942fcd88a032f8af3a714d26b613c0aa6f924eaf4a63c85ca42346c4bbeb302
description: To reinforce your brand, redirect users that visit a system-managed .my.site.com or .my.salesforce-sites.com URL to the custom domain that serves that site’s content.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Redirect System-Managed Site URLs to Your Custom Domain

To reinforce your brand, redirect users that visit a system-managed .my.site.com or .my.salesforce-sites.com URL to the custom domain that serves that site’s content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: Salesforce Sites and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83826e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83826e84 ">To edit site settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83826e84 ">
              <p>Customize Application</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Create and Set Up Experiences </p>
            </td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_warning.png)

Warning If multiple custom domains serve this site, this feature isn’t recommended. The site option assumes that only one custom domain serves the site content. There’s no method to specify which custom domain to use for redirections.

1. If Salesforce Sites are enabled, from Setup, in the Quick Find box, enter Sites, and then select **Sites**.
    
    The Sites list at the bottom of the Salesforce Sites page includes both Salesforce Sites and Experience Cloud sites.
2. If only Experience Cloud sites are enabled, access the Force.com sites list.
    1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
    2. Click **Workspaces** next to the site name.
    3. Click **Administration** | **Pages** | **Go to Force.com**.
3. Click the site label.
4. On the Site Details page, click **Edit**.
5. Select **Redirect to custom domain**, and then save your changes.
    
    When users visit a system-managed site URL, they’re redirected to the equivalent URL on the custom domain.
    
    If no custom domain serves content from this site, this setting has no effect.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example

The custom domain www.example.com serves content for the Experience Cloud site mycompany.my.site.com. When this setting is enabled, users that visit https//mycompany.my.site.com/shop/store.html are redirected to https://www.example.com/shop/store.html.

#### See Also

- [Custom Domain Management](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_dom_detail.htm&release=264.0.0&type=5 "Keep your custom domain up to date with your business needs. Learn how to manage your domain during org migrations and certificate changes. Edit your domain’s configuration option, move to a different domain name, or enable HSTS preloading. And when you no longer need a custom domain, delete the domain and its custom URLs in Salesforce.")