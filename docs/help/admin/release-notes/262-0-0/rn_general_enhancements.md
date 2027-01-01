---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b564dda983564959f418b02399e79b9ffd82900a4acb0cfca4ac6ed377f054c
title: General Enhancements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_general_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_enhancements.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a708e7c3dd7e1cb057281d50e88e3fdd67d7191b786c71f1361753e1ffc4e71
description: Summer ’26 gives you more reasons to love Lightning Experience.
products:
  - Cross Cloud
release: "262"
---
# General Enhancements

Summer ’26 gives you more reasons to love Lightning Experience.

- **[Turn Every Search into Action with Agentforce Coworker (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_coworker_ga.htm&release=262.0.0&type=5)**  
    Agentforce Coworker is generally available starting in August 2026. Your autonomous AI teammate immediately knows your business, is connected to Salesforce CRM, and can connect to Slack and Data 360 objects - all while maintaining your existing governance, permission-based access, and data classification. Agentforce Coworker also acts on your behalf by orchestrating agents, completing complex tasks, and driving work forward from wherever you work.
- **[Rotate Your Certificates More Frequently](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_certificate_lifespans.htm&release=262.0.0&type=5)**  
    If you use features that rely on certificates, update the related certificates more frequently. An industry-wide change decreases the maximum allowed Transport Layer Security (TLS) certificate lifespan over the next 3 years. As of March 15, 2026, the maximum lifespan for new certificates is 200 days. Also, Salesforce plans to stop public certificate rotation announcements on July 6, 2026.
- **[Validate Domain Information More Often](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_domain_validation_periods.htm&release=262.0.0&type=5)**  
    If you use features that rely on certificates, prepare to perform Domain Control Validation (DCV) more often. An upcoming industry-wide change decreases the maximum domain validation reuse period of time for Transport Layer Security (TLS) certificates over the next 3 years. As of March 15, 2026, the maximum period for domain validation reuse for new certificates is 200 days.
- **[Update Your mTLS Certificates](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_mtls_certs.htm&release=262.0.0&type=5)**  
    If you use publicly trusted certificates for mTLS (Mutual Transport Layer Security) and the Public Root CA (Certificate Authority) is in the Chrome Trusted Root List, transition to separate certificate hierarchies. Google Chrome is enforcing policy changes that limit the use of those certificates to only TLS (Transport Layer Security) server authentication.
- **[Turn Every Search into Action with Agentforce Coworker (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_coworker_beta.htm&release=262.0.0&type=5)**  
    Agentforce Coworker is your autonomous AI teammate that immediately knows your business. It’s connected to Salesforce CRM and can connect to Slack and Data 360 objects, while maintaining your existing governance, permission-based access, and data classification. Agentforce Coworker also acts on your behalf by orchestrating agents, completing complex tasks, and driving work forward from wherever you work.
- **[Get Ready for IPv6](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_ipv6_ready.htm&release=262.0.0&type=5)**  
    To help mitigate the IP address scarcity of IPv4, Salesforce is working behind the scenes to support IPv6. If you use IP allowlists to restrict network traffic or access to Salesforce, prepare for this change. Use a preferred alternative such as domain allowlists, or update your allowlists to include IPv6 addresses.
- **[Find and Deploy Solutions Easily with Category Tags and Guided Selection](https://help.salesforce.com/s/articleView?id=release-notes.rn_find_and_deploy_solutions_easily_with_category_tags_and_guided_selection.htm&release=262.0.0&type=5)**  
    Identify solutions that are best suited to your business by using the category tags. The Jumpstart tag represents solutions that provide everything needed to get started on Day 1, while solutions tagged as Accelerator provide feature metadata. Data Pack solutions provide supplemental data, including sample data and templates. Tailor solutions to your business needs by selecting which features and datasets to install.
- **[Chatter Is Turned Off by Default in New Orgs](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_chatter_default_off.htm&release=262.0.0&type=5)**  
    In Salesforce orgs that are created in Summer ’26 and later, Chatter is turned off by default. If you have features that require access to Chatter functionality or APIs, enable Chatter in Setup. For example, turn on Chatter to use Case Feed, include Chatter in an Experience Cloud site, or use Chatter in orgs where Slack is unsupported. This change doesn’t affect orgs created before Summer ’26.
- **[Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_page_headers_modals_ru_262.htm&release=262.0.0&type=5)**  
    To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of page headers and modal windows when viewed at high magnification. This is the beginning of our effort to comply with WCAG 2.2 Resize and Reflow guidelines. Expect accessibility enhancements to other UI elements in future release updates. This update was first available in Summer ’25 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.
- **[Enable Accessibility Enhancements for Date Pickers, Popovers, Bottom Utility Bars, Record Headers (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_datepicker_recordheaders_ru_262.htm&release=262.0.0&type=5)**  
    To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of date pickers, popovers, bottom utility bars, and record headers when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. Make sure to enable that update first. This update was first available in Winter ’26 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.
- **[Enable Accessibility Enhancements for Cards, Docked Containers, Menu Lists, and Panels (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_cards_docked_containers_ru_262.htm&release=262.0.0&type=5)**  
    To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of cards, docked containers, menu lists, and panels when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. Make sure to enable that update first.
- **[Enable Accessibility Enhancements for To Do Lists and Lightning Dual Listboxes When Zoom Is Greater Than 200% (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_todo_listboxes_ru_262.htm&release=262.0.0&type=5)**  
    To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of To Do lists and Lightning dual listboxes when viewed at high magnification. This is part of our effort to comply with WCAG 2.2 Resize and Reflow guidelines.
- **[Track Your MuleSoft Credits in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_mule_credits.htm&release=262.0.0&type=5)**  
    Track and analyze your Mule Credits consumption in Digital Wallet. A Mule Credit is a fungible currency that allows you to draw down from a single capacity pool as you consume services across MuleSoft.
- **[Update Your Data Pipelines for the Chat Transcript Storage Migration](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_pipelines_chat_transcript.htm&release=262.0.0&type=5)**  
    To optimize platform performance and reduce latency, Salesforce Agentforce Service is migrating chat transcript storage from the Salesforce Platform to Amazon Web Services (AWS). Because legacy methods for querying transcript data directly from the platform will be unavailable, you must transition your data pipelines, BI layers, and integrations to use the new features.
- **[PDF Retirement and Redirection](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_pdf_redirects.htm&release=262.0.0&type=5)**  
    We're retiring older PDFs and redirecting their URLs to the equivalent topics on Salesforce Help.
- **[Share Consumption Tags Data with Your Account Team](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_consumption_tags_sharing.htm&release=262.0.0&type=5)**  
    Share your Digital Wallet consumption tags data with us. When you opt in, your account team gains visibility into the same granular usage insights you see, enabling us to become a strategic partner in optimizing your Salesforce investment. Sharing is completely optional and can be enabled or disabled at any time from the Digital Wallet setup page.
- **[Get Notified When Your License Utilization Crosses Alert Thresholds](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_license_utilization_alerts.htm&release=262.0.0&type=5)**  
    Optimize license investment by configuring alerts to proactively manage both potential license shortfalls and unused assignments. Set thresholds to receive notifications when license assignment percentages are running high to determine if you require more licenses or can identify licenses that can be reclaimed and reallocated across your organization.
- **[Gain Visibility for Purchased Product Quantities in License Utilization](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_license_utilization_quantity.htm&release=262.0.0&type=5)**  
    In Digital Wallet License Utilization, view the exact quantity of each product purchased to make sense of the total licenses provisioned in your org.
- **[Pinpoint Specific Licenses with the License Utilization Search and Filter Features](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_license_utilization_search.htm&release=262.0.0&type=5)**  
    See only certain products and licenses in Digital Wallet License Utilization by using the search and filter features. Save time and focus on the licenses that matter most.
- **[Track Your IT Hardware Asset Consumption in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_it_ham.htm&release=262.0.0&type=5)**  
    Track and analyze your IT hardware asset consumption in Digital Wallet. Hardware Asset Management (HAM) process provides visibility into all physical IT assets to effectively manage their lifecycle and minimize risk, and optimize usage and costs.
- **[Track Your Unlimited Buying Model Consumption in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_unlimited_buying_model.htm&release=262.0.0&type=5)**  
    Track your uncapped consumption for products sold with the unlimited buying model. Your consumption card shows usage for the contractual cycle. It clearly lists the total credits consumed during your agreement, and displays your exact contract start and end dates.
- **[Track Your Salesforce Message Credits - Partner Connect in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_sms_partner_connect.htm&release=262.0.0&type=5)**  
    Track and analyze your Salesforce Message Credits (SMS) Partner Connect consumption in Digital Wallet. Partner Connect enables you to integrate third-party SMS providers directly into Marketing Cloud Connect.
- **[Track Your Agentforce Service Contact Center Consumption in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_service_contact_center.htm&release=262.0.0&type=5)**  
    Track and analyze your Agentforce Contact Center telephony consumption in Digital Wallet. Usage is metered automatically and billed as Agentforce Contact Center voice credits. Understanding what gets billed, how credits are calculated, and where to monitor usage helps contact center administrators stay on top of costs and avoid surprises.
- **[Track Your Agentforce Self Service Login Consumption in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_ai_self_service.htm&release=262.0.0&type=5)**  
    Track and analyze your Agentforce Self Service Login consumption in Digital Wallet. Agentforce Self Service Login grants authenticated portal users unlimited self-service sessions per login.
- **[Track Your Rich Communication Services Consumption in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_messaging_rich_comm_service.htm&release=262.0.0&type=5)**  
    Track and analyze your Salesforce Message Credits – Rich Communication Services (RCS) consumption in Digital Wallet. RCS enables you to deliver rich, interactive customer experiences, and is a vehicle for conversational AI experiences.
- **[Track Your Revenue Management Consumption in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_rev_management.htm&release=262.0.0&type=5)**  
    Track and analyze your Agentforce Revenue Management consumption for Dynamic Revenue Orchestration, Gross Merchandise Value, and Price Per Order in Digital Wallet.
- **[Track Digital Wallet Product Limits Utilization](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_product_limits.htm&release=262.0.0&type=5)**  
    Track your product limits in Digital Wallet to stay on top of your usage and proactively plan for your organization's capacity needs. The Product Limits tab provides a single view of your purchased allowances and utilization, helping you manage overall product limits consumption. You can also build a flow that automatically notifies specific users when your usage reaches set thresholds, such as 80% or 100%.
- **[New Invocable Actions in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_wallet_invocable_actions.htm&release=262.0.0&type=5)**  
    Use the new invocable actions to build alert flows for Digital Wallet Product Limits and License Utilization.