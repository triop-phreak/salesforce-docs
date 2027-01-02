---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4539619c7e4db9a74eb166ae32555b0c377096db6c84187f54ea5e15d8a693b
title: SFUserAccount Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/multiuser-ios-useracct.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/multiuser-ios-useracct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4de66885f5d5482e232def1cec32567d0baeb572c6fcb395592d62ff63e357d0
products:
  - Mobile App
---
# SFUserAccount Class

The `SFUserAccount` class represents a single user account that’s currently authenticated. It encapsulates data that can be used to uniquely identify a user account.

## Properties

You can create `SFUserAccount` objects directly, from a JSON object, or from a bundle.

<sfdocstbl><table><col /><col /><thead><tr><th>Property</th><th>Description</th></tr></thead><tbody><tr><td><codeblock>`@property (nonatomic, copy) NSSet *accessScopes`</codeblock></td><td>The access scopes for this user.</td></tr><tr><td><codeblock>`@property (nonatomic, strong) SFOAuthCredentials *credentials;`</codeblock></td><td>The credentials that are associated with this user.</td></tr><tr><td><codeblock>`@property (nonatomic, strong) SFIdentityData *idData;`</codeblock></td><td>The identity data that’s associated with this user.</td></tr><tr><td><codeblock>`@property (nonatomic, copy, readonly) NSURL *apiUrl;`</codeblock></td><td>The URL that can be used to invoke any API on the server side. This URL takes into account the current community if available.</td></tr><tr><td><codeblock>`@property (nonatomic, copy) NSString *email;`</codeblock></td><td>The user's email address.</td></tr><tr><td><codeblock>`@property (nonatomic, copy) NSString *organizationName;`</codeblock></td><td>The name of the user's organization.</td></tr><tr><td><codeblock>`@property (nonatomic, copy) NSString *fullName;`</codeblock></td><td>The user's first and last names.</td></tr><tr><td><codeblock>`@property (nonatomic, copy) NSString *userName;`</codeblock></td><td>The user's username.</td></tr><tr><td><codeblock>`@property (nonatomic, strong) UIImage *photo;`</codeblock></td><td>The user's photo, typically a thumbnail of the user. The consumer of this class must set this property at least once in order to use the photo. This class doesn't fetch the photo from the server; it stores and retrieves the photo locally.</td></tr><tr><td><codeblock>`@property (nonatomic) SFUserAccountAccessRestriction accessRestrictions;`</codeblock></td><td>The access restrictions that are associated with this user.</td></tr><tr><td><codeblock>`@property (nonatomic, copy) NSString *communityId;`</codeblock></td><td>The current community ID, if the user is logged into a community. Otherwise, this property is nil.</td></tr><tr><td><codeblock>`@property (nonatomic, readonly, getter = isSessionValid) BOOL sessionValid;`</codeblock></td><td>Returns YES if the user has an access token and, presumably, a valid session.</td></tr><tr><td><codeblock>`@property (nonatomic, copy) NSDictionary \*customData;`</codeblock></td><td>The custom data for the user. Because this data can be serialized, the objects that are contained in <code>customData</code> must follow the <code>NSCoding</code> protocol.</td></tr></tbody></table></sfdocstbl>

## Global Function

| Function Name                                                                     | Description                                                                                                                                                                                   |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NSString *SFKeyForUserAndScope (SFUserAccount *user, SFUserAccountScope scope);` | Returns a key that uniquely identifies this user account for the given scope. If you set `scope` to `SFUserAccountScopeGlobal`, the same key will be returned regardless of the user account. |
