---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21eeae1d802117e53070101621630e673d92d9893ef231718f3ec20a484e0afe
title: Troubleshoot When a User Can't Create a Passkey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mfa_passkey_troubleshoot_user_os_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkey_troubleshoot_user_os_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aeafbc267d82c811ca92894fab306900c90ecf21eedac1062f102681849e4cf8
description: Help users resolve passkey registration issues with their browser, device, or operating system after they select Create Passkey.
products:
  - Security
release: "264"
---
# Troubleshoot When a User Can't Create a Passkey

Help users resolve passkey registration issues with their browser, device, or operating system after they select Create Passkey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20094e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20094e58 ">(Salesforce admins) To view identity verification settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20094e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Users can encounter this issue in these ways.

- The browser prompt times out or shows This device cannot be used.
- Nothing happens after the user clicks Create Passkey in the passkey prompt.
- After the user selects Cancel in the browser dialog, an error message prevents them from continuing.

## Passkey Requirements

Using a passkey requires a supported browser, device, and operating system.

- A supported browser: Chrome, Edge, Firefox, or Safari.
- At least one way for the user to verify their identity:
    - Apple device users: A password-protected user account, Face ID, Touch ID, or another method supported by your [Mac](https://support.apple.com/guide/passwords/passkeys-mchl4af65d1a/mac), [iPhone](https://support.apple.com/guide/iphone/use-passkeys-to-sign-in-to-websites-and-apps-iphf538ea8d0/ios), or other Apple device.
    - Windows users: [Windows Hello](https://support.microsoft.com/en-us/windows/security/configure-windows-hello) with a PIN, fingerprint scanner, or face scanner.
    - A physical security key, such as a YubiKey or Titan key.
    - Another device, such as a phone or tablet, that supports passkeys. On some browsers, devices, and operating systems, you can use your other device to log in. Use your phone or tablet to scan a QR code that appears on the device where you want to log in. Then verify your identity by using the passkey on your phone or tablet.

## Users: Verify Passkey Requirements

Verify that your browser, device, and operating system support passkeys for MFA.

1. Confirm that you use a supported browser: Chrome, Edge, Firefox, or Safari.
2. Confirm that your device and operating system support passkeys. For instructions, see the documentation for [macOS](https://support.apple.com/guide/passwords/passkeys-mchl4af65d1a/mac) and [Windows](https://support.microsoft.com/en-us/accounts-billing/security/create-save-passkey).
3. If your current device doesn’t support passkeys, and you don’t have a hardware security key, check whether you have another device that supports passkeys. For example, use a phone or tablet with a device PIN or Face ID to log in to your Salesforce account on another device.
4. For detailed steps to create a passkey, see [Create a Passkey](https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&language=en_US).

## Admins: Understand Org-Level Passkey Settings

Passkeys are enabled at the org level. As part of MFA enforcement, Salesforce sets the verification method settings on the Identity Verification page in Setup. Admins don’t need to configure these settings.

- “Let users verify their identity with a built-in authenticator (passkey) such as Touch ID or Windows Hello”: on.
- “Let users verify their identity with a physical security key (passkey) such as U2F or WebAuthn”: on.
- “Show all permitted verification method options for MFA registration”: off. With this setting off, MFA registration begins with passkeys instead of showing all verification methods.

#### See Also

- [Troubleshoot Passkey Issues](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_bia.htm&release=264.0.0&type=5 "When employee users log in and register for multi-factor authentication (MFA), passkeys are the default option. Identify and resolve issues with passkey prompts, setup, login, and more.")