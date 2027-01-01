---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d3c55ebc7fbdb6f46606b0a596f20778473922fbe0ef724b2136c5d09cd8f0f
title: Exclude Emails, Events, and Video Calls from Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_exclude_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_exclude_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c29aa6421efc485430b2b7a262214c05717a969d53935df46059d19c8c7c37f
description: Control what Momentum captures, syncs, and records. An exclusion applies to all Momentum configurations and users. Excluded data isn’t added to the activity timeline of related Salesforce records, and excluded events don’t sync between Salesforce and the connected calendar account. Adding exclusions doesn’t remove previously stored data. Exclusions only filter incoming data after you save an exclusion value to your settings. Users can add more addresses to their own excluded addresses lists in their personal settings.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Exclude Emails, Events, and Video Calls from Capture

Control what Momentum captures, syncs, and records. An exclusion applies to all Momentum configurations and users. Excluded data isn’t added to the activity timeline of related Salesforce records, and excluded events don’t sync between Salesforce and the connected calendar account. Adding exclusions doesn’t remove previously stored data. Exclusions only filter incoming data after you save an exclusion value to your settings. Users can add more addresses to their own excluded addresses lists in their personal settings.

Review the org-wide excluded addresses list immediately after setting up Momentum. By default, the domain associated with the email address of the Salesforce admin who created the first Momentum configuration is excluded. If you have customers, prospects, or contacts who use the same domain as your company, their emails and events are blocked. Verify the list to confirm that customer communications aren't filtered out.

You can’t modify an exclusion. To change an exclusion, delete it and create a new exclusion.

1. From the gear icon, select **Salesforce Go**.
2. On the Salesforce Go Home page, search for and select **Momentum Capture**.
3. In Unlock Advanced Functionality, under Manage Data Privacy & Exclusion, click **Manage**.
4. Click **Add**.
    
    ![Add exclusions to filter out email addresses, domains, keywords, and sensitive data from capture.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_exclude_data_add.png)
5. Click a tab, and enter what to exclude. Save your changes before moving to another tab.
    
    ![Use the tabs to navigate between the different types of exclusions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_exclude_data_tabs.png)

## Exclude Events, Emails, and Videos Based on Email Address and Domain

If a participant is associated with an excluded domain or address, calendar events, email messages, and calls aren’t captured, synced, or saved.

Domain exclusions support wildcard rules. For example, enter \*.domain.com to exclude all subdomains, such as `support.domain.com` and multilevel subdomains (`more.support.domain.com`). However, this example doesn’t filter out the primary domain (`domain.com`). Enter the primary domain as a unique entry.

## Exclude Emails Based on Keywords and Sensitive Content

Add keywords to exclude specific emails from capture. Use automatic sensitive content filtering to detect and exclude specific email messages. Basic sensitive content exclusion is on by default. It excludes messages that contain credit card numbers, US social security and driver license numbers, and Canadian social insurance numbers.

You can use single words, phrases, or regular expressions. The character limit for a keyword is 70, and a regular expression can have 50 characters. In a regular expression, use a double backslash (\\\\) where you typically use a single backslash (\\). To add multiple values, separate words or phrases with a comma, and separate regular expressions with a semicolon. You can have up to 100 unique keywords and 50 unique expressions. To increase the limit, contact [Salesforce Customer Support](https://help.salesforce.com/s/articleView?id=005167035&type=1&language=en_US).

## Sync or Exclude Internal Calendar Events

Choose whether Momentum syncs internal calendar events. An internal event is a calendar event in which all invitee email addresses belong to your domain. Unlike other event settings, which can be customized for each configuration, the sync internal events setting applies to all Momentum Capture configurations.

Internal events sync by default. To exclude internal events, under Manage Global Data Privacy and Exclusions, turn off **Sync Internal Events**. ![Use the toggle to turn on and off internal event sync for all Momentum configurations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_sync_internal_events.png)