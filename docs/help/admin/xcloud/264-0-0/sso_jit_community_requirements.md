---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 949d5f2fc890862c637dc0401ee2cde080659a13ee8839c35b85140a7a61dfc3
title: Just-in-Time SAML Assertion Fields for Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_jit_community_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_community_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80569eef242f42eff9dc751e7f281883f0160668e0227d98afc9249c23daaa45
description: With Just-in-Time (JIT) provisioning for Experience Cloud, you can use a SAML assertion to create Experience Cloud site users the first time they log in from an identity provider. The identity provider sends user information to your Salesforce org in an Attributes statement in a SAML assertion. Work with your identity provider to determine which user information you want to pass to your org and that the Attributes statement is formatted correctly.
products:
  - Security
release: "264"
---
# Just-in-Time SAML Assertion Fields for Experience Cloud

With Just-in-Time (JIT) provisioning for Experience Cloud, you can use a SAML assertion to create Experience Cloud site users the first time they log in from an identity provider. The identity provider sends user information to your Salesforce org in an Attributes statement in a SAML assertion. Work with your identity provider to determine which user information you want to pass to your org and that the Attributes statement is formatted correctly.

## SAML Single Sign-On Settings

Configure SAML single sign-on (SSO) with Salesforce as the service provider, and enable JIT provisioning. Set the values for your configuration, as needed, and include these values specific to your site for JIT provisioning.

- Check User Provisioning Enabled.
    - Just-in-Time provisioning requires a Federation ID in the user type. In SAML User ID Type, select **Assertion contains the Federation ID from the User object**.
    - If your identity provider previously used the Salesforce username, communicate to them that they must use the Federation ID.
