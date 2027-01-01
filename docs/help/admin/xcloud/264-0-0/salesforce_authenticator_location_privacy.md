---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3ca24e70b4ef681b9ac3349e4486ba4e2d7bc33fda3c047a3185b78bee7129c
title: Location Data and Privacy in Salesforce Authenticator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_location_privacy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_location_privacy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98f5a5844b7fb9c0f41921f785d715e0a95ecf4d587f720a09d1bc5b3146a2f0
description: When you allow Salesforce Authenticator to use your mobile device’s location services, the app automatically approves account activity that you trust. Location data is critical to maintaining security while providing the convenience of automated verifications. Learn how Authenticator uses your location data without compromising your privacy.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Location Data and Privacy in Salesforce Authenticator

When you allow Salesforce Authenticator to use your mobile device’s location services, the app automatically approves account activity that you trust. Location data is critical to maintaining security while providing the convenience of automated verifications. Learn how Authenticator uses your location data without compromising your privacy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

## How Location Data Is Stored

Location data is contained in your automated verifications and your activity history. This data is stored securely on your mobile device, never in the cloud.

Automations specify a particular location where your verification requests can be approved, provided that all other criteria are met. You control this data by adding or removing automated verifications.

Activity history contains records of your previous requests, including your location when each request was received. You can delete this data at any time by deleting your activity history.

## How Authenticator Uses Location Data

Detecting the approximate location of your mobile device helps Authenticator determine whether identity verification requests are safe to automate. When you add an automated verification, your current device location becomes a reference point for future requests. If the same account activity occurs while you’re at a different location, the app notifies you instead of automatically approving the request.

To know if your location matches a automated verification at any given time, Authenticator receives periodic location updates from your mobile operating system in the background.

Authenticator doesn’t use your location data for anything other than automating identity verification requests. Your location is never used outside of the Salesforce Authenticator app or shared with anyone.

#### See Also

- [Automate Multi-Factor Authentication with Salesforce Authenticator](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_automate_trusted_requests.htm&type=5&language=en_US)
- [Stop Automated Verifications in Salesforce Authenticator](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_stop_automation.htm&type=5&language=en_US)