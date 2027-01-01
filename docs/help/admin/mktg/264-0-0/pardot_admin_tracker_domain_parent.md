---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdee8604f64729973172fb61800cdd0b13d2639872c861dc6f60f8b0df14bf32
title: Visitor Tracking for Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_tracker_domain_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_tracker_domain_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 015fd022f996bf8d636d01e4533fda8cbcd09e881f50f95ab57c9901c993f12b
description: To collect activity data and give visitors a seamless experience, set up tracker domains and add Account Engagement tracking code to your web pages. When you create marketing assets, you can choose which tracker domain you want to use for vanity URLs and link rewriting.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Visitor Tracking for Account Engagement

To collect activity data and give visitors a seamless experience, set up tracker domains and add Account Engagement tracking code to your web pages. When you create marketing assets, you can choose which tracker domain you want to use for vanity URLs and link rewriting.

To protect consumers’ privacy, web browsers are moving away from supporting tracking visitor activity with third-party cookies. Account Engagement tracking uses first-party cookies by default in business units created after February 13, 2023. If your business unit was created before February 13, 2023, we recommend that you [upgrade to first-party tracking](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_first_party_cookie_enable.htm&language=en_US).

- **[Considerations for Visitor Tracking](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_tracker_domain_visitor_tracking.htm&release=264.0.0&type=5)**  
    When managing tracker domains and visitor tracking, keep these considerations in mind.
- **[Add a Tracker Domain in Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_first_party_cookie_add_tracker_domain.htm&release=264.0.0&type=5)**  
    Use a tracker domain in Account Engagement to rewrite links and vanity URLs for tracking. To set up a tracker domain, work with an IT partner or a hosting provider to edit CNAME records.
- **[Implement Tracking Code](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_first_party_tracking_implement_tracking_code.htm&release=264.0.0&type=5)**  
    Each Account Engagement campaign has its own unique tracking code. Add the code to a web page to track visitor and prospect activity. We recommend that you add the code to high-value pages only, such as landing pages or specific product listings. Don’t place the code on more general pages like the home page on your website.
- **[Enable or Disable HTTPS for Account Engagement Assets](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_force_https_redirect.htm&release=264.0.0&type=5)**  
    Browsers can request an SSL-enabled marketing asset over HTTP. To create a more secure browsing experience for your prospects, Account Engagement redirects these request to HTTPS for tracker domains that default to HTTPS. You can change this default behavior at any time.
- **[Secure Domains for HTTPS](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_tracker_domain_ssl_parent.htm&release=264.0.0&type=5)**  
    Secure Sockets Layer (SSL) is a standard security protocol for establishing a secure HTTPS connection. If your business unit was created before February 15, 2021, you can automatically secure new tracker domains with an SSL certificate. You can also enable SSL certificates manually for individual domains. Business units created after February 15, 2021 automatically create SSL certificates for all tracker domains and the behavior can’t be changed.
- **[Upgrade to First-Party Tracking](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_first_party_cookie_parent.htm&release=264.0.0&type=5)**  
    To protect consumers’ privacy, web browsers are moving away from supporting tracking visitor activity with third-party cookies. Instead, use first-party tracking to record prospect activity, ensure campaign attribution, and block traffic that doesn’t come from your domains. Business units created after February 13, 2023 use first-part tracking by default.
- **[Implement Tracking Code for Third-Party Cookies](https://help.salesforce.com/s/articleView?id=mktg.pardot_implement_tracking_code.htm&release=264.0.0&type=5)**  
    If you still use third-party tracking, you can copy the code and place it on your web pages. Use tracking code only on high-value web pages like a product listing or landing page.
- **[Retroactive First-Touch Tracking](https://help.salesforce.com/s/articleView?id=mktg.mcae_retroactive_first_touch_tracking.htm&release=264.0.0&type=5)**  
    To respect privacy concerns, tracking cookies aren’t added the first time a visitor clicks a custom redirect, social click, or email link. However, you can use retroactive tracking to capture first-touch attribution after the prospect consents. This option is enabled by default, but it can be disabled under Account Engagement Settings.

#### See Also

- [Create a Vanity URL for Assets](https://help.salesforce.com/s/articleView?id=mktg.pardot_content_vanity_url.htm&release=264.0.0&type=5 "You can assign a vanity URL on different marketing assets. Open a landing page, file, custom redirect, or email preference center page in Account Engagement to customize its vanity URL.")