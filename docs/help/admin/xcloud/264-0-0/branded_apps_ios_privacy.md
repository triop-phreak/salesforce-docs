---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9cc888d80c441ef34dc4c907b96167409c26be398ae2678c8eed841745b319c
title: App Privacy Data Types for Mobile Publisher for Experience Cloud Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_ios_privacy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_ios_privacy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b15b96c46fd76e48fc8e2b8e77d00d4c2607b95c2c9552f7b1bc7406586cc87e
description: Apple requires the account holder or admin to answer app privacy questions for each app they publish. Use this data-type reference to inform the answers you give Apple for apps built on the Mobile Publisher for Experience Cloud app, which collects a limited set of data by default.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# App Privacy Data Types for Mobile Publisher for Experience Cloud Apps

Apple requires the account holder or admin to answer app privacy questions for each app they publish. Use this data-type reference to inform the answers you give Apple for apps built on the Mobile Publisher for Experience Cloud app, which collects a limited set of data by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td></tr></tbody></table>

To answer Apple's app privacy questions, the Apple Developer Account Holder or Admin follows the steps in the _Answering app privacy questions_ section of Apple's [Manage app privacy](https://help.apple.com/app-store-connect/#/dev1b4647c5b) documentation. Use the information here as a reference only to help determine the answers you provide in your Apple Developer account for each of your apps.

The Mobile Publisher for Experience Cloud app collects only a limited set of data by default. The rest of the data types that Apple asks about aren't collected by default. For any data your own app customizations collect, determine the answers yourself and add them to what's described here.

## Data Collected by Default by the Mobile Publisher for Experience Cloud App

By default, the Mobile Publisher for Experience Cloud app collects identifiers, usage data, and diagnostic data. For every one of these data types, the data is used only for analytics or app functionality, isn't linked to the user's identity, and isn't used for tracking.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note In the following table, each listed data type is collected by default unless stated otherwise.

  
| Data Type | Description | How the Data Is Used |
| --- | --- | --- |
| User ID | Such as a screen name, handle, account ID, assigned user ID, customer number, or other user- or account-level ID that identifies a particular user or account. | Analytics, App Functionality |
| Device ID | Such as the device's advertising identifier or another device-level ID. | Analytics, App Functionality |
| Product Interaction | Such as app launches, taps, clicks, scrolling information, or other information about how the user interacts with the app. | Analytics, App Functionality |
| Other Usage Data | Any other data about user activity in the app. | Analytics, App Functionality |
| Crash Data | Such as crash logs. | Analytics, App Functionality |
| Performance Data | Such as launch time, hang rate, or energy use. | Analytics, App Functionality |
| Other Diagnostic Data | Any other data collected to measure technical diagnostics related to the app. | Analytics, App Functionality |

## Data Not Collected by Default by the Mobile Publisher for Experience Cloud App

The Mobile Publisher for Experience Cloud app doesn't collect the following data types by default. If your app customizations collect any of these types, account for them in your Apple answers.

- **Contact Info**: Name, email address, phone number, physical address, and other user contact info.
- **Health and Fitness**: Health and medical data, and fitness and exercise data.
- **Financial Info**: Payment info, credit info, and other financial info such as salary, income, assets, or debts.
- **Precise Location**: Location at the same or greater resolution as a latitude and longitude with three or more decimal places.
- **Sensitive Info**: Such as racial or ethnic data, sexual orientation, pregnancy or childbirth information, disability, religious or philosophical beliefs, trade union membership, political opinion, genetic information, or biometric data.
- **Contacts**: A list of contacts in the user's phone, address book, or social graph.
- **User Content**: Emails or text messages, photos or videos, audio data, gameplay content, customer support data, and other user-generated content.
- **Browsing History**: Content the user viewed that isn't part of the app, such as websites.
- **Search History**: Searches performed in the app.
- **Purchases**: Purchase history.
- **Advertising Data**: Information about the advertisements the user has seen.
- **Other Data Types**: Any other data types not listed.

## Full App Privacy Data-Type Reference

This table lists every Apple app privacy data type, whether the Mobile Publisher for Experience Cloud app collects it by default, how collected data is used, whether it's linked to the user's identity, and whether it's used for tracking. The _Collected by Your App Customizations?_ answer depends on your implementation, so complete that column yourself.

     
| Data Type | Description | Collected by Default by Salesforce? | How the Data Is Used | Linked to the User's Identity? | Used for Tracking? |
| --- | --- | --- | --- | --- | --- |
| Name | Such as first or last name. | No | Not Applicable | Not Applicable | Not Applicable |
| Email Address | Including but not limited to a hashed email address. | No | Not Applicable | Not Applicable | Not Applicable |
| Phone Number | Including but not limited to a hashed phone number. | No | Not Applicable | Not Applicable | Not Applicable |
| Physical Address | Such as a home address, physical address, or mailing address. | No | Not Applicable | Not Applicable | Not Applicable |
| Other User Contact Info | Any other information that can be used to contact the user outside the app. | No | Not Applicable | Not Applicable | Not Applicable |
| Health | Health and medical data, including but not limited to data from the Clinical Health Records API, HealthKit API, MovementDisorderAPIs, health-related human subject research, or other user-provided health or medical data. | No | Not Applicable | Not Applicable | Not Applicable |
| Fitness | Fitness and exercise data, including but not limited to data from the Motion and Fitness API. | No | Not Applicable | Not Applicable | Not Applicable |
| Payment Info | Such as form of payment, payment card number, or bank account number. If your app uses a payment service, the payment information is entered outside your app, and you never have access to it, the information isn't collected and doesn't need to be disclosed. | No | Not Applicable | Not Applicable | Not Applicable |
| Credit Info | Such as credit score. | No | Not Applicable | Not Applicable | Not Applicable |
| Other Financial Info | Such as salary, income, assets, debts, or any other financial information. | No | Not Applicable | Not Applicable | Not Applicable |
| Precise Location | Location at the same or greater resolution as a latitude and longitude with three or more decimal places. | No | Not Applicable | Not Applicable | Not Applicable |
| Coarse Location | Location at lower resolution than a latitude and longitude with three or more decimal places, such as Approximate Location Services. | No | Not Applicable | Not Applicable | Not Applicable |
| Sensitive Info | Such as racial or ethnic data, sexual orientation, pregnancy or childbirth information, disability, religious or philosophical beliefs, trade union membership, political opinion, genetic information, or biometric data. | No | Not Applicable | Not Applicable | Not Applicable |
| Contacts | Such as a list of contacts in the user's phone, address book, or social graph. | No | Not Applicable | Not Applicable | Not Applicable |
| Emails or Text Messages | Including the subject line, sender, recipients, and contents of the email or message. | No | Not Applicable | Not Applicable | Not Applicable |
| Photos or Videos | The user's photos or videos. | No | Not Applicable | Not Applicable | Not Applicable |
| Audio Data | The user's voice or sound recordings. | No | Not Applicable | Not Applicable | Not Applicable |
| Gameplay Content | Such as user-generated content in-game. | No | Not Applicable | Not Applicable | Not Applicable |
| Customer Support | Data generated by the user during a customer support request. | No | Not Applicable | Not Applicable | Not Applicable |
| Other User Content | Any other user-generated content. | No | Not Applicable | Not Applicable | Not Applicable |
| Browsing History | Information about content the user viewed that isn't part of the app, such as websites. | No | Not Applicable | Not Applicable | Not Applicable |
| Search History | Information about searches performed in the app. | No | Not Applicable | Not Applicable | Not Applicable |
| User ID | Such as a screen name, handle, account ID, assigned user ID, customer number, or other user- or account-level ID that identifies a particular user or account. | Yes | Analytics, App Functionality | No | No |
| Device ID | Such as the device's advertising identifier or another device-level ID. | Yes | Analytics, App Functionality | No | No |
| Purchase History | An account's or individual's purchases or purchase tendencies. | No | Not Applicable | Not Applicable | Not Applicable |
| Product Interaction | Such as app launches, taps, clicks, scrolling information, music listening data, video views, saved place in a game, video, or song, or other information about how the user interacts with the app. | Yes | Analytics, App Functionality | No | No |
| Advertising Data | Such as information about the advertisements the user has seen. | No | Not Applicable | Not Applicable | Not Applicable |
| Other Usage Data | Any other data about user activity in the app. | Yes | Analytics, App Functionality | No | No |
| Crash Data | Such as crash logs. | Yes | Analytics, App Functionality | No | No |
| Performance Data | Such as launch time, hang rate, or energy use. | Yes | Analytics, App Functionality | No | No |
| Other Diagnostic Data | Any other data collected to measure technical diagnostics related to the app. | Yes | Analytics, App Functionality | No | No |
| Other Data Types | Any other data types not listed. | No | Not Applicable | Not Applicable | Not Applicable |