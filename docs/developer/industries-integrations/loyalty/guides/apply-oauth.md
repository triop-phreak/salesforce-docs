---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7a5e4ef0111983dc05cb02333f3c9e51f14cf88e4f7915ac96d60c1d0833003
title: Apply OAuth 2.0 Access Token Enforcement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/loyalty/guides/apply-oauth.md
canonical_url: https://developer.salesforce.com/docs/industries/loyalty/guide/apply-oauth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d761c2dc825fab8114c2827ae81b9fb658adcb59e54470fc1d91a2336545eae
products:
  - Loyalty Management
---
# Apply OAuth 2.0 Access Token Enforcement

Secure your Loyalty Management POS API Powered by MuleSoft app by applying OAuth 2.0 access token enforcement. The OAuth 2.0 access token enforcement policy restricts Loyalty Management POS API access to only those HTTP requests that provide a valid OAuth 2 token.

1. Login to Anypoint Platform account, and then go to **API Manager**.
2. Click **Loyalty Management POS API Powered by MuleSoft**.
3. Click **Policies**.
4. Click **Add policy**.
5. Under Security, select **OAuth 2.0 access token enforcement using Mule OAuth provider**, and then click **Next**.
6. In the Scopes (Optional) field, enter `api`.
7. Select **Contains any scope**.
8. In the Access token validation URL field, enter the URL for the Loyalty Management POS API OAuth Provider app in the format `domain-name-of--app)/(validateTokenWithScopes`. For example, `https://lc-oauth-validate.us-e2.cloudhub.io/validateTokenWithScopes`.
9. Select **Skip Client Id Validation**.
10. Save your changes.
