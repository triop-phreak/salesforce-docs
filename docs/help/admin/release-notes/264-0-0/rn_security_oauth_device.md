---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ddb7ed00efc43fe215163694cb6aa32765e2d13733037102e2a346763039430
title: Restrict the OAuth 2.0 Device Flow to Local External Client Apps (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_oauth_device.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_oauth_device.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1b2e9b2a087726ba2daf294ca610a888d00c3783c7bdb73d927fc5922924c26
description: To protect your org from misuse of the OAuth device flow, Salesforce now restricts this flow to local external client apps with a supported callback URL value that meets new security requirements. To prepare for this change, review your usage of the device flow and update your connected apps and external client apps. For connected apps, you must migrate to external client apps to continue using the device flow. This update is available in late Summer ’26 and is enforced on November 30, 2026.
products:
  - Cross Cloud
release: "264"
---
# Restrict the OAuth 2.0 Device Flow to Local External Client Apps (Release Update)

To protect your org from misuse of the OAuth device flow, Salesforce now restricts this flow to local external client apps with a supported callback URL value that meets new security requirements. To prepare for this change, review your usage of the device flow and update your connected apps and external client apps. For connected apps, you must migrate to external client apps to continue using the device flow. This update is available in late Summer ’26 and is enforced on November 30, 2026.

**Where:** This change applies to connected apps and external client apps in all editions.

**When:** Salesforce enforces this update by blocking the device flow for non-compliant apps on November 30, 2026.

**Why:** This security update protects your Salesforce data. By restricting how and when the device flow can be used, Salesforce can prevent illegitimate use of the device flow. The device flow is intended only for apps that run on devices with limited input or display capabilities, such as Smart TVs, appliances, and other Internet of Things (IoT) devices.

**How:** When this release update is enforced, the device flow will only work for local external client apps with a supported callback URL value: https://localhost, a custom URL scheme, your My Domain, a custom domain configured in Setup, or a Salesforce domain. The device flow will no longer work for connected apps, packaged external client apps, or local external client apps that don't meet the callback URL requirements. To continue using the device flow without disruption, update your apps to meet these requirements.

To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Restrict the OAuth 2.0 Device Flow to Local External Client Apps, follow the testing and activation steps.

#### See Also

- [Release Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_ru.htm&release=264.0.0&type=5 "Salesforce periodically provides release updates that improve the performance, logic, security, and usability of our products. The Release Updates page provides a list of updates that can be necessary for your organization to enable. Some release updates affect existing customizations.")