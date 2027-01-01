---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b20efbe59e921fbb70afacc43ecf31bc55fda2f4c9075dddd7ed7238de9e329c
title: What Is My Domain?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/faq_domain_name_what.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.faq_domain_name_what.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dc9356c975ee0436eef9ec0c8a642b03e925b9fb296d47e41956b3972f43042
description: Showcase your company’s brand with your My Domain name. That My Domain name is used as your org-specific subdomain in Salesforce login and application URLs. For example, https://mycompany.my.salesforce.com and https://mycompany.my.site.com. Learn about the benefits of My Domain, including a custom login page and user login and authentication options.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# What Is My Domain?

Showcase your company’s brand with your My Domain name. That My Domain name is used as your org-specific subdomain in Salesforce login and application URLs. For example, https://mycompany.my.salesforce.com and https://mycompany.my.site.com. Learn about the benefits of My Domain, including a custom login page and user login and authentication options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

All orgs get a My Domain by default. If you don’t like your org’s My Domain name, you can change it.

In addition to https://login.salesforce.com, your users can log in to your Salesforce org with your My Domain login URL. This login URL uses a standard format, with your My Domain name as the subdomain. For example, the format for production org login URLs is `https://MyDomainName.my.salesforce.com`.

With My Domain, you can:

- Highlight your business identity with your unique domain URL.
- Brand your login page, and customize content on the right side of the page.
- Block or redirect page requests that don’t use your My Domain name.
- Work in multiple Salesforce orgs in the same browser at the same time.
- Set a custom login policy to determine how users are authenticated.
- Let users log in to Salesforce from the login page with a social account like Google or Facebook.
- Let users log in to your custom external web app with their Salesforce credentials.
- Preserve deep links such as `https://MyDomainName.my.salesforce.com/001/o` during future instance refreshes and org migrations.

With My Domain, Salesforce is enabled as the identity provider, but you can change identity providers. You can also increase security for your org by customizing your domain’s login policy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note My Domain URLs for Experience Cloud sites and Salesforce Sites use Salesforce domain suffixes such as my.site.com and salesforce-sites.com. To use a custom domain such as https://www.example.com to serve your org’s Experience Cloud sites and Salesforce Sites, see [Custom Domains](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&type=5&language=en_US).

#### See Also

- [My Domain Provisioning and Deployment](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_setup.htm&release=264.0.0&type=5 "Understand the provisioning and deployment process when you deploy a change to your org’s My Domain. Learn about how each step of the process impacts your user’s access to Salesforce and why it’s important to test these changes in a sandbox.")
- [Configure My Domain Settings](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_settings.htm&release=264.0.0&type=5 "Customize your login page with your brand and determine the user experience when they log into your Salesforce org via your My Domain.")