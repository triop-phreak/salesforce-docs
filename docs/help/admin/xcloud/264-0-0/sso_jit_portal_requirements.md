---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78c0de0e1b5468d5d8d30d0eeb203d35702753a305a512c42a4baa3c0e686764
title: Just-in-Time SAML Assertion Fields for Portals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_jit_portal_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_portal_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cbe1a0be2302b415212048223a10bd8b9fad92544b712ddecc66243a5372adb
description: With Just-in-Time (JIT) provisioning for portals, you can use a SAML assertion to create customer and partner portal users the first time they log in from an identity provider. Customer portals and partner portals aren’t available for new Salesforce orgs as of Summer ’13. Use JIT provisioning with Experience Cloud instead.
products:
  - Security
release: "264"
---
# Just-in-Time SAML Assertion Fields for Portals

With Just-in-Time (JIT) provisioning for portals, you can use a SAML assertion to create customer and partner portal users the first time they log in from an identity provider. Customer portals and partner portals aren’t available for new Salesforce orgs as of Summer ’13. Use JIT provisioning with Experience Cloud instead.

## Creating Portal Users

The Portal ID and Organization ID must be specified as part of the SAML assertion. You can find these parameters on the company information page for the Salesforce org or portal. Because you can also provision regular users, the Portal ID is used to distinguish between a regular and portal JIT provisioning request. If no Portal ID is specified, then the request is treated as a JIT request for regular platform user.

Here are the requirements for a creating a portal user.

- Specify a Federation ID in the SAML assertion. If the ID belongs to an existing user account, the user account is updated. If the user account is inactive, the user account is updated but left inactive unless User.IsActive in the JIT assertion is set to true. If there’s no user account with that Federation ID, the system creates a user.
- If the portal isn’t self-registration enabled and a default new user profile and role aren’t specified, the User.ProfileId field must contain a valid profile name or ID. In addition, the User.PortalRole field must contain a valid portal role name or ID. Use `Worker` for all portal users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note The User.Role must be null.

## Creating and Modifying Accounts

Create or modify an account by specifying a valid Account ID or both the Account.AccountNumber and Account.Name. The account is created or modified according to these conditions.

- Matching is based on Account.AccountNumber. If multiple accounts are found, an error is displayed. Otherwise, the account is updated.
- If no matching account is found, one is created.
- You must specify the Account.Owner in the SAML assertion and ensure that the field level security for the Account.AccountNumber field is set to visible for this owner’s profile.

## Creating and Modifying Contacts

Create or modify a contact by specifying a valid contact ID in User.Contact or both the Contact.Email and Contact.LastName. Contacts are created or modified according to these conditions.

- Matching is based on Contact.Email. If multiple contacts are found, an error is displayed. Otherwise, the contact is updated.
- If no matching contact is found, one is created.

## Supported Fields for the Portal SAML Assertion

To correctly identify which object to create in Salesforce, you must use a prefix. In the SAML assertion, use the Account prefix for all fields in the Account schema, for example, `Account.AccountId`. And use the Contact prefix for all fields in the Contact schema. In this example, the Contact prefix was added to the Email field name.

```
<saml:Attribute 
   Name="Contact.Email" 
   NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
      <saml:AttributeValue xsi:type="xs:anyType">testuser@123.org</saml:AttributeValue>
</saml:Attribute>
```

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

## Supported User Fields

These User fields are supported for portal users.

- AccountId
- ContactId
- PortalRole (Use `Worker` for all portal users.)

#### See Also

- [Just-in-Time Provisioning for SAML](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_about.htm&release=264.0.0&type=5 "Use Just-in-Time (JIT) provisioning to automatically create a user account in your Salesforce org the first time a user logs in with a SAML identity provider. JIT provisioning can reduce your workload and save time because you don’t provision users or create user accounts in advance.")
- [Just-in-Time SAML Assertion Fields for Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_requirements.htm&release=264.0.0&type=5 "With Just-in-Time (JIT) provisioning, the identity provider sends user information to your Salesforce org in an Attributes statement in a SAML assertion. Work with your identity provider to determine which user information you want to pass to your org and that the Attributes statement is formatted correctly.")
- [Just-in-Time SAML Assertion Fields for Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_community_requirements.htm&release=264.0.0&type=5 "With Just-in-Time (JIT) provisioning for Experience Cloud, you can use a SAML assertion to create Experience Cloud site users the first time they log in from an identity provider. The identity provider sends user information to your Salesforce org in an Attributes statement in a SAML assertion. Work with your identity provider to determine which user information you want to pass to your org and that the Attributes statement is formatted correctly.")