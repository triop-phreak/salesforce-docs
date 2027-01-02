---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55eb1378dbcc5d71f2ef158c5a669374bb55223b2689e54f1ec0357946fdc627
title: Manage an OAuth Named Credential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/named-credentials/guides/nc-manage-oauth-cred.md
canonical_url: https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-manage-oauth-cred.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02f23e7e996bb2dc435195c1c497e680316e8b38d7866718821405abd0040779
products:
  - Security
---
# Manage an OAuth Named Credential

Here are some examples of things that you can do with named and external credentials.

- Refresh a token
- Delete user external credentials
    



## Example: Refresh a Token

Here’s how to programmatically refresh a token.

```apex
String externalCredential = 'GitHubOAuth';
String principalName = 'Markdown Access';
ConnectApi.CredentialPrincipalType principalType = ConnectApi.CredentialPrincipalType.NamedPrincipal;

ConnectApi.CredentialInput credentialInput = new ConnectApi.CredentialInput();
credentialInput.externalCredential = externalCredential;
credentialInput.principalName = principalName;
credentialInput.principalType = principalType;
credentialInput.authenticationProtocol = ConnectApi.CredentialAuthenticationProtocol.OAuth;
credentialInput.credentials = new Map<String, ConnectApi.CredentialValueInput>();

ConnectApi.Credential refreshedCredential = ConnectApi.NamedCredentials.createCredential(credentialInput, ConnectApi.CreateCredentialAction.Refresh);
```

## Example: Delete User External Credentials

This method deletes the user external credentials, which store the encrypted access tokens used for named credential callouts. It doesn't delete the external credential itself. Apex can be used only to create a named credential, not edit or delete one.

```apex
ConnectApi.NamedCredentials.deleteCredential('GitHubOAuth', 'Markdown Access', principalType);
```

### See Also

- _Apex Reference Guide_: [deleteCredential](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_NamedCredentials_static_methods.htm#apex_ConnectAPI_NamedCredentials_deleteCredential_1)
- _Blog_: [Understanding Named Credentials](https://unofficialsf.com/understanding-named-credentials/)



