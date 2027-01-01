---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d30f01b475a4ff19b3867059cb0be882dd58ebb10f46a8508cd9171ad3db98a
title: "Manage Mobile Policies for a Connected App: Mobile PIN Timeout Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_manage_mobile_policies_for_a_connected_app_mobile_pin_timeout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_manage_mobile_policies_for_a_connected_app_mobile_pin_timeout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56e55b66731e597483d1f3d98939f33168302b4487cab95ecc8cc677c0446a83
description: This security setting defines the maximum duration of inactivity permitted before the mobile application locks the interface and requires the user to re-authenticate.
products:
  - Security
release: "264"
---
# Manage Mobile Policies for a Connected App: Mobile PIN Timeout Control

This security setting defines the maximum duration of inactivity permitted before the mobile application locks the interface and requires the user to re-authenticate.

## Control Name

Connected Apps: Manage Mobile Policies for a Connected App: Mobile PIN Timeout

## Recommended Configuration

Require Pin after - Select "5 minutes".

## Control Overview

This security setting defines the maximum duration of inactivity permitted before the mobile application locks the interface and requires the user to re-authenticate with a numerical personal identification number or biometric credential.

## Security Risk If Not Configured

Excessive PIN timeout intervals for mobile connected app sessions lead to a vulnerability where stolen or lost devices remain unlocked and accessible to unauthorized finders for extended periods.

## Threat Scenarios

An attacker gains physical possession of a mobile device shortly after the legitimate user has stopped using it and successfully extracts sensitive customer data because the inactivity timer has not yet triggered a re-authentication challenge.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to enforce short timeout intervals facilitates the unauthorized use of active session tokens and the exfiltration of cached offline data, potentially leading to a significant breach of org data confidentiality.

## Higher Risk When

When the mobile application is deployed on unmanaged personal devices or when the application is granted persistent access to high-value financial and strategic records.

## Low Risk When

If the org uses a Mobile Device Management solution to enforce an overarching system-level screen lock that is more restrictive than the application-specific timeout.

## Business and Integration Considerations

A 5-minute timeout is the recommended standard for high-sensitivity environments to prevent physical data breaches, while longer intervals may be appropriate for low-risk field operations to reduce repetitive authentication friction for the workforce.

## Recommended Remediation

Go to the Mobile App Settings for the specific Connected App and set the Require PIN after value to 5 minutes to ensure rapid session locking upon inactivity.

## Security Health Review Guidance

Security Health Review identifies a 5-minute PIN timeout as a strongly recommended standard for mobile security to minimize the window of opportunity for unauthorized access following the physical loss of a device.

#### See Also

- [Manage Mobile Policies for a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_manage_mobile.htm&type=5&language=en_US)