---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3a9063c7fc79a8b015425b966057d8a333d4a6856ae3f71ed7d9c191707391d
title: Optimize and Troubleshoot Automation in Salesforce Authenticator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_automation_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_automation_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a55fe31eb4218b817141173cb69a21bcd2b6b605846e1de26e53250e2b8220ff
description: If Salesforce Authenticator isn’t automating your activity as expected, review our troubleshooting suggestions.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Optimize and Troubleshoot Automation in Salesforce Authenticator

If Salesforce Authenticator isn’t automating your activity as expected, review our troubleshooting suggestions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

## Optimize your device settings.

Your device settings can prevent the app from successfully automating requests. To optimize automation performance, use these device settings.

For iOS users:

- Location Services: Always
- Background App Refresh: On

For Android users:

- Location Permissions: Allow all the time and Use precise location
- Background Data: On
- Battery Saver Mode: Select **Authenticator** so the app can still operate in the background

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note To automate your activity, Authenticator needs to know your location at the time of the request. Your location data never leaves the app.

## Find out why a request wasn’t automated.

Use the Recent Activity tool to determine why a request wasn’t automated.

- In your Connected Accounts list, tap the arrow icon (![Salesforce Authenticator arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/salesforce_authenticator_arrow_icon.png)) to view an account’s details.
- In the Recent Activity section, tap **View All**.
- Tap the request that you manually responded to.
- Scan the User Action page to find the issue.

Here are two common scenarios where the request can't be automated.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_example.png)

Example

Authenticator doesn’t recognize the client (1). To automate this request in the future, approve the request with the new client.

![The User Action screen, showing that the request had a new client](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/salesforce_authenticator_new_client.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_example.png)

Example

The service blocked automation for the request (1). The service can temporarily block automation if it notices unusual activity or a potential security risk. To find out why automation was blocked for a request, contact your Salesforce admin.

![The User Action screen, showing that automation wasn't allowed for the request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/salesforce_authenticator_automation_not_allowed.png)

## Review the order of factors in an automated verification.

To understand why some requests aren’t automated, it’s helpful to review the organization of factors in an automated verification. Authenticator detects the action, location, and client in this order.

- Action
- Location
- Client

When you save an automated verification, the app remembers each factor in the context of the factor before it. The client is trusted only at the detected location, and the location is trusted only for the detected action.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_example.png)

Example

Compare the Incoming Request with Automation #1 and Automation #2.

   
| Factor | Automation #1 | Automation #2 | _Incoming Request_ |
| --- | --- | --- | --- |
| Action | Log In | Log In | _Log In_ |
| Location | Office | Home | _Home_ |
| Client | Chrome Desktop Browser | Salesforce Mobile App | _Chrome Desktop Browser_ |

The Chrome Desktop Browser client is trusted only at the Office location (Automation #1), and the only trusted client at the Home location is the Salesforce Mobile App (Automation #2). Because neither automated verification captures the Chrome Desktop Browser client at the Home location, the Incoming Request can’t be automated.

You can automate more of your activity over time by saving automated verifications for different sets of factors.