---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 89e32c3df62e4bcfb1a4bb71f89730cef187e5162385515cc994f39d22d2eaae
title: Using Generic Parameters For Extended Behavior
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-sdk/latest/subtypes-mapping.md
canonical_url: https://docs.mulesoft.com/mule-sdk/latest/subtypes-mapping
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 672d1d641072a21ea16fa359dbb22019746ceb7cc8e9b67cdc3c9a33e93d762d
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
keywords: parameter, parameters, mule, sdk, dsl, xml, subtype, type
---

# Using Generic Parameters For Extended Behavior

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Type definitions in the Module API affect the experience provided to the user. The right
construction of types can greatly simplify the API that you expose to the user.

## Simplifying the UX with SubTypeMapping

If a parameter represents a generic component such as `authentication` or `destination`, multiple
valid sets of configurations are allowed. Your authentication can be of different types (`basic`,
`digest`, `ntlm`, `oauth`) but it is a terrible experience for the user to have all the parameters
of each authentication available all at once.

For example, if we want an authentication that supports `basic`, `digest` and `ntlm` in a single
parameter, our Authentication class would be short, but also confusing:

```java
public class Authentication {

  @Parameter
  private boolean useDigest; (1)

  @Parameter
  private String username;

  @Parameter
  @Password
  private String password;

  @Parameter
  @Optional
  private String domain; (2)

  @Parameter
  @Optional
  private String workstation;

}
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The parameter <code>useDigest</code> only exists to separate <code>basic</code> and <code>digest</code></td></tr><tr><td><i data-value="2"></i><b>2</b></td><td><code>domain</code> and <code>workstation</code> are only relevant for an <code>ntlm</code> configuration, making <code>useDigest</code> irrelevant.</td></tr></tbody></table>

It’s easy to get lost in the correct configuration even when you need only four parameters.

Instead, if you use `@SubTypeMapping`, it’s easy to understand how to use the types from the code
itself, and declaring values is more concise:

```java
@Extension(name = "HTTP")
@SubTypeMapping(baseType = Authentication.class, (1)
    subTypes = {BasicAuthentication.class, DigestAuthentication.class, NtlmAuthentication.class})
public class HttpConnector {

}

public interface Authentication { (2)

  void authenticate(HttpRequestBuilder builder);

}

public class BasicAuthentication implements Authentication { (3)

  @Parameter
  private String username;

  @Parameter
  @Password
  private String password;

}

public class DigestAuthentication implements Authentication { (4)

  @Parameter
  private String username;

  @Parameter
  @Password
  private String password;

}

public class NtlmAuthentication implements Authentication { (5)

  @Parameter
  private String username;

  @Parameter
  @Password
  private String password;

  @Parameter
  @Optional
  private String domain;

  @Parameter
  @Optional
  private String workstation;

}
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Declaration of the <code>SubTypeMapping</code></td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Generic <code>Authentication</code> interface</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>Implementation of <code>Authentication</code> as <code>basic</code></td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>Implementation of <code>Authentication</code> as <code>digest</code></td></tr><tr><td><i data-value="5"></i><b>5</b></td><td>Implementation of <code>Authentication</code> as <code>ntlm</code></td></tr></tbody></table>

Next, declare a parameter of the generic type `Authentication`:

```java
@Alias("request")
public class HttpRequesterProvider implements CachedConnectionProvider<HttpExtensionClient> {

  @Parameter
  private Authentication authentication;
}
```

Now the user is able to declare each of the three possible values in a more concise and coherent
way:

```xml
<http:request-connection>
  <http:authentication>
      <http:basic-authentication username="withBasic" password="123">
  </http:authentication>
</http:request-connection>

<http:request-connection>
  <http:authentication>
      <http:digest-authentication username="withDigest" password="456">
  </http:authentication>
</http:request-connection>

<http:request-connection>
  <http:authentication>
      <http:ntlm-authentication username="withNtlm" password="Beeblebrox" domain="Ursa-Minor"/>>
  </http:authentication>
</http:request-connection>
```

## Extending behavior With Modules Contribution

If you want a module to provide its own method of authentication, use a combination of `@Import` and
`@SubTypeMapping`.

In this example, we’re adding an `oauth` authentication to the `http` module:

```java
@Extension(name = "OAuth")
@Import(type = HttpRequestAuthentication.class) (1)
@SubTypeMapping(baseType = HttpRequestAuthentication.class, (2)
    subTypes = {DefaultAuthorizationCodeGrantType.class, ClientCredentialsGrantType.class})
public class OAuthExtension {

}
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Declare the import from the HTTP Authentication type.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Add more subtype mappings to the <code>HttpRequestAuthentication</code> type from the HTTP extension.</td></tr></tbody></table>

Now, once the two new authentication methods are implemented, we can parameterize them to the HTTP
connector in any application, without modifying any code of the original extension `HTTP`. That is,
for the same application we had above, we can add a new authentication method:

```xml
<http:request-connection host="localhost" port="${oauth.server.port}">
    <http:authentication> (1)
        <oauth:authorization-code-grant-type (2)
                clientId="${client.id}"
                clientSecret="${client.secret}"
                externalCallbackUrl="${local.callback.url}"
                tokenManager="multitenantOauthConfig"
                localAuthorizationUrl="${local.authorization.url}"
                authorizationUrl="${authorization.url}"
                refreshTokenWhen="#[attributes.statusCode == 500]"
                tokenUrl="${token.url}">
        </oauth:authorization-code-grant-type>
    </http:authentication>
</http:request-connection>
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The <code>authentication</code> element is the same, but it contains a new element, <code>authorization-code-grant-type</code></td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The element <code>authorization-code-grant-type</code> is from the <code>oauth</code> namespace</td></tr></tbody></table>
