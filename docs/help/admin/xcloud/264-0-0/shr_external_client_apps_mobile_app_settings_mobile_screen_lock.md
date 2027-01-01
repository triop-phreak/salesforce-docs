---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bf7aa167c3e3003a3031c1e2bb7bcfb45467acee9a52f8e813b1325d181eb2c
title: "External Client Apps: Mobile App Settings: Mobile Screen Lock Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_external_client_apps_mobile_app_settings_mobile_screen_lock.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_external_client_apps_mobile_app_settings_mobile_screen_lock.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6972c82c1a5b0e1ea45de9537be93528cecc46a75ab366ee25ee727d52e9036a
description: The control enforces a mandatory authentication mechanism, such as a PIN, password, or biometric factor, that must be successfully validated before a user can access the mobile application or the device environment.
products:
  - Security
release: "264"
---
# External Client Apps: Mobile App Settings: Mobile Screen Lock Control

The control enforces a mandatory authentication mechanism, such as a PIN, password, or biometric factor, that must be successfully validated before a user can access the mobile application or the device environment.

## Control Name

External Client Apps: Mobile App Settings: Screen lock - Select

## Recommended Configuration

Screen lock - Select.

## Control Overview

The control enforces a mandatory authentication mechanism, such as a PIN, password, or biometric factor, that must be successfully validated before a user can access the mobile application or the device environment.

## Security Risk If Not Configured

The absence of a screen lock allows unauthorized individuals with physical access to the device to bypass local authentication and gain immediate entry to sensitive application data and authenticated sessions.

## Threat Scenarios

A threat actor could exploit a lost or stolen device by accessing the mobile application to exfiltrate cached data, perform unauthorized transactions, or harvest session tokens for lateral movement.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

The potential impact includes the unauthorized disclosure of personally identifiable information (PII), loss of intellectual property, and regulatory non-compliance resulting from a failure to protect data at rest.

## Higher Risk When

If the application caches sensitive credentials locally, retains long-lived session tokens, or operates in a high-theft environment where device turnover is frequent.

## Low Risk When

If the application uses short session timeouts, enforces its own application-level re-authentication, or if the device is managed via a sandbox that encrypts data independently of the OS lock.

## Business and Integration Considerations

Implementation may require integration with mobile device management (MDM) policies or local API calls to verify device compliance, which could impact user friction and support overhead for legacy hardware.

## Recommended Remediation

Configure the mobile application to query the operating system’s security status and restrict access to the application interface unless a system-level screen lock is verified as active.

## Security Health Review Guidance

Align the mobile security posture with the principle of least privilege by making sure that local data remains encrypted and inaccessible until a cryptographic key is released via successful user authentication.

#### See Also

- [Manage Mobile Policies for a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_manage_mobile.htm&type=5&language=en_US)