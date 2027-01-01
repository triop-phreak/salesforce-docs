---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9251d2f3b8cb20e6121dea0599f70dabec7a8b792bfac56404ce91a4202a280c
title: Field Service Mobile Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a3c54e231130a189ad3d2bb778e074743cf4fb8f3deef481d9c5690067c17dd
description: Protect and safely store data that is gathered from the Field Service mobile app (Android and iOS).
products:
  - Field Service
release: "264"
---
# Field Service Mobile Security

Protect and safely store data that is gathered from the Field Service mobile app (Android and iOS).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

The Field Service App is built with the Salesforce Mobile SDK. The Salesforce Mobile SDK provides a set of low-level services that include security and authentication to applications that are built using this framework.

For information about data protection regulations and Service Cloud, see [Data Protection and Privacy](https://help.salesforce.com/articleView?id=data_protection_and_privacy.htm&language=en_US).

## Local Encryption at Rest

Encryption boosts the security of your customers’ data and helps you comply with privacy policies, regulatory requirements, and contractual obligations. Shield Platform Encryption and Field Audit Trail are supported for the following fields on work orders, work order line items, and service appointments:

- `Description`
- `Subject`
- `Address` (`Street` and `City` only)

To encrypt these fields, add them to your Encryption Policy in Setup. The Subject and Address fields support both probabilistic and deterministic encryption, while the Description field supports only probabilistic encryption. If Field Audit Trail is enabled, you can set field history data retention policies for the fields whose data you want to retain.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

- Encryption is not supported for the Latitude and Longitude fields, which could be used to pinpoint an address.
- When you encrypt a field, existing values aren’t encrypted. Contact Salesforce for help with encrypting existing data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153840e144">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153840e147">Salesforce App</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153840e150">Field Service App</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d153840e144 ">Offline data</td>

            <td data-label="Salesforce App" class="slds-cell-wrap" style="vertical-align:top;" headers="d153840e147 ">
              <p style="margin-bottom:0;">Offline data is stored using <a href="https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/CoreData/index.html" target="_blank">Core Data</a>, and encrypted using <a href="https://developer.apple.com/documentation/foundation/nsfileprotectioncompleteuntilfirstuserauthentication?language=objc" target="_blank">NSFileProtectionCompleteUntilFirstUserAuthentication</a>. This
                authentication dictates how passcodes are exposed internally to access the offline
                data. The passcode for the offline data is removed from the local keychain when
                Salesforce is closed or running in the background. Salesforce offline data is only
                accessible when the app is open and in the foreground.</p>
            </td>

            <td data-label="Field Service App" class="slds-cell-wrap" style="vertical-align:top;" headers="d153840e150 ">
              <p style="margin-bottom:0;">Data is stored using the Sqlcipher provider for Sqlite3. Cached data is purged
                based on a least-recently-used cache policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d153840e144 ">Files and attachments</td>

            <td data-label="Salesforce App" class="slds-cell-wrap" style="vertical-align:top;" headers="d153840e147 ">
              <p style="margin-bottom:0;">Files and attachments are stored on the device’s file system in a
                double-encrypted format. The device’s hardware encryption encrypts the files while
                the device is locked. In addition, Salesforce encrypts using an AES algorithm
                (128-bit block size and 256-bit key size). When the file is viewed, there's a
                temporary unencrypted copy kept on the file system (removed when the 'viewing'
                operation is complete).</p>
            </td>

            <td data-label="Field Service App" class="slds-cell-wrap" style="vertical-align:top;" headers="d153840e150 ">
              <p style="margin-bottom:0;">Files are stored in an iOS sandboxed directory and are also encrypted by
                application encryption. While viewing, files are temporarily unencrypted in
                another sandbox directory, but are erased when the app is in the background or
                when the viewer is dismissed. Also, the temp directory is cleaned when the
                application is launched.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d153840e144 ">Chatter feed data</td>

            <td data-label="Salesforce App" class="slds-cell-wrap" style="vertical-align:top;" headers="d153840e147 ">
              <p>Feed data is stored using <a href="https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/CoreData/index.html" target="_blank">Core Data</a>, and encrypted using <a href="https://developer.apple.com/documentation/foundation/nsfileprotectioncompleteuntilfirstuserauthentication?language=objc" target="_blank">NSFileProtectionCompleteUntilFirstUserAuthentication</a>. This
                authentication dictates how passcodes are exposed internally to access the feed
                data. The passcode for the feed data is removed from the local keychain when
                Salesforce is closed or running in the background. Salesforce feed data is only
                accessible when the app is open and in the foreground.</p>
              <p style="margin-bottom:0;">Also, the feed data storage is time-based. The feed cache purges items older than
                one week, unless the remainder of feed items is fewer than 25 items. Also feeds
                that have more than 500 items have their excess items removed.</p>
            </td>

            <td data-label="Field Service App" class="slds-cell-wrap" style="vertical-align:top;" headers="d153840e150 ">
              <p>All Chatter feed data is stored with the Sqlcipher provider for Sqlite3. Cached
                data is purged based on a least-recently-used cache policy.</p>
              <p style="margin-bottom:0;">In addition, Feed functionality is provided by a shared component, which makes
                the experience on iOS and Android the same.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d153840e144 ">User authentication</td>

            <td data-label="Salesforce App" class="slds-cell-wrap" style="vertical-align:top;" headers="d153840e147 ">
              <p>The Salesforce mobile app supports certificate-based login, whereby the customer
                can push a unique certificate to the device using Mobile Device Management (MDM).
                The certificate can authenticate the user to Salesforce.</p>
              <p>Alternatively, Salesforce’s Lightning Login feature has multifactor
                authentication from the Salesforce Authenticator app. The factors are:</p>
              <ul>
                <li>What you have: The mobile device</li>

                <li>What you are: If fingerprint biometrics is enabled on the device</li>

                <li>What you know: if the device is enabled for PIN-based login.</li>

              </ul>
              <p style="margin-bottom:0;">Lightning Login is only enabled on devices that have either PIN or fingerprint
                enabled.</p>
            </td>

            <td data-label="Field Service App" class="slds-cell-wrap" style="vertical-align:top;" headers="d153840e150 ">
              <p style="margin-bottom:0;">Certificate-based authentication is a function of the Identity Provider. Files
                are stored in the application directory and are encrypted using application
                encryption. The files are decrypted while viewing and deleted after the view
                operation is complete. The directory is cleared when the user logs out.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Server-Side Encryption at Rest

Salesforce provides encryption abilities for data at rest on the Salesforce servers. The Platform Encryption feature allows customers to create policies at the field-level to encrypt sensitive data. This feature supports custom objects, and a subset of standard fields on standard objects. As of the time of this writing, encryption is supported for some fields on the following standard objects: Account, Contact, Opportunity, Lead, Case, and Case Comment.

Custom fields on these or other objects can be encrypted assuming that they use data types that can be encrypted.

## Encrypting Data in Transit

Data transmitted to and from the Salesforce server is protected using SSL. Authentication, access controls, and digital signatures are protected using SHA-256.

## Trusted IP Ranges

Logins to the Field Service mobile app can be restricted to specific trusted IP ranges, which is also true for the Salesforce mobile app. You can implement this using a Virtual Private Network (VPN) solution on mobile devices. After logging in to VPN, users can log in to the app. Afterwards, the user can log in to Salesforce.

## Device Identification

Salesforce is piloting a new feature to track device fingerprints accessing the Salesforce services. The feature supports the ability to see who logged in with a particular device and to revoke access to specific devices.

## Handling Sensitive Data

To prevent leakage of sensitive data, Salesforce apps support four settings to limit data exfiltration on a mobile device.

- **DISABLE\_EXTERNAL\_PASTE** : Allows users to copy-and-paste data _within the app_, but prevents users from pasting data copied from the app to other apps or OS features.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note This feature does not work on Samsung phones (and other manufacturers of Android phones) where a custom clipboard implementation is used or on any screens that show Lightning web components.
- **FORCE\_EMAIL\_CLIENT\_TO** : If a user taps on an email action within the app, the user is directed to the email app specified in the attribute value.
- **SHOW\_OPEN\_IN** : Prevents users from opening files in applications outside of the app.
- **SHOW\_PRINT** : Used to disable printing from within the app.

The following table shows the level of support for these features in the Field Service mobile app as well as the Salesforce mobile app.

  
| Setting | Salesforce App | Field Service App |
| --- | --- | --- |
| DISABLE\_EXTERNAL\_PASTE | Supported | Supported (Default: FALSE) |
| FORCE\_EMAIL\_CLIENT\_TO | Supported | Not supported |
| SHOW\_OPEN\_IN | Supported | Supported (Default: TRUE) |
| SHOW\_PRINT | Supported | Not supported |

The Field Service Mobile app settings are non-restrictive by default. To change a setting from the default value, go to Setup. Enter Connected Apps in the Quick Find box, select **Manage Connected Apps**, then click the name of the Field Service connected app. Update the attribute from the Custom Attributes section on the connected app page.

## Mobile Device Management

Salesforce provides an extra level of security compliance with the most popular Mobile Device Management (MDM) suites. Both Android and iOS, with an MDM, give you enhanced functionality for distribution and control over your users’ devices. The enhanced security functions, when you combine Salesforce with an MDM, include certificate-based authentication and automatic custom host provisioning.

  
| MDM | Salesforce App | Field Service App |
| --- | --- | --- |
| RequireCertAuth | Supported | Supported |
| AppServiceHosts | Supported | Supported |
| AppServiceHostLabels | Supported | Supported |
| OnlyShowAuthorizedHosts | Not supported | Not supported |
| ClearClipboardOnBackground | Supported | Supported |

#### See Also

- [Encrypt New Data in Fields](https://help.salesforce.com/articleView?id=security_pe_enable_standard_fields.htm&language=en_US)
- [Which Standard Fields and Data Elements Can I Encrypt?](https://help.salesforce.com/articleView?id=security_pe_standard_fields.htm&language=en_US)
- [Field Audit Trail Implementation Guide](https://resources.docs.salesforce.com/212/latest/en-us/sfdc/pdf/field_history_retention.pdf)
- [Mobile App Security](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security.htm&language=en_US)