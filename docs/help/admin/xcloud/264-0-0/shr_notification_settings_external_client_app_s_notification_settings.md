---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47c3f3c3519c2eb9cb51f09a88d3ecb8c045b69342b9770854770a6cfba1c19a
title: "Notification Settings: External Client App’s Notification Settings Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_notification_settings_external_client_app_s_notification_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_notification_settings_external_client_app_s_notification_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c82f1e716b273b62a499272129b70e4f3658baa33ce1a367a174043f1abe2c52
description: The control facilitates the configuration of mobile push notifications to alert users of specific Salesforce events.
products:
  - Security
release: "264"
---
# Notification Settings: External Client App’s Notification Settings Control

The control facilitates the configuration of mobile push notifications to alert users of specific Salesforce events.

## Control Name

External Client Apps: Notification Settings: External Client App’s Notification Settings: External Client App’s Notification Settings

## Recommended Configuration

Configure the External Client App’s Notification Settings (Beta).

## Control Overview

The control facilitates the configuration of mobile push notifications to alert users of specific Salesforce events, such as approval requests or mentions, while they are not actively using the application.

## Security Risk If Not Configured

The absence of a defined push notification policy increases the likelihood of sensitive data leakage through cleartext payloads shown on locked device screens or intercepted via insecure delivery channels.

## Threat Scenarios

An unauthorized individual could view sensitive transaction details, approval request information, or user mentions directly from the device lock screen without requiring physical authentication to the handset.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to secure notification content can result in a breach of confidentiality for sensitive information, potentially leading to identity theft, account takeover, or non-compliance with data privacy regulations.

## Higher Risk When

Risk levels increase when notification payloads include personally identifiable information (PII) or when the application does not mask message previews while the device remains in a locked state.

## Low Risk When

Risk is reduced if the application only sends generic pings that require the user to authenticate within the app to view the actual sensitive content or if end-to-end encryption is applied to the payload.

## Business and Integration Considerations

Establishing these policies requires coordination between backend notification servers and mobile operating system APIs, which may affect user engagement metrics and the timeliness of critical alerts.

## Recommended Remediation

Implement a policy that restricts sensitive data in push payloads and configures the application to use generic placeholders for notifications shown on the system-level lock screen.

## Security Health Review Guidance

Adhere to secure messaging principles by so that push notifications serve only as a signaling mechanism rather than a primary transport for sensitive data or cryptographic secrets.

#### See Also

- [Configure the External Client App’s Notification Settings (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_notification_settings.htm&type=5&language=en_US)