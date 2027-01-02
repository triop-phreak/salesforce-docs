---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 449efc50494ee93f17fa1965af65b60e0866c1212cb00009acd26183d5a9261e
title: Authenticate Your SOAP API Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/authenticate-soap-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/authenticate-soap-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d36e83831300956392115b75b65ab4ab5ee002e127e20463daed7509baec694
products:
  - Marketing Cloud Engagement
---
# Authenticate Your SOAP API Calls

All SOAP API calls in Marketing Cloud Engagement require authentication information in the request header. The most secure way to authenticate a SOAP API call is by using an OAuth token.

**note:** On January 29, 2027, Salesforce is retiring support for username and password authentication in SOAP API calls. To avoid disruptions, update your integrations to use token-based authentication before that date. See [Update SOAP Integrations to Use Token Authentication](#update-soap-integrations-to-use-token-authentication).

## Authenticate with an Access Token

1.  [Create an Installed Package with an API Integration component](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-app-development/create-integration-enhanced.md). Save the Client ID and Secret.

    The user for your integrated account must be able to administer installed packages. Select the scopes that your SOAP calls require. See [Scopes Required for SOAP API Calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes.md).

2.  To obtain an access token, [call the REST auth service](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_auth?meta=getAccessToken).

3.  Include the access token in the header of each SOAP request.

    ```xml
    <soap:header>
      <fueloauth>YOUR_ACCESS_TOKEN</fueloauth>
    </soap:header>
    ```

    **note:** The OAuth access token authorizes calls in the account where you created the token. It doesn't flow down through child accounts.

## Update SOAP Integrations to Use Token Authentication

If you have integrations that authenticate SOAP API calls with a username and password, update them to use OAuth token authentication.

1. In the header of the request, remove the `Security` section.
2. Add a `fueloauth` header tag that contains your OAuth token.

For example, this code shows a header in a SOAP API request that uses username and password authentication.

```xml
...
  <soap:Header>
    <wsse:Security soap:mustUnderstand="1">
      <wsse:UsernameToken>
        <wsse:Username>YOUR_SFMC_USERNAME</wsse:Username>
        <wsse:Password>YOUR_SFMC_PASSWORD</wsse:Password>
      </wsse:UsernameToken>
    </wsse:Security>
  </soap:Header>
...
```

To move the integration to OAuth token-based authentication, replace the existing `Security` block with `fueloauth`, as shown in this example.

```xml
...
  <soap:Header>
    <fueloauth xmlns="https://www.marketingcloud.com">YOUR_ACCESS_TOKEN</fueloauth>
  </soap:Header>
...
```

## See Also

- [API Integration](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-app-development/api-integration.md)
- [Scopes Required for SOAP API Calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes.md)
- [Create an OAuth 2.0 API Integration in Enhanced Packages](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-app-development/create-integration-enhanced.md)
- [REST API: Get Access Token](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_auth?meta=getAccessToken)
