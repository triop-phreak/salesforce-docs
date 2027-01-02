---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 640224df191a82db5eb4701c848eb2b7fee72e58e5944c5aae7993c46f9f75fa
title: Tax and Revenue Connect API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/aps-tr-connect-api.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/aps-tr-connect-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3d2a559e444eec870290754f036e00ce39176f6c30bd3b67051e7aa8dd9902a
products:
  - Public Sector
---

# Tax and Revenue Connect API

Reference for the Connect REST resources the self-service Taxpayer Portal uses to retrieve the logged-in taxpayer's records from the Tax and Revenue data model objects.

## Endpoint

The taxpayer portal reads the logged-in taxpayer's records through two Connect REST resources. Both requests use POST. The server resolves the taxpayer from the authenticated user.

-   `POST /services/data/v68.0/connect/public-sector/tax-revenue/tax-account/profile` returns the display name and the tax years that have filings. The body is an empty JSON object. See [Tax Revenue Profile (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-tax-revenue-profile.md).
-   `POST /services/data/v68.0/connect/public-sector/tax-revenue/tax-account/activities` returns activity for one tax year. The response includes only the views and sub-views named in the body. See [Tax Constituent Activity (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-tax-constituent-activity.md).

A failed activity section returns HTTP 200 with an error on that section. Request-level failures use HTTP error status codes. See the resource topics for the status codes.

Flow calls the same profile and activity data through the [Get Taxpayer Profile Action](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-get-taxpayer-profile.md) and the [Get Taxpayer Activity Action](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-get-taxpayer-activity.md).

## Authentication and Authorization

Requests to these resources are made on behalf of the authenticated portal user. These conditions must all be true for a taxpayer query to succeed:

|Layer|Requirement|
|-----|-----------|
|1|User has AccessPubSecTaxRevenueExternal permission.|
|2|The portal-user query gate is open for your org.|
|3|Sensitive fields are blocked by the API field denylist (hard-coded; always active).|
|4|The user's permission set is mapped to the Tax and Revenue Data Space (dataspace scope).|
|5|Results are limited to the taxpayer resolved from the authenticated session.|
|6|A data governance policy at the Authenticated external user level explicitly allows access to the queried DMOs.|

## Row Isolation

The portal enforces row-level isolation so each taxpayer can retrieve only their own records. The Connect API applies that scope on the server from the authenticated session. Escalating a portal user's permissions doesn't grant access to other taxpayers' data.

The resolution path that the API uses is:

-   ContactId from the authenticated session
-   CRM-synced Account
-   AccountIdentityLink → UnifiedRecordId
-   All source party IDs linked to that Unified profile
-   TaxAccountDmo WHERE AccountId IN (...) → child records

If Identity Resolution hasn't yet linked a newly registered taxpayer, profile and activity requests fail until a ruleset run creates the link. See [Tax Revenue Profile (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-tax-revenue-profile.md) and [Tax Constituent Activity (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-tax-constituent-activity.md) for the error responses.

## DMO API Name Format

DMO API names depend on which data space your org uses. The Connect resources query these names for the logged-in taxpayer.

|Data Space|DMO API Name Pattern|Example|
|----------|--------------------|-------|
|Default|`_std__dlm`|`TaxFiling_std__dlm`|
|Non-default (dedicated)|`__std__dlm`|`ds1_TaxFiling_std__dlm`|

Use the Data Space prefix consistently across all DMO names in a query—mixing prefixed and unprefixed names in the same query isn't supported.

## Field Access Restrictions

Two separate mechanisms restrict which fields portal users can retrieve.

-   Hard-coded API field denylist: The Connect API always blocks known-sensitive fields for portal users. This denylist is shipped with the platform and is always active.
-   Admin-configured data governance policies: Admins create DENY and MASK policies at the Authenticated external user authorization level. See [Data Governance Policies for Tax Data](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/aps-tr-data-governance-policies.md)

## Example Activity Request

This example requests filings with participants, line items, and address, plus payments and document items, for tax year 2025. See [Tax Constituent Activity Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/requests/connect-requests-tax-constituent-activity-input.md) for the full request.


```nolang
POST /services/data/v68.0/connect/public-sector/tax-revenue/tax-account/activities
Content-Type: application/json

{
  "taxYear": "2025",
  "views": {
    "filings": { "subViews": ["participants", "lineItems", "address"] },
    "payments": {},
    "documents": { "subViews": ["items"] }
  }
}
```

**See Also**  


-   [*Public Sector Developer Guide:* Tax Revenue Profile](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-tax-revenue-profile.md)
-   [*Public Sector Developer Guide:* Tax Constituent Activity](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-tax-constituent-activity.md)

