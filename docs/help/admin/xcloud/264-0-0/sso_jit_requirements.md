---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47978c5b261beb2c0004eefca20f51488fbb47be5d1d0224398bc144ff6da8c5
title: Just-in-Time SAML Assertion Fields for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_jit_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da90ae5a012ded8fe3bf36b575b0bd1ee46df46f0aff4081553c328d72292f1a
description: With Just-in-Time (JIT) provisioning, the identity provider sends user information to your Salesforce org in an Attributes statement in a SAML assertion. Work with your identity provider to determine which user information you want to pass to your org and that the Attributes statement is formatted correctly.
products:
  - Security
release: "264"
---
# Just-in-Time SAML Assertion Fields for Salesforce

With Just-in-Time (JIT) provisioning, the identity provider sends user information to your Salesforce org in an Attributes statement in a SAML assertion. Work with your identity provider to determine which user information you want to pass to your org and that the Attributes statement is formatted correctly.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note `Provision Version` is supported as an optional attribute. If it isn’t specified, the default is 1.0. For example:

```
<saml:Attribute Name="ProvisionVersion" NameFormat=
   "urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
      <saml:AttributeValue xsi:type="xs:anyType">1.0</saml:AttributeValue>
</saml:Attribute>
```

## SAML Assertion Fields

When a user logs in to an org with standard JIT provisioning enabled, Salesforce pulls user data from the identity provider and stores it in a new User object. To tell Salesforce to create this object, you must use the User. prefix for all User object fields in the SAML assertion. In this example, the User. prefix is added to the Username field name.

```
<saml:Attribute 
   Name="User.Username" 
   NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
      <saml:AttributeValue xsi:type="xs:anyType">testuser@123.org</saml:AttributeValue>
</saml:Attribute>
```

For detailed information about each User object field, see [User](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_user.htm) in the Object Reference.

For an example assertion, see the Sample SAML Assertion for Just-in-Time Provisioning section in [Example SAML Assertions](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_assertion_examples.htm&release=264.0.0&type=5 "Salesforce supports several SAML assertion formats sent by your identity provider, with extra requirements for specific features like encrypted assertions and Just-in-Time (JIT) provisioning. To help your identity provider determine the format of SAML assertions to use with your Salesforce org, share these examples.").

## Required User Fields

These User fields are required in the SAML assertion.

- Email
- LastName
- ProfileId
- Username (insert only)

A profile ID is different in each org, even for a standard profile. To make it easier to find the profile name, pass the ProfileName into the ProfileId field.

With JIT, you can pass a new username into the User.Username field. You can also specify the User.FederationIdentifier if it’s present. However, the Username and FederationIdentifier fields can’t be updated through SOAP API or REST API.

## Optional User Fields

These User fields are optional in the SAML assertion.

- FirstName
- CommunityNickname
- FederationIdentifier
- TimeZoneSidKey
- LanguageLocaleKey
- LocaleSidKey
- EmailEncodingKey
- DefaultCurrencyIsoCode
- Role
- Alias
- Title
- Phone
- CompanyName
- Active
- AboutMe
- Street
- State
- City
- Zip
- Country
- ReceivesAdminInfoEmails
- ForecastEnabled
- CallCenter
- Manager
- MobilePhone
- DelegatedApproverId
- Department
- Division
- EmployeeNumber
- Extension
- Fax
- ReceivesInfoEmail

## Custom User Fields

The SAML assertion can contain custom fields with a text type. You can use only the `insert` and `update` functions with custom fields.

#### See Also

- [Just-in-Time Provisioning for SAML](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_about.htm&release=264.0.0&type=5 "Use Just-in-Time (JIT) provisioning to automatically create a user account in your Salesforce org the first time a user logs in with a SAML identity provider. JIT provisioning can reduce your workload and save time because you don’t provision users or create user accounts in advance.")
- [Just-in-Time SAML Assertion Fields for Portals](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_portal_requirements.htm&release=264.0.0&type=5 "With Just-in-Time (JIT) provisioning for portals, you can use a SAML assertion to create customer and partner portal users the first time they log in from an identity provider. Customer portals and partner portals aren’t available for new Salesforce orgs as of Summer ’13. Use JIT provisioning with Experience Cloud instead.")
- [Just-in-Time SAML Assertion Fields for Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_community_requirements.htm&release=264.0.0&type=5 "With Just-in-Time (JIT) provisioning for Experience Cloud, you can use a SAML assertion to create Experience Cloud site users the first time they log in from an identity provider. The identity provider sends user information to your Salesforce org in an Attributes statement in a SAML assertion. Work with your identity provider to determine which user information you want to pass to your org and that the Attributes statement is formatted correctly.")