---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a962a4c94a566e57093e71f65e0a716fd389501414f7075ba94d773702c51232
title: LoginScopeHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/header/sforce-api-header-loginscopeheader.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-loginscopeheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f365e40cd487d73e8038f3b0ee9e0d133fecaa946957c9af925816194ac9c28f
products:
  - Salesforce Platform
---

# LoginScopeHeader

Specifies your organization ID so that you can authenticate Self-Service users for your organization using the existing [`login()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-login.md).

**note:** Starting with Spring ’12, the Self-Service portal isn’t available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.

## API Calls

`login()`

## Fields

### `organizationId`

**Type:** ID

**Description:** The ID of the organization against which you authenticate Self-Service users.

### `portalId`

**Type:** ID

**Description:** Specify only if user is a Customer Portal user. The ID of the portal for this organization. The ID is available in the Salesforce user interface: Values include From Setup, enter `Customer Portal Settings` in the `Quick Find` box, then select **Customer Portal Settings**, or Select a Customer Portal name, and on the Customer Portal detail page, the URL of the Customer Portal displays. The Portal ID is in the URL..

## Sample Code—C

This sample shows how to use the `LoginScopeHeader`. It sets the organization ID and the portal ID for a Customer Portal user. It also sets the `CallOptions` header. It then logs the specified user in.



```codesegment
/// Demonstrates how to set the LoginScopeHeader values.
public void LoginScopeHeaderSample()
{
    // Web Reference to the imported Partner WSDL.
    APISamples.partner.SforceService partnerBinding;

    string username = "USERNAME";
    string password = "PASSWORD";

    // The real Client ID will be an API Token provided by Salesforce
    // to partner applications following a security review. For more details,
    // see the Security Review FAQ in the online help.
    string clientId = "SampleCaseSensitiveToken/100";

    partnerBinding = new SforceService();
    partnerBinding.CallOptionsValue = new CallOptions();
    partnerBinding.CallOptionsValue.client = clientId;

    // To authenticate Self-Service users, we need to set the OrganizationId
    // in the LoginScopeHeader.
    string orgId = "00ID0000OrgFoo";
    partnerBinding.LoginScopeHeaderValue = new LoginScopeHeader();
    partnerBinding.LoginScopeHeaderValue.organizationId = orgId;
    // Specify the Portal ID if the user is a Customer Portal user.
    string portalId = "00ID0000FooPtl";
    partnerBinding.LoginScopeHeaderValue.portalId = portalId;

    try
    {
        APISamples.partner.LoginResult lr =
            partnerBinding.login(username, password);
    }
    catch (SoapException e)
    {
        Console.WriteLine(e.Code);
        Console.WriteLine(e.Message);
    }
}
```
