---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67f938143da6d24d03a1d512bb2be8dac7c368f6ea418174db6e2a14999b3776
title: Local Data Protection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_local_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_local_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17f0ef7404a19605b2e9fe05f0a4af70e3770b10e02de9693aca84346ab15393
description: The data stored locally on the device is saved in the device’s embedded memory and never on an external memory card.
products:
  - Security
  - Mobile App
  - Cross Cloud
release: "264"
---
# Local Data Protection

The data stored locally on the device is saved in the device’s embedded memory and never on an external memory card.

Mobile platforms don’t generally allow data extraction from a local database. To make the system more secure, Salesforce does provide encryption on the device database.

## Feed Database Encryption

Feeds are made up of feed items. A feed item is a piece of information posted by a user (for example, a poll) or by an automated process (for example, when a tracked field is updated on a record).

- Salesforce Mobile App for iOS: Database encrypted via SQLCipher using 256-bit AES (CBC mode/PBKDF2 key derivation)
    
    Records pertaining to inactive feed item data are evicted from the database after 5 days have elapsed. Temporary files (such as viewed image attachments) are stored only in memory while used.
- Salesforce Mobile App for Android: Database encrypted via SQLCipher using 256-bit AES (CBC mode/PBKDF2 key derivation)
    
    Records pertaining to inactive feed item data are evicted from the database after 5 days have elapsed. Temporary files (such as viewed image attachments) are stored only in memory while used.

## Files and Attachments

A file or attachment is any file that a user uploads, shares, or attaches to posts, comments, or records. All file types are supported: documents, presentations, spreadsheets, PDFs, images, audio files, and video files.

- Salesforce Mobile App for iOS: Files and attachments are stored on the device’s file system in a double-encrypted format. We use the device’s hardware encryption capability to encrypt the files while the device is locked and in addition we perform our own encryption using AES algorithm (128-bit block size and 256-bit key size). When the file is being viewed, there's a temporary unencrypted copy kept on the file system (removed when the 'viewing' operation is complete).
- Salesforce Mobile App for Android: To store files offline, we require the user to enable device encryption and use the operating system’s file encryption system.

## Offline Sync

If Salesforce users lose their wireless connection, they can enable offline sync to navigate within the app and view most recent items.

- Salesforce Mobile App for iOS: Database encrypted via SQLCipher using 256-bit AES (CBC mode/PBKDF2 key derivation).
- Salesforce Mobile App for Android: Database encrypted via SQLCipher using 256-bit AES (CBC mode/PBKDF2 key derivation).