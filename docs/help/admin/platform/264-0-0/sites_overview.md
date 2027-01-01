---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b41dae3a4090864701ffdd623084ddd3948d57a3bff1a0927f0e26c19660a8f2
title: Salesforce Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sites_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sites_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a60590262f9e76790ee0e3a4986a0fddd10d1951b3ad77e9705abaa89e0ce40f
description: Salesforce Sites enables you to create public websites and applications that are directly integrated with your Salesforce organization—without requiring users to log in with a username and password. You can publicly expose any information stored in your organization through a branded URL of your choice. And you can make the site's pages match the look and feel of your company’s brand.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Salesforce Sites

Salesforce Sites enables you to create public websites and applications that are directly integrated with your Salesforce organization—without requiring users to log in with a username and password. You can publicly expose any information stored in your organization through a branded URL of your choice. And you can make the site's pages match the look and feel of your company’s brand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Salesforce organizations contain valuable information about partners, solutions, products, users, ideas, and other business data. Some of this information would be useful to people outside your organization, but only users with the right access and permissions can view and use it. In the past, to make this data available to the general public, you had to set up a web server, create custom web pages (JSP, PHP, or other), and perform API integration between your site and your organization. Also, if you wanted to collect information using a web form, you had to program your pages to perform data validation.

With Salesforce Sites, you no longer have to do any of those things. Salesforce Sites enables you to create public websites and applications that are directly integrated with your Salesforce organization—without requiring users to log in with a username and password. You can publicly expose any information stored in your organization through a branded URL of your choice. You can also make the site's pages match the look and feel of your company's brand. Because sites are hosted on Lightning Platform servers, there are no data integration issues. And because sites are built on native Visualforce pages, data validation on collected information is performed automatically. You can also enable users to register for or log in to an associated portal seamlessly from your public site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Salesforce Sites is subject to these additional [Terms of Use](https://c1.sfdcstatic.com/content/dam/web/en_us/www/documents/legal/Agreements/product-specific-terms/forcedotcom-sites-tou.pdf).

The following examples illustrate a few ways that you can use sites:

- Create an ideas site—Use sites to host a public community forum for sharing and voting on ideas about your company, services, or products. Ideas websites can be made public using sites.
- Publish a support FAQ—Provide helpful information on a public website where customers can search for solutions to their issues.
- Create a store locator tool—Add a public tool to your portal that helps customers find stores in their area.
- Publish an employee directory—Add an employee directory to your company's intranet by creating a site restricted by IP range.
- Create a recruiting website—Post job openings to a public site and allow visitors to submit applications and resumes online.
- Publish a catalog of products—List all of your company's products on a public website, with model numbers, current prices, and product images pulled dynamically from your organization.

Because Salesforce Sites are served directly from the Salesforce organization, a site's availability is directly related to the organization's availability. During your organization's maintenance window for major releases, your sites are unavailable; users who try to access a site see a Lightning Platform-branded maintenance page or your custom [Service Not Available Page](https://help.salesforce.com/s/articleView?id=platform.sites_error_pages.htm&release=264.0.0&type=5 "Salesforce sites use Visualforce pages for site and error pages. Sample error pages use the SiteSamples static resource for their style sheet and images."). It's a good idea to inform your site users of the release maintenance windows and related sites unavailability in advance. You can view specific maintenance windows, listed by instance, at [trust.salesforce.com/trust/status/#maint](https://trust.salesforce.com/trust/status/#maint).

## The Salesforce Sites Domain

For each of your sites, you determine the URL of the site by establishing the site's domain name. You can choose one of the following domain options.

- Use your Salesforce Sites domain. With this option, your Salesforce Sites domain name is used for all the sites that you create. For example, your company could create one public site for partners, another for developers, and a third for support. If your company's Salesforce Sites domain is https://MyDomainName.my.salesforce-sites.com, those three sites can have the following URLs:
    
    - https://MyDomainName.my.salesforce-sites.com/partners
    - https://MyDomainName.my.salesforce-sites.com/developers
    - https://MyDomainName.my.salesforce-sites.com/support
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note The format of the secure URLs for your Salesforce Sites depends on the org type, edition, and whether partitioned domains are enabled. The subdomain in Developer edition orgs ends in \-dev-ed, and sandbox URLs contain the sandbox name and the word “sandbox”. Your org’s secure URL is displayed on the Login Settings page. The URL is case-sensitive. Here are the formats for the most common org types. For formats for other org types, such as demo orgs and Trailhead playgrounds, see [Partitioned Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains.htm&type=5&language=en_US) in Salesforce Help.
    
     
    | Organization Type | Secure URL |
    | --- | --- |
    | Developer Edition | MyDomainName\-dev-ed.develop.my.salesforce-sites.com |
    | Sandbox | MyDomainName\--SandboxName.sandbox.my.salesforce-sites.com |
    | Production | MyDomainName.my.salesforce-sites.com |
- After you set up your Salesforce Sites, you can serve your site content on a branded domain that you own, such as https://www.example.com.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note CNAME records must include your domain name, your 18–character organization ID, and the suffix live.siteforce.com. For example, if your domain name is www.mycompany.com and your organization ID is 00dx00000000001aaa, then the CNAME must be www.mycompany.com.00dx00000000001aaa.live.siteforce.com. You can find the organization ID on the new domain page in Domain Management within Setup.

- **[Manage Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_managing_sites.htm&release=264.0.0&type=5)**  
    Review the high-level steps to create and manage a Salesforce Site.
- **[Enable Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_creating_subdomain.htm&release=264.0.0&type=5)**  
    To use Salesforce Sites with or without a custom domain, you must first enable Salesforce Sites and register your Salesforce Sites domain. Your company's Salesforce Sites domain is used for all the sites that you create.
- **[Set Up Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_setup_overview.htm&release=264.0.0&type=5)**  
    Enable Salesforce Sites and create public websites and applications that are directly integrated with your Salesforce org—without requiring users to log in with a username and password.
- **[Configure Site Caching](https://help.salesforce.com/s/articleView?id=platform.sites_caching.htm&release=264.0.0&type=5)**  
    Caching your Salesforce Site pages, attachments, and static resources can improve page load times and site performance. It can also help you avoid reaching bandwidth and service request time limits.
- **[Use Workflow for Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_workflow.htm&release=264.0.0&type=5)**  
    With workflow for sites, you can create workflow rules that trigger email alerts when certain site-related criteria are met. For example, create a rule that sends your site administrator an email alert when bandwidth usage reaches 80% of the daily bandwidth limit or when a site's status changes from the active state.
- **[Track Your Salesforce Sites with Google Analytics](https://help.salesforce.com/s/articleView?id=platform.sites_analytics_tracking_code.htm&release=264.0.0&type=5)**  
    Salesforce Sites provides out-of-the-box integration with Google Analytics. To track the usage of your sites and site pages, use Google Analytics. You can track the number of visits, the number of page views, the average time spent on the site, and more.
- **[View Salesforce Sites History](https://help.salesforce.com/s/articleView?id=platform.sites_entity_history.htm&release=264.0.0&type=5)**  
    To review the changes made to your site, view the Site History related list.
- **[View 24-Hour Salesforce Sites Usage History](https://help.salesforce.com/s/articleView?id=platform.sites_usage_history.htm&release=264.0.0&type=5)**  
    You can avoid exceeding your site usage limits. Monitor the bandwidth and request time usage for each of your sites by viewing the usage data tracked on the 24-Hour Usage History related list.
- **[Report on Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_analytics.htm&release=264.0.0&type=5)**  
    To track your site activity and usage, take advantage of the Sites Usage Reporting managed package. To help you avoid reaching monthly and daily limits for individual sites and for your org, this package includes site usage reports. You can use those reports to you analyze your monthly page views, daily bandwidth, and daily service request time.
- **[Salesforce Sites Security](https://help.salesforce.com/s/articleView?id=platform.sites_security.htm&release=264.0.0&type=5)**  
    Review how the Sites and Domains settings related to secure connections affect what your users see when accessing your org.
- **[Salesforce Sites-Related Apex Methods and Expressions](https://help.salesforce.com/s/articleView?id=platform.sites_apex_methods_and_merge_fields.htm&release=264.0.0&type=5)**  
    Lightning Platform provides Apex methods and Salesforce Sites-related expressions to help execute flow and transaction control statements.
- **[Salesforce Sites Considerations](https://help.salesforce.com/s/articleView?id=platform.sites_considerations.htm&release=264.0.0&type=5)**  
    Before you create and use Salesforce Sites, review considerations around App Exchange packaging, access and authentication, and potential URL conflicts between sites.
- **[Salesforce Sites Usage and Billing](https://help.salesforce.com/s/articleView?id=platform.sites_limits.htm&release=264.0.0&type=5)**  
    Salesforce Sites usage is governed by monthly and daily allocations. Understanding these allocations is important to the success of your sites.
- **[Can I use the same domain name for my Salesforce Sites and my Experience Cloud Sites?](https://help.salesforce.com/s/articleView?id=platform.faq_sites_migrate_to_community_site.htm&release=264.0.0&type=5)**  
    With enhanced domains, your Salesforce org’s My Domain name is the subdomain for Salesforce Sites and Experience Cloud sites. If enhanced domains aren’t deployed in your org, you can’t use the same domain name for Salesforce Sites and Experience Cloud sites.

#### See Also

- [Set Up Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_setup_overview.htm&release=264.0.0&type=5 "Enable Salesforce Sites and create public websites and applications that are directly integrated with your Salesforce org—without requiring users to log in with a username and password.")
- [Manage Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_managing_sites.htm&release=264.0.0&type=5 "Review the high-level steps to create and manage a Salesforce Site.")
- [Salesforce Sites Usage and Billing](https://help.salesforce.com/s/articleView?id=platform.sites_limits.htm&release=264.0.0&type=5 "Salesforce Sites usage is governed by monthly and daily allocations. Understanding these allocations is important to the success of your sites.")