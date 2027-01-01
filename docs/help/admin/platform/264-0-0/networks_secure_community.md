---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 596d2462e2bf55e56f8fb1accd1498c839e2ba888053656f3f9b80724d22e8a6
title: Securely Share Your Experience Cloud Sites with Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_secure_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_secure_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8124306513241355aba6dae283e45a88affe19e3a023475a7a72c921aed9982
description: Experience Cloud sites help you connect with customers and partners. When building your site, you can use various settings and permissions to protect your data and your customers’ data, and publicly share the site with guest users. Keeping your data secure is a joint effort between you and Salesforce.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Securely Share Your Experience Cloud Sites with Guest Users

Experience Cloud sites help you connect with customers and partners. When building your site, you can use various settings and permissions to protect your data and your customers’ data, and publicly share the site with guest users. Keeping your data secure is a joint effort between you and Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions</td></tr></tbody></table>

Get a [printable version of the security guide here](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/communities_secure_guest_users.pdf).

- **[Guest User Security Policies and Timelines](https://help.salesforce.com/s/articleView?id=platform.networks_guest_policies_timelines.htm&release=264.0.0&type=5)**  
    To improve data security for orgs with guest users, Salesforce made some security improvements. Use this topic as a starting point to understand all the security improvements and updates, including timelines for enforcement and how to prepare for the changes.
- **[Guest User Setup Checklist](https://help.salesforce.com/s/articleView?id=platform.networks_guest_checklist.htm&release=264.0.0&type=5)**  
    Setting up guest users in your Experience Cloud site requires a number of different settings and configurations. Use this high-level checklist to help you keep track of all the tasks and considerations.
- **[Give Secure Access to Unauthenticated Users with the Guest User Profile](https://help.salesforce.com/s/articleView?id=platform.networks_public_access.htm&release=264.0.0&type=5)**  
    Use a guest user profile to control public access to data, content, and objects in your site that don't require authentication. For example, you can create a customer support community where existing and potential customers can view public discussions, known issues, and solutions posted by other members or support without logging in.
- **[Assign Records Created by Guest Users to a Default User in the Org](https://help.salesforce.com/s/articleView?id=platform.networks_assign_guest_records.htm&release=264.0.0&type=5)**  
    To increase the security of your Salesforce data, guest users are no longer automatically the owner of records they create. Instead, when a guest user creates a record, the record is assigned to a default active user in the org, who becomes the owner.
- **[Secure Data Accessible by Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_secure_historical_data.htm&release=264.0.0&type=5)**  
    Protect your data by securing the data created by unauthenticated guest users prior to Salesforce’s enforcement of the guest user security policies in the Winter ’21 and Spring ’21 releases.
- **[SEO Best Practices and Considerations for Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_SEO_best_practices_guest_users.htm&release=264.0.0&type=5)**  
    To configure your site for search engine optimization (SEO), Salesforce uses the guest user profile to identify the public pages and objects available for indexing. A search engine is considered a guest, or unauthenticated, user. For Experience Builder sites, Salesforce automatically generates a sitemap with a list of the publicly accessible content. For sites built with Salesforce Tabs +Visualforce, you’re responsible for creating the sitemap and indicating which pages are included.
- **[Control Public Access to Your Experience Builder Sites](https://help.salesforce.com/s/articleView?id=platform.community_builder_page_access_settings.htm&release=264.0.0&type=5)**  
    Set the public access level to your Experience Builder site, and set page-specific access to your site pages.
- **[Object-Specific Security Best Practices for Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_object_specific_best_practices.htm&release=264.0.0&type=5)**  
    After you configure the guest user profile and the site guest user record, keep object-specific best practices in mind for guest user access.
- **[Test Guest User Access in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_guest_access_test.htm&release=264.0.0&type=5)**  
    After you’ve implemented the recommended security settings, take your Experience Cloud site on a test drive to see what guest users see.