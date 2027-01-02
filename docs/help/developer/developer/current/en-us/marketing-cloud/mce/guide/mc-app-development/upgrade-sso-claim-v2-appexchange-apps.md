---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6629e60bcb518e1f9e55f3a263594358b77d133fd56a3188d960ed471fd35476
title: AppExchange Partners, Upgrade SSO Claim v2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/upgrade-sso-claim-v2-appexchange-apps.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/upgrade-sso-claim-v2-appexchange-apps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecd490aacd943615171433e90098153c20b1d728ca469811e6018a1ec97a4e9a
products:
  - Marketing Cloud Engagement
---
# AppExchange Partners, Upgrade SSO Claim v2

**note:** These instructions apply only to multi-tenant applications, such as apps on AppExchange.

Ensure that your multi-tenant applications use the tenant-specific endpoints returned in the Claim v2 JWT for new customers on an instance other than S1 through S10. For customers on S1 through S10, your multi-tenant applications continue to make calls against the legacy ExactTarget endpoints.

To support customers using tenant-specific endpoints, your app must:

- Use the SSO Claim v2 JSON Web Token, or JWT, found in the App component. To update your app, contact your Partner Account Manager and see [Upgrade SSO Claim Version](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/upgrade-sso.md).
- Correctly consume the Claim v2 JWT with tenant-specific endpoints.

For REST API requests, make sure that your app constructs its requests using the account-specific values for the `authEndpoint` and the `apiEndpointBase` parameters.

For SOAP API requests, make a REST call to request an access token. Next, issue a [GET request to the platform/v1/endpoints endpoint](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_platform?meta=Get%2BEndpoints) to find the SOAP endpoint for your account.

## Decoded JWT Before and After Upgrade

![Example Claims v2 JWT before without tenant-specific endpoints and after with tenant-specific endpoints](https://developer.salesforce.com/media/images/Claimsv2JWT_sidebyside_Oct2018Release_10-31.png)

## See Also

- [Upgrade SSO Claim Version](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/upgrade-sso.md)
- [Single Sign-On](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/single-sign-on.md)
- [Explanation of Decoded JWT](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/explanation-decoded-jwt.md)
- [Your Subdomain and Your Tenant's Endpoints](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-apis/your-subdomain-tenant-specific-endpoints.md)
