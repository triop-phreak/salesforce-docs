---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 858551004fac3634d41756ff45abf553b09d2fff034f1b7e29c67430d3566f43
title: SamlJitHandler Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-auth/samljithandler/apex-interface-auth-samljithandler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-auth-samljithandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4a955e83869d856e23f5c8550b0752be8029a72259f9f04a6066cc02722b58b
products:
  - Salesforce Platform
---

# SamlJitHandler Interface

Use this interface to control and customize Just-in-Time user provisioning logic during SAML single sign-on.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

To use custom logic for user provisioning during SAML single sign-on, you must create a class that implements `Auth.SamlJitHandler`. This allows you to incorporate organization-specific logic (such as populating custom fields) when users log in to Salesforce with single sign-on. Keep in mind that your class must perform the logic of creating and updating user data as appropriate, including any associated account and contact records.

In Salesforce, you specify your class that implements this interface in the `SAML JIT Handler` field in SAML Single Sign-On Settings. Make sure that the user you specify to run the class has “Manage Users” permission.

-   **[SamlJitHandler Methods](#samljithandler-methods)**  

-   **[SamlJitHandler Example Implementation](#samljithandler-example-implementation)**  


## SamlJitHandler Methods

The following are methods for `SamlJitHandler`.

-   **[createUser(samlSsoProviderId, communityId, portalId, federationId, attributes, assertion)](#createusersamlssoproviderid-communityid-portalid-federationid-attributes-assertion)**  


    Returns a User object using the specified Federation ID. The User object corresponds to the user information. This object can be a new user that hasn’t been inserted in the database or an existing user record in the database.

-   **[updateUser(userId, samlSsoProviderId, communityId, portalId, federationId, attributes, assertion)](#updateuseruserid-samlssoproviderid-communityid-portalid-federationid-attributes-assertion)**  


    Updates the specified user’s information. This method is called if the user has logged in before with SAML single sign-on and then logs in again, or if your application is using the `Existing User Linking URL`.


### createUser(samlSsoProviderId, communityId, portalId, federationId, attributes, assertion)

Returns a User object using the specified Federation ID. The User object corresponds to the user information. This object can be a new user that hasn’t been inserted in the database or an existing user record in the database.

#### Signature

`public User createUser(Id samlSsoProviderId, Id communityId, Id portalId, String federationId, Map<String,String> attributes, String assertion)`



#### Parameters

-   **_samlSsoProviderId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The ID of the SamlSsoConfig standard object.

-   **_communityId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The ID of the Experience Cloud site. This parameter can be `null` if you’re not creating an Experience Cloud user.

-   **_portalId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The ID of the portal. This parameter can be `null` if you’re not creating a portal user.

-   **_federationId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID Salesforce expects to be used for this user.

-   **_attributes_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\> All attributes in the SAML assertion that were added to the default assertion; for example, custom attributes. Attributes are case-sensitive. If the assertion is encrypted, the attribute map contains a decrypted assertion stored as a value with the key `Sfdc.SamlAssertion`.

-   **_assertion_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The default SAML assertion, base-64 encoded. If the assertion is encrypted, this parameter is also encrypted. To access the decrypted assertion, see the `Sfdc.SamlAssertion` key in the attribute map.


#### Return Value

Type: User

A User sObject.

#### Usage

The _communityId_ and _portalId_ parameter values can be `null` or the associated keys can be empty if there’s no Experience Cloud site or portal configured with this organization.

### updateUser(userId, samlSsoProviderId, communityId, portalId, federationId, attributes, assertion)

Updates the specified user’s information. This method is called if the user has logged in before with SAML single sign-on and then logs in again, or if your application is using the `Existing User Linking URL`.

#### Signature

`public void updateUser(Id userId, Id samlSsoProviderId, Id communityId, Id portalId, String federationId, Map<String,String> attributes, String assertion)`



#### Parameters

-   **_userId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The ID of the Salesforce user.

-   **_samlSsoProviderId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The ID of the SamlSsoConfig object.

-   **_communityId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The ID of the Experience Cloud site. This type can be `null` if you’re not updating an Experience Cloud user.

-   **_portalId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The ID of the portal. This type can be `null` if you’re not updating a portal user.

-   **_federationId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID Salesforce expects to be used for this user.

-   **_attributes_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    All attributes in the SAML assertion that were added to the default assertion; for example, custom attributes. Attributes are case-sensitive. If the assertion is encrypted, the attribute map also contains a decrypted assertion stored as a value with the key `Sfdc.SamlAssertion`.

-   **_assertion_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The default SAML assertion, base-64 encoded. If the assertion is encrypted, this parameter is also encrypted. To access the decrypted assertion, see the `Sfdc.SamlAssertion` key in the attribute map.


#### Return Value

Type: void

## SamlJitHandler Example Implementation

This is an example implementation of the `Auth.SamlJitHandler` interface. This code uses private methods to handle accounts and contacts (handleContact() and handleAccount()), which aren’t included in this example.


```apex
global class StandardUserHandler implements Auth.SamlJitHandler {
    private class JitException extends Exception{}
    private void handleUser(boolean create, User u, Map<String, String> attributes,
        String federationIdentifier, boolean isStandard) {
        if(create && attributes.containsKey('User.Username')) {
            u.Username = attributes.get('User.Username');
        }
        if(create) {
            if(attributes.containsKey('User.FederationIdentifier')) {
                u.FederationIdentifier = attributes.get('User.FederationIdentifier');
            } else {
                u.FederationIdentifier = federationIdentifier;
            }
        }
        if(attributes.containsKey('User.ProfileId')) {
            String profileId = attributes.get('User.ProfileId');
            Profile p = [SELECT Id FROM Profile WHERE Id=:profileId];
            u.ProfileId = p.Id;
        }
        if(attributes.containsKey('User.UserRoleId')) {
            String userRole = attributes.get('User.UserRoleId');
            UserRole r = [SELECT Id FROM UserRole WHERE Id=:userRole];
            u.UserRoleId = r.Id;
        }
        if(attributes.containsKey('User.Phone')) {
            u.Phone = attributes.get('User.Phone');
        }
        if(attributes.containsKey('User.Email')) {
            u.Email = attributes.get('User.Email');
        }

	//More attributes here - removed for length

        //Handle custom fields here

        if(!create) {
            update(u);
        }
    }

    private void handleJit(boolean create, User u, Id samlSsoProviderId, Id communityId, Id portalId,
        String federationIdentifier, Map<String, String> attributes, String assertion) {
        if(communityId != null || portalId != null) {
            String account = handleAccount(create, u, attributes);
            handleContact(create, account, u, attributes);
            handleUser(create, u, attributes, federationIdentifier, false);
        } else {
            handleUser(create, u, attributes, federationIdentifier, true);
        }
    }

    global User createUser(Id samlSsoProviderId, Id communityId, Id portalId,
        String federationIdentifier, Map<String, String> attributes, String assertion) {
        User u = new User();
        handleJit(true, u, samlSsoProviderId, communityId, portalId,
            federationIdentifier, attributes, assertion);
        return u;
    }

    global void updateUser(Id userId, Id samlSsoProviderId, Id communityId, Id portalId,
        String federationIdentifier, Map<String, String> attributes, String assertion) {
        User u = [SELECT Id FROM User WHERE Id=:userId];
        handleJit(false, u, samlSsoProviderId, communityId, portalId,
            federationIdentifier, attributes, assertion);
    }
}
```

