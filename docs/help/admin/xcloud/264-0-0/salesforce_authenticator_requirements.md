---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aabf2dfa0ff698b7a04a01c061a8de572e9f7b18edf6c2bfd4893b77f50837d7
title: Requirements for Salesforce Authenticator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ba009f8b4d627a783d3f7d99163e0426889f9c92bb42f3bc44ebe43d59f517e
description: The Salesforce Authenticator mobile app is supported on various mobile platforms, with some device, operating system, and mobile browser requirements. You need an Internet connection to communicate with Salesforce for user verifications of account activity and location-based automated verifications. The app generates verification codes as time-based one-time passwords, or TOTPs without an Internet connection on your mobile device, so you can still log in to your other accounts when you're offline.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Requirements for Salesforce Authenticator

The Salesforce Authenticator mobile app is supported on various mobile platforms, with some device, operating system, and mobile browser requirements. You need an Internet connection to communicate with Salesforce for user verifications of account activity and location-based automated verifications. The app generates verification codes as time-based one-time passwords, or TOTPs without an Internet connection on your mobile device, so you can still log in to your other accounts when you're offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Authenticator setup available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-factor authentication with Salesforce Authenticator available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

## Supported Devices and Browsers

Salesforce Authenticator is supported in portrait orientation in these environments.

  
| Salesforce Authenticator App | Supported Devices | Supported Mobile Operating Systems |
| --- | --- | --- |
| iOS, v4.3.0 or later | iPhone XR or later models | iOS 14.0 or later |
| Android, v4.3.0 or later | Android phones | Android 9.0 or later |

For optimal Salesforce Authenticator performance, we recommend keeping your mobile device’s operating system updated and upgrading to a late model device as allowed by your mobile plan. Future Salesforce versions sometimes require removing support for older operating systems, and sometimes newer operating system releases don’t perform well on older devices.

## Salesforce Editions and Licenses

These Salesforce editions and user license types allow the use of Salesforce Authenticator for identity verification and multi-factor authentication.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">Salesforce Editions</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Essentials Edition</li>

                <li>Group Edition</li>

                <li>Professional Edition</li>

                <li>Enterprise Edition</li>

                <li>Performance Edition</li>

                <li>Unlimited Edition</li>

                <li>Developer Edition</li>

                <li>Contact Manager Edition</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Database.com Edition isn’t supported.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">User License Types</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Salesforce users</li>

                <li>Salesforce Platform and Salesforce users</li>

                <li>Customer Community, Customer Community Plus, and Partner Community external
                  users</li>

                <li>Portal users who are a member of a Salesforce community</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">These user license types aren’t supported: portal users (unless a member of a
              Salesforce community), Database.com users, Sites and Site.com users, and WDC
              users.</td>

          </tr>
        </tbody>
      </table>

## Wireless Connection

Salesforce Authenticator needs a Wi-Fi or cellular network connection to communicate with Salesforce. For cellular connections, a 3G network or faster is required. For the best performance, we recommend using Wi-Fi or LTE. Salesforce Authenticator generates valid verification codes when your device is offline, so you can still use it to log in to your other accounts. You can also view your activity history and list of trusted locations when the device is offline.