---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d6b197f0eca91f1044689bd2509ee7e01b8a8a6cf3bb59ad22842d761125fe3
title: Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_auth_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_auth_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7559bce4528ab7b9243477fd7795fb29de2e69157da105511e774b009595f260
description: Learn more about user and device permissions for the Salesforce mobile app.
products:
  - Security
  - Mobile App
  - Cross Cloud
release: "264"
---
# Permissions

Learn more about user and device permissions for the Salesforce mobile app.

## User Permissions

Access to Salesforce is “default on” and doesn’t require an org admin to grant permission to use the app. Admins can edit profile and permission sets to revoke access to any user through the admin console. The Salesforce mobile app provides access to data and functions based on the core permissions and rights defined for each user by their Salesforce admin. Mobile users are never able to view or access more than their permissions allow.

## Mobile Device Permissions

When the Salesforce mobile app is installed on a mobile device, the permissions requested vary for each operating system.

- Salesforce Mobile App for iOS:
    - Full Calendar Access
    - Basic Calendar Access
    - Camera
    - Contacts
    - Cross-App Tracking
    - Face ID / Biometrics
    - Always-On Location
    - Location While Using
    - Microphone
    - Photo Library (Read)
    - Photo Library (Write)
    - Speech Recognition
    - NFC Scanning

- Salesforce Mobile App for Android:
    - Take pictures and videos
    - Record audio / Use microphone
    - Precise location (GPS)
    - Approximate location (Network)
    - Read your contacts
    - Add or edit contacts
    - Read calendar events
    - View phone status and identity
    - Send notifications
    - Full network access
    - View network connections
    - View Wi-Fi connections
    - Control Near Field Communication
    - Use fingerprint or face sensors
    - Use fingerprint hardware
    - Control vibration
    - Change your audio settings
    - Manage your device accounts
    - Use account credentials
    - Run tasks while the app is active
    - Sync data in the background
    - Run automatically at startup
    - Keep phone from sleeping
    - Download files without alerts
    - Reorder running apps