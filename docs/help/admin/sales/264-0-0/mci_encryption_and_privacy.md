---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 069317f07edb9c2d10b4421213d59b654c5381048b8b6679ecb49f00cb002a94
title: Encryption and Data Privacy for Momentum
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_encryption_and_privacy.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_encryption_and_privacy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 831306f85d70d5cdc789bec82da8ee5dbee8a3a035ba2899d49c97d438133aba
description: Review how Momentum encrypts your data at each stage, and how Momentum data adheres to Salesforce privacy and compliance standards.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Encryption and Data Privacy for Momentum

Review how Momentum encrypts your data at each stage, and how Momentum data adheres to Salesforce privacy and compliance standards.

## Encryption

Momentum protects your data with multiple layers of encryption, based on the stage in which the data exists.

### Data at Rest

Salesforce encrypts the data at rest by using AES-256 server-side encryption. Shield Platform Encryption applies only to data stored in the Salesforce Platform and Data Cloud, not Activity Platform or subprocessors.

### Data in Transit

Salesforce uses TLS 1.2 or higher and HTTPS to protect data moving between a user’s email account, Salesforce platform servers, and Activity Platform Hyperforce infrastructure servers. Token-based authentication is used to protect transferred data. For authorization, Momentum requires that the data connection meets Salesforce TLS security requirements.

### Data Saved to Salesforce

Data that’s synced and stored to the Salesforce Platform, which includes email, calendar, video, and derived data saved as Salesforce records, supports Shield Platform Encryption and the Bring Your Own Key (BYOK) service. Encryption, however, can affect Momentum processes and how data appears in your org.

If your org uses Shield Platform Encryption, review these considerations for Momentum.

- If source data is encrypted, related Momentum data can appear masked throughout Salesforce. For example, if you encrypt contact names, they appear masked on the activity timeline unless a user has permission to view encrypted data.
- If the User Email field is encrypted, Salesforce stores an unencrypted copy of the email address in a hidden field to allow for automatic record matching. While Shield Platform Encryption doesn’t prevent Momentum from working, Salesforce stores necessary data in plain text to facilitate matching logic.
- If the Contact Email field is encrypted, the automatic matching process for email data doesn’t work. Momentum relies on the Contact Email field to match email data to a contact or lead, and subsequently account and opportunity records.
- Shield Platform Encryption is supported when syncing events, with some exceptions. For details, see [Requirements and Considerations for Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_requirements.htm&release=264.0.0&type=5 "Before you set up Momentum, confirm that your org has the required external accounts and Salesforce features, and check whether any incompatible features are turned on. Momentum requires Google Workspace™ or Microsoft 365™, Data 360, and Einstein Generative AI. Momentum isn’t compatible with Einstein Conversation Insights or Lightning Sync. Momentum and Einstein Activity Capture can be turned on at the same time only if your activity platform connects to Salesforce through user authorization.").

## Data Privacy and Compliance

Data that’s collected, processed, and stored using Momentum adheres to the same compliance standards as Salesforce Platform services and is protected by the same safeguards as Salesforce Platform data.

For details, see [Salesforce Trust and Compliance](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/).

Momentum data isn’t used or included in data sets used for training large language models (LLMs).

Momentum licenses determine which users have access to data-captured features and the Momentum-specific features and tools. Data that’s captured by these users can be visible and accessible to other users in your org.

Momentum data saved as platform object data is governed by [your org-wide defaults](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_about.htm&type=5&language=en_US). Data that’s shared privately is visible to the data owner and any user above them in the org hierarchy, and data that’s shared publicly is visible to more users in the org. Data access and visibility for each object can be customized and managed independently. Momentum data saved as Data 360 entities is accessible to all users with Data 360 access.

When you set up a configuration in Momentum, you decide which email messages, events, and video calls to capture. Create and manage data capture exclusions to filter out specific email messages, events, and calls based on an associated email address, domain, keyword, confidential or sensitive email, or a message subject. Excluded data isn’t added to the activity timeline of related Salesforce records, and excluded events don’t sync between Salesforce and the connected calendar account. Adding exclusions doesn’t remove previously stored data. Exclusions only filter incoming data after you save an exclusion value to your settings. Exclusions apply to all Momentum configurations and users. Learn more about how to [exclude emails, events, and video calls from Momentum.](https://help.salesforce.com/s/articleView?id=sales.mci_exclude_data.htm&release=264.0.0&type=5 "Control what Momentum captures, syncs, and records. An exclusion applies to all Momentum configurations and users. Excluded data isn’t added to the activity timeline of related Salesforce records, and excluded events don’t sync between Salesforce and the connected calendar account. Adding exclusions doesn’t remove previously stored data. Exclusions only filter incoming data after you save an exclusion value to your settings. Users can add more addresses to their own excluded addresses lists in their personal settings.") Users can add more addresses to their own excluded addresses lists in their personal settings. Learn more about [how users connect their accounts to Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_setup_your_account.htm&release=264.0.0&type=5 "Momentum is Salesforce’s native AI conversation intelligence tool. It eliminates manual data entry by automatically syncing calendars, capturing emails, and recording calls to translate key signals, such as budget updates or competitor mentions, into recommended actions. Momentum streamlines workflows across the entire revenue team. Sales reps save time on logging details, managers can coach by using actual call transcripts, and leadership gains evidence-based pipeline visibility.") and create their own exclusions.

By default, private events aren’t stored in Momentum. Private events are individual events marked as private.

Salesforce doesn’t store internal email messages. Internal emails are messages exchanged between the company’s internal domains, as defined in your org, and messages that include only internal email addresses as a sender or recipients.

For information about user access to Momentum features and data collection, see [Momentum Editions, Licenses, and Data Visibility](https://help.salesforce.com/s/articleView?id=sales.mci_permissions.htm&release=264.0.0&type=5 "Editions and licenses determine whether Momentum is available in your Salesforce org. User permissions control which users’ data is synced and captured. Before you set up Momentum, review the requirements, considerations, security, and storage information. After setup, return to this information when adjusting permissions or addressing compliance requirements.").