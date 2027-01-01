---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcb6880fbfaffecfc69ef2e1895f7d2ce99fe93fad9229e3f2c1a68165a7e56e
title: Create a Passkey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/register_built_in_authenticator.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e66f0c8c86fed4bda44cffb151503c054a678a0f2b0e4b8e272105fab703632
description: "For a secure, fast, and easy login with multi-factor authentication (MFA), create a passkey, also known as a built-in authenticator. With passkeys, you have multiple ways to log in: fingerprint or facial scanners on your device, physical security keys, a device PIN or password, or password managers. Some passkeys work only on the device where you set them up. If you set up a device-bound passkey on your laptop, you can’t use it to log in from your phone. If you log in to Salesforce from multiple devices, set up your passkeys so that you can access your account anywhere."
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create a Passkey

For a secure, fast, and easy login with multi-factor authentication (MFA), create a passkey, also known as a built-in authenticator. With passkeys, you have multiple ways to log in: fingerprint or facial scanners on your device, physical security keys, a device PIN or password, or password managers. Some passkeys work only on the device where you set them up. If you set up a device-bound passkey on your laptop, you can’t use it to log in from your phone. If you log in to Salesforce from multiple devices, set up your passkeys so that you can access your account anywhere.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

Starting in the summer of 2026, Salesforce enforces the requirement to log in with multi-factor authentication (MFA). With MFA enforcement, you see a prompt to create a passkey when you log in. You see this prompt only if you don’t have a registered MFA verification method yet.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note If you're locked out of your account and need help with passkey issues, see [Troubleshoot Passkey Issues](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_bia.htm&language=en_US).

![Create a Passkey prompt after login](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/create_passkey_prompt_non_admin_.png)

Before you create a passkey, keep these things in mind.

