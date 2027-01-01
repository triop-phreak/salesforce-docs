---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d141925a28d503dc42167135ceb8f5361f434c38948a912d730444e0a5a3aeb
title: General Enhancements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_general_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_enhancements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 218a7208b5c8f9ce5b11e8febcc1b8b494b459cf9f8c36caf564bc8af28609c6
description: Winter '27 gives you more reasons to love Lightning Experience.
products:
  - Cross Cloud
release: "264"
---
# General Enhancements

Winter '27 gives you more reasons to love Lightning Experience.

- **[Complete Pending Cloudflare Migrations for Content Delivery Networks (CDN)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_cdn_migration_activate.htm&release=264.0.0&type=5)**  
    Experience sites migrating to Cloudflare that have pending activations are automatically canceled after 30 days. Your site continues running on the current provider without interruption.
- **[Turn on CDN for All Lightning App Static Resources](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_cdn_lightning_app_pref.htm&release=264.0.0&type=5)**  
    Extend the Lightning components framework content delivery network (CDN) to serve all of the static resources for your Lightning apps. Previously, the CDN served only static resources for Lightning pages.
- **[Update and Customize Solutions Safely](https://help.salesforce.com/s/articleView?id=release-notes.rn_update_and_customize_solutions_safely.htm&release=264.0.0&type=5)**  
    Keep your deployed solutions current by installing new bundles or upgrading to newer versions. Get automatic notifications when updates are available. To protect your org’s unique setup, use custom inputs to tailor the deployment to your business needs and preview potential metadata conflicts before installation begins. Your selections and inputs are saved automatically, so you can pause and resume the update without losing your progress.
- **[Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_page_headers_modals_ru.htm&release=264.0.0&type=5)**  
    To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of page headers and modal windows when viewed at high magnification. This is the beginning of our effort to comply with WCAG 2.2 Resize and Reflow guidelines. Expect accessibility enhancements to other UI elements in future release updates. This update was first available in Summer ’25 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.
- **[Enable Accessibility Enhancements for Date Pickers, Popovers, Bottom Utility Bars, Record Headers (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_datepicker_recordheaders_ru.htm&release=264.0.0&type=5)**  
    To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of date pickers, popovers, bottom utility bars, and record headers when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. Make sure to enable that update first. This update was first available in Winter ’26 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.
- **[Enable Accessibility Enhancements for Cards, Docked Containers, Menu Lists, and Panels (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_cards_docked_containers_ru_262.htm&release=264.0.0&type=5)**  
    To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of cards, docked containers, menu lists, and panels when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. Make sure to enable that update first.
- **[Enable Accessibility Enhancements for To Do Lists and Lightning Dual Listboxes When Zoom Is Greater Than 200% (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_todo_listboxes_ru_262.htm&release=264.0.0&type=5)**  
    To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of To Do lists and Lightning dual listboxes when viewed at high magnification. This is part of our effort to comply with WCAG 2.2 Resize and Reflow guidelines.
- **[Try Agentforce Coworker Free for 30 Days](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_agentforce_coworker_free_trial.htm&release=264.0.0&type=5)**  
    Start a 30-day Agentforce Coworker free trial for everyone in your org. During the trial, users can query Salesforce CRM, connected Slack and Google Workspace, and previously ingested and indexed Data 360 data, and they can start prompts that Agentforce Coworker carries out. After 30 calendar days, access continues, but your org consumes credits unless you have seat-based licenses.
- **[Use the New Agentforce Coworker App on a Mac or iPhone](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_agentforce_coworker_standalone_apps.htm&release=264.0.0&type=5)**  
    Give your users Agentforce Coworker on a Mac or iPhone without opening Salesforce or the Salesforce mobile app. You turn on the desktop app, the mobile app, or both, and then assign the matching permission set. Users install the app and sign in with Salesforce. Android and Windows aren't supported.
- **[See Who Uses Agentforce Coworker and How](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_agentforce_coworker_insights.htm&release=264.0.0&type=5)**  
    Open Agentforce Coworker Insights in Setup to see active users, query volume, credit consumption, and the feedback users leave - all in one place. The dashboard is on by default when Agentforce Coworker is on.
- **[Resume, Rename, and Delete Previous Chats in Agentforce Coworker](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_agentforce_coworker_resume_rename_delete_chats.htm&release=264.0.0&type=5)**  
    Instead of starting over, you can now continue previous chats with Agentforce Coworker. Chats are saved and automatically titled under Recents in the Ask page side panel, where you can view, reopen, rename, or delete them.
- **[See Delegated Agents' CLT Responses in Agentforce Coworker](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_coworker_clt_hxl_delegation.htm&release=264.0.0&type=5)**  
    Some Agentforce agents are built to return a custom Lightning type (CLT) response, such as a card, badge, button, table, or chart, instead of plain text, including agents built with Headless Experience Layer (HXL) widgets. Previously, Agentforce Coworker converted these CLT/HXL responses to markdown during delegation. Now, it passes the CLT response through unchanged. If a delegated agent isn't built to return a CLT or HXL response, you still see a markdown summary. Agentforce Coworker's own answers always use markdown.
- **[Create and Update Records with Agentforce Coworker](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_agentforce_coworker_create_update_records.htm&release=264.0.0&type=5)**  
    Ask Agentforce Coworker to create or update a Salesforce CRM record. It evaluates your permissions, identifies fields to change, validates picklist values, and presents a proposed change for your review. You also can ask Agentforce Coworker to create a Quick Page.
- **[Search Google Workspace in Real Time with Agentforce Coworker](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_agentforce_coworker_federated_google_workspace_search.htm&release=264.0.0&type=5)**  
    Connect Google Drive, Gmail, and Google Calendar to Agentforce Coworker as federated search sources. Federated search queries Google in real time, so results always reflect your current Google Workspace with no data ingestion required.
- **[Manage Org Responsibilities for Your Org](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_org_responsibilities.htm&release=264.0.0&type=5)**  
    Designate the people and partners critical to your org's success on the Org Responsibilities page in Setup. Specify at least one Security Contact and Primary Admin Contact, and a Partner of Record if applicable. Salesforce uses this information for org- or account-level communications such as security notifications and product or success plan updates. If you don't provide assignments for all of the Org Responsibilities sections, Salesforce reminds you regularly when you go to Setup.