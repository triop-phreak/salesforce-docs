---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57024281f3df1fc51961f43b1da1da9b47fcad36ffa4726551307c754a07bae6
title: RegistrationHandler Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/registrationhandler/apex-auth-plugin.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-auth-plugin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d59294e73609eb569b05d76002a7f160ba319fce51ae5477498785567d504c5c
products:
  - Salesforce Platform
---

# RegistrationHandler Interface

Salesforce provides the ability to use an authentication provider, such as Facebook© or Janrain©, for single sign-on into Salesforce.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

To set up single sign-on, you must create a class that implements `Auth.RegistrationHandler`. Classes implementing the `Auth.RegistrationHandler` interface are specified as the `Registration Handler` in authentication provider definitions, and enable single sign-on into Salesforce portals and organizations from third-party services such as Facebook. Using information from the authentication providers, your class must perform the logic of creating and updating user data as appropriate, including any associated account and contact records.

**note:** During the user update process, you can use the [`confirmUser()`](https://developer.salesforce.com/docs/platform/apex-ref/references/confirmuserregistrationhandler/apex-interface-auth-confirmuserregistrationhandler.md#confirmuseruserid-tpalid-portalid-userdata) method to ensure that users are correctly mapped between Salesforce and the third party. For more information, see the [ConfirmUserRegistrationHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/confirmuserregistrationhandler/apex-interface-auth-confirmuserregistrationhandler.md#confirmuserregistrationhandler-interface).

-   **[RegistrationHandler Methods](#registrationhandler-methods)**  

-   **[Storing User Information and Getting Access Tokens](#storing-user-information-and-getting-access-tokens)**  

-   **[Auth.RegistrationHandler Example Implementation](#authregistrationhandler-example-implementation)**  

-   **[Auth.RegistrationHandler Error Example](#authregistrationhandler-error-example)**  


    This example implements the `Auth.RegistrationHandler` interface and shows how to use a custom exception to display an error message in the URL of the page. If you don’t use a custom exception, the error code and description appear in the URL and the error description appears on the page.


## RegistrationHandler Methods

The following are methods for `RegistrationHandler`.

-   **[createUser(portalId, userData)](#createuserportalid-userdata)**  


    Returns a User object using the specified portal ID and user information from the third party, such as the username and email address. The User object corresponds to the third party’s user information. It can be a new user that hasn’t been inserted in your org’s database, or it can represent an existing user record in the database. If it’s a new User object, Salesforce inserts a user record for you.

-   **[updateUser(userId, portalId, userData)](#updateuseruserid-portalid-userdata)**  


    Updates the specified user’s information. This method is called if the user has logged in before with the authentication provider and then logs in again.


### createUser(portalId, userData)

Returns a User object using the specified portal ID and user information from the third party, such as the username and email address. The User object corresponds to the third party’s user information. It can be a new user that hasn’t been inserted in your org’s database, or it can represent an existing user record in the database. If it’s a new User object, Salesforce inserts a user record for you.

#### Signature

`public User createUser(ID portalId, Auth.UserData userData)`



#### Parameters

-   **_portalId_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

-   **_userData_**:

    Type: [Auth.UserData](https://developer.salesforce.com/docs/platform/apex-ref/references/userdata/apex-class-auth-userdata.md#userdata-class)


#### Return Value

Type: User

#### Usage

The _portalID_ value can be null or an empty key if there’s no portal configured with this provider.

### updateUser(userId, portalId, userData)

Updates the specified user’s information. This method is called if the user has logged in before with the authentication provider and then logs in again.

#### Signature

`public Void updateUser(ID userId, ID portalId, Auth.UserData userData)`



#### Parameters

-   **_userId_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

-   **_portalId_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

-   **_userData_**:

    Type: [Auth.UserData](https://developer.salesforce.com/docs/platform/apex-ref/references/userdata/apex-class-auth-userdata.md#userdata-class)


#### Return Value

Type: Void

#### Usage

The _portalID_ value can be null or an empty key if there's no portal configured with this provider.

## Storing User Information and Getting Access Tokens

The `Auth.UserData` class is used to store user information for `Auth.RegistrationHandler`. The third-party identity provider can send back a large collection of data about the user, including their username, email address, locale, and more. The Salesforce authentication provider framework converts this data into a common format with the `Auth.UserData` class and then sendsit to the registration handler.

**note:** If you use a [predefined Salesforce authentication provider](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.sso_predefined_authentication_provider_parent.htm), Salesforce constructs the `Auth.UserData` object for you. If you use a [custom authentication provider plug-in](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/authproviderplugin.html), it's up to you to determine how you store information in the `Auth.UserData` object.

If the registration handler wants to use the rest of the data, the `Auth.UserData` class has an `attributeMap` variable. The attribute map is a map of strings (`Map<String, String>`) for the raw values of all the data from the third party. Because the map is `<String, String>`, values that the third party returns that aren't strings (like an array of URLs or a map) are converted into an appropriate string representation. The map includes everything returned by the third-party authentication provider, including the items automatically converted into the common format.

To learn about `Auth.UserData` properties, see [Auth.UserData Class](https://developer.salesforce.com/docs/platform/apex-ref/references/userdata/apex-class-auth-userdata.md#userdata-class).

**note:** You can only perform DML operations on additional sObjects in the same transaction with User objects under certain circumstances. For more information, see [sObjects That Cannot Be Used Together in DML Operations](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dml-non-mix-sobjects.html).

For all authentication providers except Janrain, after a user is authenticated using a provider, the access token associated with that provider for this user can be obtained in Apex using the `Auth.AuthToken` Apex class. `Auth.AuthToken` provides two methods to retrieve access tokens. One is `getAccessToken`, which obtains a single access token. Use this method if the user ID is mapped to a single third-party user. If the user ID is mapped to multiple third-party users, use `getAccessTokenMap`, which returns a map of access tokens for each third-party user. For more information about authentication providers, see [Authentication Providers](https://help.salesforce.com/s/articleView?id=experience.sso_authentication_providers.htm&type=5) in *Salesforce Help*.

When using Janrain as an authentication provider, you must use the Janrain `accessCredentials` dictionary values to retrieve the access token or its equivalent. Only some providers supported by Janrain provide an access token, while other providers use other fields. The Janrain `accessCredentials` fields are returned in the `attributeMap` variable of the `Auth.UserData` class. See the [Janrain `auth_info`](http://developers.janrain.com/documentation/api/auth_info/) documentation for more information on `accessCredentials`.

**note:** Not all Janrain account types return `accessCredentials`. Sometimes you must change your account type to receive the information.

To learn about the `Auth.AuthToken` methods, see [Auth.AuthToken Class](https://developer.salesforce.com/docs/platform/apex-ref/references/authtoken/apex-class-auth-authtoken.md#authtoken-class).

### User Information in the ID Token and User Info Response

Some identity providers send additional user information in an ID token or in a user info response. To extract user information from these responses, there are some extra steps.

An ID token is formatted as a JWT and includes information about the authenticated user. If the identity provider sends an ID token, Salesforce stores the full encoded JWT in the `idToken` property. Salesforce also stores the decoded JWT payload of the ID token in the `idTokenJSONString` property.

Salesforce doesn't validate the ID token. To validate it, use methods in the [`Auth.JWTUtil`](https://developer.salesforce.com/docs/platform/apex-ref/references/jwtutil/apex-class-auth-jwtutil.md) class and pass in the encoded JWT stored in the `idToken` property. The methods in the `Auth.JWTUtil` class all return an instance of the `Auth.JWT` object.

Once you validate the JWT, you can use methods in the [`Auth.JWT`](https://developer.salesforce.com/docs/platform/apex-ref/references/jwt/apex-class-auth-jwt.md) class to access specific claims. For example, the Apex code in this snippet validates the ID token using a public keys endpoint from the identity provider and then retrieves the value of an `email` claim stored in the token.


```apex
Auth.JWT jwt = Auth.JWTUtil.validateJWTWithKeysEndpoint(userdata.idToken, keysEndpoint, true);

// Retrieve email claim from id token
String email = (String) jwt.getAdditionalClaims().get('email');
System.debug(email);

```

Alternatively, to access specific claims in the `idTokenJSONString` property, you can deserialize the JSON string and then write code to retrieve the claim you want. To deserialize the `idTokenJSONString`, use the [`JSON.deserialize (jsonString, apexType)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Json.htm#apex_System_Json_deserialize) method in the `System.JSON` class.

The user info response, if returned by the identity provider, is also a JSON object that has been serialized into a string. The user info response is stored in the `userInfoJSONString` property. You can use the [`JSON.deserialize (jsonString, apexType)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Json.htm#apex_System_Json_deserialize) method to deserialize the user info response so that you can retrieve specific information.

This example snippet creates a custom class to store the user info response.


```apex
public with sharing class UserInfoResponse {
    public String preferred_username;   
    public String email;
    public Boolean email_verified;  
    public String given_name;  
    public String family_name; 
    public String locale; 
}
```

It then deserializes the user info response in the `userInfoJSONString` into this custom class structure.


```apex
UserInfoResponse userInfo = (UserInfoResponse)System.JSON.deserialize(userData.userInfoJSONString, UserInfoResponse.class);
System.debug(userInfo.email);

```

## Auth.RegistrationHandler Example Implementation

This example implements the `Auth.RegistrationHandler` interface that creates as well as updates a standard user based on data provided by the authentication provider. Error checking has been omitted to keep the example simple.


```java
global without sharing class StandardUserRegistrationHandler implements Auth.RegistrationHandler{
    global User createUser(Id portalId, Auth.UserData data) {
        User u = new User();
        Profile p = [SELECT Id FROM profile WHERE name='Standard User' WITH SYSTEM_MODE];
        u.Username = data.username + '@salesforce.com';
        u.Email = data.email;
        u.LastName = data.lastName;
        u.FirstName = data.firstName;
        String alias = data.username;
        if(alias.length() > 8) {
            alias = alias.substring(0, 8);
        }
        u.Alias = alias;
        u.LanguageLocaleKey = data.attributeMap.get('language');
        u.LocaleSidKey = data.locale;
        u.EmailEncodingKey = 'UTF-8';
        u.TimeZoneSidKey = 'America/Los_Angeles';
        u.ProfileId = p.Id;
        return u;
    }

    global void updateUser(Id userId, Id portalId, Auth.UserData data) {
        User u = new User(id=userId);
        u.Username = data.username + '@salesforce.com';
        u.Email = data.email;
        u.LastName = data.lastName;
        u.FirstName = data.firstName;
        String alias = data.username;
        if(alias.length() > 8) {
            alias = alias.substring(0, 8);
        }
        u.Alias = alias;
        u.LanguageLocaleKey = data.attributeMap.get('language');
        u.LocaleSidKey = data.locale;
        update as system u;
    }
}
```

The following example tests the above code.


```java
@IsTest
private with sharing class StandardUserRegistrationHandlerTest {
@IsTest
static void testCreateAndUpdateUser() {
    StandardUserRegistrationHandler handler = new StandardUserRegistrationHandler();
    Auth.UserData sampleData = new Auth.UserData('testId', 'testFirst', 'testLast',
        'testFirst testLast', 'testuser@example.org', null, 'testuserlong', 'en_US', 'facebook',
        null, new Map<String, String>{'language' => 'en_US'});
    User u = handler.createUser(null, sampleData);
    Assert.areEqual('testuserlong@salesforce.com', u.username);
    Assert.areEqual('testuser@example.org', u.email);
    Assert.areEqual('testLast', u.lastName);
    Assert.areEqual('testFirst', u.firstName);
    Assert.areEqual('testuser', u.alias);
    insert(u);
    String uid = u.id;
    
    sampleData = new Auth.UserData('testNewId', 'testNewFirst', 'testNewLast',
        'testNewFirst testNewLast', 'testnewuser@example.org', null, 'testnewuserlong', 'en_US', 'facebook',
        null, new Map<String, String>{'language' => 'en_US'});
    handler.updateUser(uid, null, sampleData);
    
    User updatedUser = [SELECT username, email, firstName, lastName, alias FROM user WHERE id=:uid WITH SYSTEM_MODE];
    Assert.areEqual('testnewuserlong@salesforce.com', updatedUser.username);
    Assert.areEqual('testnewuser@example.org', updatedUser.email);
    Assert.areEqual('testNewLast', updatedUser.lastName);
    Assert.areEqual('testNewFirst', updatedUser.firstName);
    Assert.areEqual('testnewu', updatedUser.alias);
}
}
```

## Auth.RegistrationHandler Error Example

This example implements the `Auth.RegistrationHandler` interface and shows how to use a custom exception to display an error message in the URL of the page. If you don’t use a custom exception, the error code and description appear in the URL and the error description appears on the page.

To limit this example to the custom exception, some code was omitted.


```apex
global class RegHandler implements Auth.RegistrationHandler {

    class RegHandlerException extends Exception {}

        global User createUser(Id portalId, Auth.UserData data){
            List<Profile> profiles = [SELECT Id, Name, UserType FROM Profile WHERE Name = 'Power User']; 
            Profile profile = profiles.isEmpty() ? null : profiles[0]; 
            if(profile==null) 
               throw new RegHandlerException('Cannot find the profile. For help, contact your administrator.'); 
... 
        } 

        global void updateUser(Id userId, Id portalId, Auth.UserData data){
            User u = new User(id=userId);
            u.lastName = data.lastName;
            u.firstName = data.firstName;
            update(u);
        }
}
```