- The Entity ID must be unique across your org and begin with `https`. You can’t have two SAML configurations with the same Entity ID in one org. Specify whether you want to use the base domain (https://saml.salesforce.com) or the site URL (https://acme.my.site.com/customers) for the **Entity ID**. Share this information with your identity provider.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)
    
    Tip Generally, use the site URL as the entity ID. If you’re providing Salesforce to Salesforce services, you must specify the site URL.
    
    If you’re not using enhanced domains, your org’s Experience Cloud sites URL is different. For details, see My Domain URL Formats in Salesforce Help.
- In SAML User ID Type, select **Assertion contains the Federation ID from the User object**. If your identity provider previously used the Salesforce username, communicate to them that they must use the Federation ID.=

## Recipient URLs

The SAML assertion needs a Recipient URL. This URL is the Site Login URL from the SAML Single Sign-On Settings detail page. The URL is in this form.

```
https://domainName/login?so=orgID
```

For example, `Recipient="https://acme.my.site.com/customers/login?so=00DD0000000JsCM"` where `acme.my.site.com/customers` is the site home page and `00DD0000000JsCM` is the Organization ID.

If an Assertion Decryption Certificate has been uploaded to the org’s SAML Single Sign-On Settings, include the certificate ID in the URL using the `sc` parameter. For example, `Recipient="https://acme.my.site.com/customers/login?so=00DD0000000JsCM&sc=0LE000000Dp"` where `0LE000000Dp` is the certificate ID.

## Federation IDs

Salesforce attempts to match the Federation ID in the subject of the SAML assertion to the User.FederationIdentifier field of an existing user record. Salesforce can also use the attribute element to match, depending on how the SAML Identity Location is defined in the SAML Single Sign-On Settings.

If a matching user record is found, Salesforce uses the attributes in the SAML assertion to update the specified fields. If a user with a matching user record isn’t found, Salesforce searches the contacts for a match based on the Contact ID (`User.Contact`) or email (`Contact.Email`). `Contact.Email` and `Contact.LastName` are both required properties when `User.Contact` isn’t specified, but matching is only based on `Contact.Email` when both properties exist.

If a matching contact record is found, Salesforce uses the attributes in the SAML assertion to update the specified contact fields and then inserts a new user record. If a matching contact record isn’t found, then Salesforce searches the accounts for a match based on the `Contact.Account` or `Account.AccountNumber` specified in the SAML assertion. `Account.AccountNumber` and `Account.Name` are required properties when `Contact.Account` isn’t specified, but matching is only based on `Account.AccountNumber` when both properties exist.

If a matching account record is found, Salesforce inserts a new user record and updates the account records based on the attributes provided in the SAML assertion. If a matching account record isn’t found, Salesforce inserts new account, contact, and user records based on the attributes provided in the SAML assertion.​

If the user account is inactive, the user account is updated but left inactive unless User.IsActive in the JIT assertion is set to true. If there’s no user account with that Federation ID, the system creates a user.

## Profile Name and ID

If the site doesn’t have self-registration enabled and a default new user profile and role aren’t specified, the User.ProfileId field must contain a valid profile name or ID.

## Supported Fields for the Site SAML Assertion

To correctly identify which object to create in Salesforce, you must use a prefix. In the SAML assertion, use the Account prefix for all fields in the Account schema, for example, `Account.AccountId`. And use the Contact prefix for all fields in the Contact schema. In this example, the Contact prefix was added to the Email field name.

```
<saml:Attribute 
   Name="Contact.Email" 
   NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
      <saml:AttributeValue xsi:type="xs:anyType">testuser@123.org</saml:AttributeValue>
</saml:Attribute>
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Salesforce also supports custom fields on the User object in the SAML assertion. Any attribute in the assertion that starts with `User` is parsed as a custom field. For example, the attribute `User.NumberOfProductsBought__c` in the assertion is placed into the field NumberOfProductsBought for the provisioned user. Custom fields aren’t supported for Accounts or Contacts.

## Supported Account Fields

In addition to the standard User attributes supported for regular SAML JIT users, these Account attributes are also supported. For example, specifying an `Account.Phone` attribute in the assertion updates the account’s Phone field on the corresponding Account object.

- Name
- AccountNumber
- BillingCity
- BillingCountry
- BillingPostalCode
- BillingState
- BillingStreet
- Owner (The Owner field on the Account object is Account.OwnerId in the API.)
- AnnualRevenue
- Description
- NumberOfEmployees
- Fax
- Industry
- Ownership
- Phone
- Rating
- ShippingAddress (The Shipping Address field is a compound field.)
- ShippingCity
- ShippingCountry
- ShippingPostalCode
- ShippingState
- ShippingStreet
- Sic
- TickerSymbol
- Website

## Supported Contact Fields

These Contact fields are supported.

- Account (This value is the Account Name field on the Contact object and Account.Name in the API.)
- Email
- FirstName
- LastName
- Phone
- CanAllowPortalSelfReg
- AssistantName
- AssistantPhone
- Birthdate
- Owner (This value is the Contact Owner field on the Contact object and Contact.OwnerId in the API.)
- Department
- Description
- DoNotCall
- HasOptedOutOfEmail
- Fax
- HasOptedOutOfFax
- HomePhone
- LastCUUpdatetDate (This value is the Last Modified By field on the Contact object and Contact.LastModifiedDate in the API.)
- LeadSource
- MailingAddress (The Mailing Address field is a compound field.)
- MailingCity
- MailingCountry
- MailingPostalCode
- MailingState
- MailingStreet
- MobilePhone
- Salutation
- OtherAddress (The OtherAddress field is a compound field.)
- OtherCity
- OtherCountry
- OtherPostalCode
- OtherState
- OtherStreet
- OtherPhone
- Title

#### See Also

- [Just-in-Time Provisioning for SAML](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_about.htm&release=264.0.0&type=5 "Use Just-in-Time (JIT) provisioning to automatically create a user account in your Salesforce org the first time a user logs in with a SAML identity provider. JIT provisioning can reduce your workload and save time because you don’t provision users or create user accounts in advance.")
- [Just-in-Time SAML Assertion Fields for Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_requirements.htm&release=264.0.0&type=5 "With Just-in-Time (JIT) provisioning, the identity provider sends user information to your Salesforce org in an Attributes statement in a SAML assertion. Work with your identity provider to determine which user information you want to pass to your org and that the Attributes statement is formatted correctly.")