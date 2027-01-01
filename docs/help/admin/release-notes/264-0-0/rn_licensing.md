---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 629a89306dbcc074605af38b3dc9f7a17d3c1d21d41982bcb8456f98e0b8ef4d
title: Platform Licensing and Digital Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_licensing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_licensing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d5c8b8f25655ac8dbcfcdb6c74539a8ace24d8ec598723055d73e1668d03ddb
description: Platform licensing and provisioning automatically activates your org's purchased Salesforce products and features. You can then manage user access to these products and features by assigning Platform user licenses and permission set licenses. Digital Wallet tracks usage for consumption-based features, licenses, and capacity allowances all in one place. Unlock historical usage patterns and actionable insights that help you optimize investments and proactively manage operational costs.
products:
  - Cross Cloud
release: "264"
---
# Platform Licensing and Digital Wallet

Platform licensing and provisioning automatically activates your org's purchased Salesforce products and features. You can then manage user access to these products and features by assigning Platform user licenses and permission set licenses. Digital Wallet tracks usage for consumption-based features, licenses, and capacity allowances all in one place. Unlock historical usage patterns and actionable insights that help you optimize investments and proactively manage operational costs.

- **[Track Your Pre-Commit B2C Commerce Usage in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_wallet_commerceb2ce_ppo_gmv.htm&release=264.0.0&type=5)**  
    Track and analyze your pre-committed B2C Commerce Gross Merchandise Value (GMV) or Price Per Order (PPO) consumption in Digital Wallet. B2C Commerce is a comprehensive Enterprise commerce platform designed to help you set up and manage online storefronts that sell directly to shoppers.
- **[Track Your Loyalty Events Consumption in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_wallet_loyaltyevents.htm&release=264.0.0&type=5)**  
    Track and analyze your Loyalty Events consumption in Digital Wallet. When you purchase a Loyalty Management license, event entitlements are granted upon contract activation. You can use these granted events according to the contract length, without any daily or monthly limits.
- **[Track Your Health Cloud athenahealth Integrations API Consumption in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_wallet_athenahealthintegrations.htm&release=264.0.0&type=5)**  
    Track and analyze your Health Cloud athenahealth Integrations API consumption in Digital Wallet. The athenahealth Integration Client app connects to the Appointment Scheduling Process API to help schedule, modify, and cancel appointments.
- **[Protect Custom Object Access with Unified Employee License Restrictions](https://help.salesforce.com/s/articleView?id=release-notes.rn_protect_custom_object_access_UEL_restrictions.htm&release=264.0.0&type=5)**  
    The Unified Employee license doesn't support access to custom objects, unless the objects are part of a security-reviewed managed package from AppExchange. This restriction protects sensitive custom object data from being exposed to broader access than the license is designed for. As a result, you can't assign profiles, permission sets, or permission set groups that include restricted custom objects to Unified Employee licensed users. Also, you can't add restricted custom objects to profiles, permission sets, or permission set groups currently assigned to those users.
- **[Defer Sharing Calculations for Bulk Unified Employee License Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_defer_sharing_calculations_UEL_upgrades.htm&release=264.0.0&type=5)**  
    Before you run a bulk user creation for the Unified Employee License, defer sharing calculations to avoid performance issues or failures. Also defer sharing calculations before you update sharing rules that impact the All Restricted Employee User group. Updates can then be completed before Salesforce recalculates sharing access for every affected record.
- **[Access the Chatter Profile Page to Designate Employee Users](https://help.salesforce.com/s/articleView?id=release-notes.rn_access_user_profile_page.htm&release=264.0.0&type=5)**  
    From the User details page, access the Chatter profile page to designate employee users. The User Profile button gives you direct access when a network-only user has the Unified Employee license. This button also provides direct access when a user has the Salesforce Platform user license and Chatter is turned off.
- **[Unblock Connected App OAuth Installations in Pre-2018 Developer Orgs](https://help.salesforce.com/s/articleView?id=release-notes.rn_unblock_connected_app_install.htm&release=264.0.0&type=5)**  
    Your users can now install connected apps in Developer edition orgs created before 2018 by using the OAuth flow. The system automatically adds the Approve Uninstalled Connected Apps user permission to the org, which you then assign to users, to enable the installation. Previously, the OAuth flow blocked this installation in these legacy orgs.
- **[Gain Deeper Visibility into Slackbot Usage via Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_wallet_slackbot.htm&release=264.0.0&type=5)**  
    Track and monitor your Flex Credits Slackbot consumption in Digital Wallet. After your organization opts into this feature, Slackbot Consumption draws on Flex Credits after your plan's pre-allocated message allowance is exhausted. Flex Credit billing is only supported for connections to production Salesforce orgs.
- **[Track Agentforce Vibes Usage in Scratch Orgs in Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_wallet_scratch_orgs.htm&release=264.0.0&type=5)**  
    Gain full visibility into developer-driven costs by monitoring Agentforce Vibes consumption in Digital Wallet.
- **[Export License Utilization Data from Digital Wallet](https://help.salesforce.com/s/articleView?id=release-notes.rn_wallet_license_export.htm&release=264.0.0&type=5)**  
    Export your license utilization data to a CSV file to review it holistically or analyze it in an external business intelligence (BI) tool.
- **[Check Out the New Digital Wallet Home Page and Left-Side Navigation](https://help.salesforce.com/s/articleView?id=release-notes.rn_wallet_home_page.htm&release=264.0.0&type=5)**  
    The Digital Wallet app’s home page serves as your central hub to monitor and manage your Salesforce investment. The new left-side navigation menu eliminates tab overload and groups related Digital Wallet features together so you can quickly find what you’re looking for. And you now have direct access to view billing information, such as invoices and contracts, in Digital Wallet.
- **[Digital Wallet Consumption Analytics Dashboard Enhancements](https://help.salesforce.com/s/articleView?id=release-notes.rn_wallet_ca_dash_enhancements.htm&release=264.0.0&type=5)**  
    We’ve enhanced the Consumption Analytics Dashboard to improve the information it provides and enable some key Tableau Next features.
- **[Buy Flex Credits Add-ons with Digital Wallet Self-Service Purchasing](https://help.salesforce.com/s/articleView?id=release-notes.rn_wallet_purchasing_flex.htm&release=264.0.0&type=5)**  
    Managing your Flex Credits just got faster and easier. With Self-Service Purchasing for Flex Credits Add-ons, you can instantly purchase one or more Flex Credits add-ons, without waiting for the traditional sales or quoting cycle.
- **[Uncover Consumption Insights via the Tableau Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_wallet_agentic_experience.htm&release=264.0.0&type=5)**  
    Skip the clicks and bypass the drill-downs. Use conversational AI to explore credit consumption, investigate usage spikes, and analyze trends directly within the Digital Wallet app.