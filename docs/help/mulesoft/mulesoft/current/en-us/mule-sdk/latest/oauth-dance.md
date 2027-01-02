---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cd3a875a1cef10d4ecf375c645bc0712f5d98826914163630660405546bedf02
title: Performing the OAuth Dance with an OAuth-Enabled Connector or Module
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-sdk/latest/oauth-dance.md
canonical_url: https://docs.mulesoft.com/mule-sdk/latest/oauth-dance
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2211e8856db0bf533a3f71543b039d2360dae074851ae054a40539e5d76fb541
description: MuleSoft Documentation Site
products:
  - Mule SDK
release: "1.13"
latest: true
---
---
product: Mule SDK
version: 1.13
is-latest-version: true
keywords: mule, sdk, security, oauth
---

# Performing the OAuth Dance with an OAuth-Enabled Connector or Module

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The final step for using the module is to trigger the OAuth dance.
[Configuring an OAuth-Enabled Connector or Module](https://docs.mulesoft.com/mule-sdk/latest/oauth-configuring) includes a parameter called
`authorizePath` through which the end user configures the path of an automatically created HTTP
endpoint that is needed to hit a browser and start the OAuth dance.

Tip: Remember that the Authorization Code grant type that the SDK supports requires human
interaction through a web browser.

## Multi-Tenancy

Multi-Tenancy for OAuth means being able to perform the OAuth dance multiple times and to associate
each obtained token with a different resource owner ID.

The end user needs to specify the `resourceOwnerId` to assign to the token when the dance is
initiated. For example, if `authorizePath` is set to `/authorize`, and you want to perform a dance
for the user `sdk_demo`, you should hit the following HTTP path:
`/authorize?resourceOwnerId=sdk_demo`.

After the dance is complete, you execute an operation using the access token obtained for that user.
You do that by using an expression on the `resourceOwnerId` parameter of your module’s
configuration. Here is a complete example:

```xml
<sfdc:config name="salesforce">
    <sfdc:oauth-connection display="PAGE" immediate="FALSE" prompt="CONSENT">
        <sfdc:oauth-authorization-code consumerKey="${sfdc.consumerkey}" consumerSecret="${sfdc.consumersecret}"
                                       authorizationUrl="http://..." accessTokenUrl="http://..."/
                                       localAuthorizationUrl="http://localhost:8080/.." scope="this that and those"
                                       resourceOwnerId="#[vars.ownerId]" /> (1)
        <sfdc:oauth-callback-config listenerConfig="myHttpListener"
                                    callbackPath="/callback"
                                    authorizePath="/authorize" /> (2)
</sfdc:config>
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The <code>resourceOwnerId</code> parameter is set to an expression. Each time an OAuth-protected operation is executed, that expression will be evaluated, and the token associated with that value will be used.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The example sets the authorization endpoint <code>authorizePath</code>.</td></tr></tbody></table>

### Invalidating Access Tokens

Multi-tenancy implies the ability to invalidate the access token of a particular `resourceOwnerId`.
Invalidating the token causes the associated token information to be deleted.

To invalidate an access token, the SDK automatically adds an operation called `unauthorize` to every
OAuth-enabled connector or module. Returning to the example above, you might invalidate the obtained
token with any of the following statements:

```xml
<sfdc:unauthorize resourceOwnerId="sdk_demo" config-ref="salesforce"/>
<!-- or -->
<sfdc:unauthorize resourceOwnerId="#[vars.resourceOwnerId]" config-ref="salesforce" />
```

## Next Step

[Handling Expired Access Tokens](https://docs.mulesoft.com/mule-sdk/latest/oauth-token-expiration)