- Use a browser that supports passkeys: Chrome, Edge, Firefox, or Safari.
- Passkeys require a way to verify your identity. Many common devices and operating systems support passkeys.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note Some companies restrict the ways that you can use passkeys. Contact your Salesforce admin or company IT department for more information.
    
    - Apple device users: A password-protected user account, Face ID, Touch ID, or another method supported by your [Mac](https://support.apple.com/guide/passwords/passkeys-mchl4af65d1a/mac), [iPhone](https://support.apple.com/guide/iphone/use-passkeys-to-sign-in-to-websites-and-apps-iphf538ea8d0/ios), or other Apple device.
    - Windows users: [Windows Hello](https://support.microsoft.com/en-us/windows/security/configure-windows-hello) with a PIN, fingerprint scanner, or face scanner.
    - A physical security key, such as a YubiKey or Titan key.
    - Another device, such as a phone or tablet, that supports passkeys. On some browsers, devices, and operating systems, you can use your other device to log in. Use your phone or tablet to scan a QR code that appears on the device where you want to log in. Then verify your identity by using the passkey on your phone or tablet.
- If you log in to Salesforce from multiple devices, set up your passkeys for cross-device use. Otherwise, to log in from other devices, you need a temporary verification code from your admin. To set up passkeys for cross-device use, use password managers (synced passkeys), physical security keys, or another device that supports passkeys for QR code login. Alternatively, set up separate passkeys on each device where you log in to Salesforce.
- To register a passkey on a new device, log in to Salesforce on that device first. The initial login requires a secondary verification method or a temporary verification code from your admin.
- Salesforce sends you an email notification when a new passkey is added to your Salesforce account.
- You can add up to five passkeys per user account.

Quick links to set up steps:

- [Create Synced Passkeys with Password Managers](https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&release=264.0.0&type=5)
- [Use a Passkey on Another Device (QR Code Login)](https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&release=264.0.0&type=5)
- [Create a Passkey on a Physical Security Key](https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&release=264.0.0&type=5)
- [Create a Passkey on Your Device (Device-Bound)](https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&release=264.0.0&type=5 "Create a passkey that uses an authenticator that’s built into your device. Depending on your device, these authenticators include Touch ID, Face ID, Windows Hello, and device PINs or passwords. You can use device-bound passkeys only on the device where you set them up.")
- [Create Device-Bound Passkeys on Each of Your Devices](https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&release=264.0.0&type=5)

## Create Synced Passkeys with Password Managers

Before you start, determine what password manager you want to use. Some operating systems and browsers have built-in password managers that are already enabled for you and that don’t require extra setup, such as these options:

- [Google Password Manager](https://support.google.com/chrome/answer/6208650)
- [Apple Passwords (iCloud Keychain)](https://support.apple.com/en-us/120758)
- [Microsoft Password Manager](https://support.microsoft.com/en-us/accounts-billing/manage/view-or-edit-your-passwords-in-microsoft-password-manager)

You can also use third-party tools, such as these common password managers:

- [1Password](https://1password.com/product/passkeys)
- [Bitwarden](https://bitwarden.com/passwordless-passkeys/)
- [Dashlane](https://www.dashlane.com/passkeys)
- [Keeper](https://docs.keeper.io/user-guides/passkeys)
- [LastPass](https://www.lastpass.com/features/passkeys)

1. Set up your password manager of choice and make sure that you’re logged in to that password manager.
2. On your Salesforce login page, enter your username and password. Or, if you’re already logged in, go to the Passkeys page in your personal settings and click **Add Passkey**.
3. If prompted, verify your identity.
4. At the prompt to create a passkey, click **Create Passkey**.
    
    Your browser, device, or operating system prompts you to verify your identity and save your passkey. With synced passkeys, your password manager can prompt you to set up and save the passkey.
5. Follow the on-screen prompts to finish setting up and saving your passkey.
6. To test your synced passkey, log in to Salesforce on another device. Make sure that you’re logged in to your password manager on the new device.

## Use a Passkey on Another Device (QR Code Login)

You can use a passkey on another device, such as a phone or tablet, to scan a QR code and log in on your computer. With this option, you can easily log in from multiple devices as long as you have the phone or tablet that stores the passkey.

1. On your first device, such as your phone or tablet, set up a passkey such as Touch ID, Face ID, or a device PIN. Don’t worry about logging in to your Salesforce account for this step—all you need is a passkey set up on the device itself. Here are the steps for [iPhone](https://support.apple.com/guide/iphone/use-passkeys-to-sign-in-to-websites-and-apps-iphf538ea8d0/ios) and [Android](https://support.google.com/android/answer/14124480).
2. On your second device, such as your desktop, go to the Salesforce login page and enter your username and password. Or, if you’re already logged in, go to the Passkeys page in your personal settings and click **Add Passkey**.
3. If prompted, verify your identity.
4. When your browser, device, or operating system prompts you to create a passkey, look for an option to use a phone, tablet, security key, or QR code. If you don’t see a QR code right away, check if the prompt includes other options.
    
    For example, on Google Chrome, you see “Save another way” (1).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note These screenshots are examples. Your setup experience can look different depending on your browser, device, or operating system.
    
    ![Example passkey browser prompt in Google Chrome with the option to Save another way.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/passkey_qr_save_1.png)
    
    From there, you can select the option to use a phone, tablet, or security key (2), which shows a QR code (3).
    
    ![Example passkey browser prompt in Google Chrome with the option to use a phone, tablet, or security key](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/passkey_qr_save_2.png)
    
    ![Example passkey browser prompt in Google Chrome.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/passkey_qr_save_3.png)
5. Use your first device (phone or tablet) to scan the QR code.
6. At the prompt, verify your identity by using the passkey on your first device.
    
    On your second device, you’re now logged in.

## Create a Passkey on a Physical Security Key

Store new passkeys on physical security keys, such as YubiKeys or Titan keys. Then use your passkey to log in on any device that supports the physical security key.

1. Have your security key in hand so that you’re ready to insert it when prompted. If you wait too long, your registration attempt can time out.
2. On your Salesforce login page, enter your username and password. Or, if you’re already logged in, go to the Passkeys page in your personal settings and click **Add Passkey**.
3. If prompted, verify your identity.
4. At the prompt to create a passkey, click **Create Passkey**.
5. When your browser, device, or operating system prompts you to use your passkey, insert your security key into the appropriate port on your computer or mobile device. If it has a button, touch the button. Security keys aren’t biometric devices, even though some have a button that requires your touch to activate the device.
    
    If you don’t see a security key option right away, check if the prompt includes other options. For example, on Google Chrome, select **Save another way** and then look for an option to use a security key. Sometimes, security keys are grouped with phones and tablets.
6. Follow the on-screen prompts to finish setting up and saving the passkey on your security key.
7. To test your security key, use it to log in from a new device.

## Create a Passkey on Your Device (Device-Bound)

Create a passkey that uses an authenticator that’s built into your device. Depending on your device, these authenticators include Touch ID, Face ID, Windows Hello, and device PINs or passwords. You can use device-bound passkeys only on the device where you set them up.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_warning.png)

Warning If you log in to Salesforce from multiple devices, set up synced passkeys instead.

1. On your Salesforce login page, enter your username and password. Or, if you’re already logged in, go to the Passkeys page in your personal settings and click **Add Passkey**.
2. If prompted, verify your identity.
3. At the prompt to create a passkey, click **Create Passkey**.
    
    Your browser, device, or operating system prompts you to verify your identity by using a fingerprint or facial scanner on your device, or a device PIN or password. If your operating system or browser has a built-in password manager, it can prompt you to save your passkey there too. With this option, you can use your saved passkey on other devices where you’re logged in to your password manager.
4. Follow the on-screen prompts to finish creating your passkey.
    
    The next time you log in, enter your username and password, and then use your passkey.

## Create Device-Bound Passkeys on Each of Your Devices

Set up device-bound passkeys on every device where you log in to Salesforce. After you create a passkey on your first device, you need a temporary code from a Salesforce admin to set up passkeys on the rest of your devices.

1. On your first device, go to your Salesforce login page and enter your username and password. Or, if you’re already logged in, go to the Passkeys page in your personal settings and click **Add Passkey**.
2. If prompted, verify your identity.
3. At the prompt to create a passkey, click **Create Passkey**.
    
    Your browser, device, or operating system prompts you to verify your identity by using a fingerprint or facial scanner on your device, or a device PIN or password.
4. For each new device where you want to set up a passkey.
    
    1. Get a new temporary verification code from a Salesforce admin to log in. See [Access Your Account When You Can’t Use a Passkey](https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkey_account_lockout.htm&language=en_US).
        
        Without a temporary code, Salesforce prompts you to use the passkey on your first device, which doesn’t work on your new device.
    2. After you log in on the device, go to the Passkeys page in your personal settings and click **Add Passkey**. Then follow the on-screen prompts to create your passkey.
    
    Each passkey remains bound to the device where you set it up.

#### See Also

- [What Is Multi-Factor Authentication?](https://help.salesforce.com/s/articleView?id=xcloud.basics_identity_mfa.htm&release=264.0.0&type=5 "Faced with rising threats like phishing attacks, credential stuffing, and account takeovers, we all want to keep our online accounts and data secure. Multi-factor authentication (MFA) is one of the easiest and most effective ways to do that because it requires multiple pieces of identity evidence each time you log in. MFA is so important, Salesforce requires it for all logins to the user interface.")
- [Methods for Verifying Your Identity](https://help.salesforce.com/s/articleView?id=xcloud.activating_computer.htm&release=264.0.0&type=5 "To protect your user account and business data from unauthorized access, Salesforce requires multi-factor authentication (MFA) for an extra layer of security when you log in. In addition to entering your username and password, you’re also prompted to provide a verification method that helps prove your identity. You can register several types of verification methods for your account, including authenticator apps, built-in authenticators, and physical security keys. You can also use a registered verification method if you receive a device activation challenge because you’re logging in from a browser or IP address that Salesforce doesn’t recognize.")
- [Built-In Authenticators for MFA](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_bia.htm&type=5&language=en_US)
- [Device Activation](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_identity_verification.htm&type=5&language=en_US)