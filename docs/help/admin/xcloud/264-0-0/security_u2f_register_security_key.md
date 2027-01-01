---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78ffed4cd9b3c871618414c94399177336698814197df8fc67b62641520d9fd7
title: Register a Security Key as an Identity Verification Method for Salesforce Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_u2f_register_security_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_u2f_register_security_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e28e3b0397f44182694c983deca4100b57703570f23ce8bd3496ddba305f04e
description: Register a physical security key so you can use it to verify your identity when logging in with multi-factor authentication (MFA) or if you receive a device activation challenge. You can use security keys that support the WebAuthn (FIDO2) or Universal Second Factor (U2F) standards. The registration process sets up your security key as a personal verification by creating a connection between your Salesforce account and the key. If you don’t see this option, talk to your Salesforce admin about enabling it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Register a Security Key as an Identity Verification Method for Salesforce Orgs

Register a physical security key so you can use it to verify your identity when logging in with multi-factor authentication (MFA) or if you receive a device activation challenge. You can use security keys that support the WebAuthn (FIDO2) or Universal Second Factor (U2F) standards. The registration process sets up your security key as a personal verification by creating a connection between your Salesforce account and the key. If you don’t see this option, talk to your Salesforce admin about enabling it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Most major browsers support WebAuthn security keys. Chrome version 41 or later and Microsoft Edge Chromium are the only browsers that natively support U2F.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_tip.png)

Tip See if your company is providing security keys for MFA logins. If not, you can use a personal security key.

If you didn’t register a verification method before MFA was turned on for your org, you’re prompted to do so when you log in. Follow the onscreen instructions to select and register a security key, using Step 1 and Steps 5 through 6 here for extra guidance. If you’re already logged in, you can register a security key from your personal settings in Salesforce by following these steps.

1. Have your U2F or WebAuthn security key in hand so that you’re ready to insert it when prompted. If you wait too long, your registration attempt can time out.
2. From your personal settings, enter Advanced User Details in the Quick Find box, and then select **Advanced User Details**. No results? Enter Personal Information in the Quick Find box, and then select **Personal Information**.
3. Click **Register** next to the Security Key (U2F or WebAuthn) field.
    
    If you don’t see this option, your Salesforce admin hasn’t enabled it for your org.
4. For security purposes, you’re prompted to log in to your account.
5. At the prompt, insert your security key into the appropriate port on your computer or mobile device. If it has a button, touch the button.
    
    Security keys aren’t biometric devices, even though some have a button that requires your touch to activate the device.
6. After successful registration, click **Continue** to dismiss the confirmation message.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note To help keep your account secure, we send you an email notification whenever a new identity verification method is added to your Salesforce account.

Your security key is now registered as a verification method. When logging in with MFA and Salesforce asks you to verify your identity, insert the key (and touch the button if there is one). The security key generates the required credentials, and the browser passes them on to Salesforce to complete the verification.

#### See Also

- [What Is Multi-Factor Authentication?](https://help.salesforce.com/s/articleView?id=xcloud.basics_identity_mfa.htm&release=264.0.0&type=5 "Faced with rising threats like phishing attacks, credential stuffing, and account takeovers, we all want to keep our online accounts and data secure. Multi-factor authentication (MFA) is one of the easiest and most effective ways to do that because it requires multiple pieces of identity evidence each time you log in. MFA is so important, Salesforce requires it for all logins to the user interface.")
- [Methods for Verifying Your Identity](https://help.salesforce.com/s/articleView?id=xcloud.activating_computer.htm&release=264.0.0&type=5 "To protect your user account and business data from unauthorized access, Salesforce requires multi-factor authentication (MFA) for an extra layer of security when you log in. In addition to entering your username and password, you’re also prompted to provide a verification method that helps prove your identity. You can register several types of verification methods for your account, including authenticator apps, built-in authenticators, and physical security keys. You can also use a registered verification method if you receive a device activation challenge because you’re logging in from a browser or IP address that Salesforce doesn’t recognize.")
- [Security Keys for MFA](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_securitykey.htm&type=5&language=en_US)
- [Device Activation](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_identity_verification.htm&type=5&language=en_US)