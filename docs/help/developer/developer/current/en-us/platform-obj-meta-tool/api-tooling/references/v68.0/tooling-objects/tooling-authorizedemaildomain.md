---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c08068729d1b89a04ebf872a3e583d868fe476d107f85b1f53faa995032ea606
title: AuthorizedEmailDomain
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-authorizedemaildomain.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-authorizedemaildomain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4411b318f538f93f0188a21b860b32dd60913d06a75826ff1f76f99b30e14f7
products:
  - Salesforce Platform
---
# AuthorizedEmailDomain

Represents an authorized domain for email verification.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 64.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- To create or modify authorized email domains, users must have the Email Administration permission.

## Fields

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the record in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is automatically generated but you can supply your own value if you create the record using the API.

Note these important considerations.

- When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.
- Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### DomainName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** The unique domain name.

### IsDomainOwnershipVerified

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether Salesforce successfully verified ownership of this domain (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### IsEmailChangeVerfRqr

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 68.0
- **Description:** Indicates whether email address verification is required for updated user email addresses, user return email addresses, and organization-wide email addresses on this domain (`true`) or not (`false`).

The default value is `true`.

When `IsDomainOwnershipVerified` is `false`, then `IsEmailChangeVerfRqr` has no effect.
- **Default value:** false

### IsEmailVerificationRequired

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether address verification is required before Salesforce can send email for new users and new organization-wide email addresses with email addresses on this domain (`true`) or not (`false`).

The default value is `true`.

When `IsDomainOwnershipVerified` is `false`, `IsEmailVerificationRequired` has no effect.

When `IsDomainOwnershipVerified` is `true`, `IsEmailVerificationRequired` and `IsEmailChangeVerfRqr` determine when address verification is required for updated user email addresses, user return email addresses, and organization-wide email addresses on this domain.

- If `IsEmailVerificationRequired` and `IsEmailChangeVerfRqr` are `true`, then email address verification is always required before Salesforce can send email for users and organization-wide email addresses with email addresses on this domain.
- If `IsEmailVerificationRequired` is `true` and `IsEmailChangeVerfRqr` is `false`, then address verification isn’t required for new user email addresses, new user return email addresses, and new organization-wide email addresses on this domain. However, address verification is required when an existing user email address, user return email address, or organization-wide email address is updated to an address on this domain.
- If `IsEmailVerificationRequired` and `IsEmailChangeVerfRqr` are `false`, then address verification is never required for user email addresses, user return email addresses, and organization-wide email addresses on this domain.
To learn how these settings affect the permissions required to update email addresses, see [Use a Verified Domain for User-Level Email Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&type=5) in Salesforce Help.
- **Default value:** false

### IsUsedForE360DynamicReplyDomain

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the language of the authorized email domain. The value for this field is the language value of the org.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Master label for this object. This display value is the internal label that is not translated.

## Usage

Domain verification is required to bypass email verification for an authorized email domain.

To verify ownership of an authorized email domain, first create an AuthorizedEmailDomain with `IsDomainOwnershipVerified` set to `false`.

Then determine the verification code for the authorized email domain. Use the format `orgId=AuthorizedEmailDomainId` where `orgId` is the 15-digit ID for your Salesforce org and `AuthorizedEmailDomainId` is the authorized email domain `Id`. You can also find the verification code on the Authorized Email Domains page in Setup.

Add a DNS TXT record for the `DomainName` with or without `_sfdv.` as a prefix that points to a verification code.

Here’s an example of a DNS TXT record for an authorized email domain with a `DomainName` of ` example.com` and an `AuthorizedEmailDomainId` of 1TB00000000000B in an org with ID 00D000000000P08.

```
Name                TTL  CLASS  TYPE     VALUE
-------------------------------------------------------------------- 
example.com.        600  IN     TXT      "00D000000000P08=1TB00000000000B”
```

**note:** This example is a raw TXT record. The trailing dot in `example.com.` tells the DNS server that the name is absolute, stopping the provider from appending anything to the domain name. Check with your DNS provider to determine how to enter the name in their system to get this result.

Here’s an example of a DNS TXT record for the same domain with the `_sfdv.` prefix.

```
Name                TTL  CLASS  TYPE     VALUE
-------------------------------------------------------------------- 
_sfdv.example.com.  600  IN     TXT      "00D000000000P08=1TB00000000000B”
```

If a DNS TXT record already exists for `DomainName` and `_sfdv.DomainName`, you can create a second TXT record for one of those names or you can append the verification code to the value list of an existing TXT record. To append a value, separate the values with a semicolon (`;`).

**note:** Changes to DNS can take up to 48 hours to propagate across the internet.

To start the domain verification process after the required DNS TXT record exists, set `IsDomainOwnershipVerified` to `true`. If that verification process succeeds, `IsDomainOwnershipVerified` remains `true`. Otherwise, an error is returned and `IsDomainOwnershipVerified` is set to `false`.

For more information and examples, see [Set Up an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&type=5) in Salesforce Help.

