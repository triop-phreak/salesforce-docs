---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29d9e0fe848bbc23aa36703481afb3fd4c6268f6114d412761bf62a98bec0eb4
title: OrgDomainLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-orgdomainlog.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-orgdomainlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89d8e921c10605935b76055d9829b4cc09d2db51a1d1b1116c5bfbf66dd46e63
products:
  - Salesforce Platform
---

# OrgDomainLog

Represents a Salesforce org’s previous My Domain.

## Version

Introduced in API version 51.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### DomainPartition

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 55.0
- **Description:** The partition for this org. When `none`, partitioned domains aren’t enabled. Otherwise, My Domain hostnames include the partition value. For example, the format of a My Domain login hostname for a Developer Edition org with partitioned domains is `MyDomainName.develop.my.salesforce.com`.

Possible values are:

Available in API version 55.0 and later.
- **Possible values:**
  - **none** — None — Indicates that this org doesn’t use partitioned domains.
  - **sandbox** — Sandbox — Used in sandboxes with enhanced domains. These orgs are always partitioned.
  - **develop** — Develop — Used in Developer Edition orgs. Also used in patch orgs where partitioned domains were deployed before Winter ’24.
  - **patch** — Patch — Used in patch orgs. Available in API version 59.0 and later.
  - **trailblaze** — Trailblaze — Used in Trailblazer Playgrounds.
  - **scratch** — Scratch — Used in scratch orgs.
  - **demo** — Demo — Used in demo orgs. Available in API version 60.0 and later.
  - **free** — Free — Reserved for internal use.
  - **sfdctest** — SFDC Test — Reserved for internal use.

### MyDomainName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A previous My Domain name for the Salesforce org.

### ProdSuffixType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** A previous Salesforce domain suffix, which is appended to the My Domain name.
- **Possible values:**
  - **MySalesforceLimited** — my.salesforce.com — `my.salesforce.com` without enhanced domains
  - **DatabaseLimited** — database.com — `database.com`
  - **CloudforceLimited** — cloudforce.com — `cloudforce.com`
  - **OrgLevelCertificateLimited** — my-salesforce.com — legacy version of `my-salesforce.com` that’s noncompliant with browser settings that block third-party cookies
  - **Restricted1** — my.salesforce.ms — Reserved for future use.
  - **MySalesforce** — my.salesforce.com — `my.salesforce.com` with enhanced domains
  - **Restricted2** — my.salesforce.cag — Reserved for future use.
  - **OrgLevelCertificate** — my-salesforce.com — `my-salesforce.com`

## Usage

To check for previous My Domain values for your org, first perform a GET request.

```
GET /services/data/v51.0/tooling/query?q=SELECT Id FROM OrgDomainLog
```

If that query returns a size of 1 or greater, previous My Domain values exist for the org. Each record represents a previous My Domain.

To use a GET request for the My Domain name and suffix, use this syntax with a OrgDomainLog record ID.

```
GET /services/data/v51.0/tooling/sobjects/MyDomainLog/recordID
```

The following is an example response for a GET request querying a OrgDomainLog record ID.

```
{
  "attributes" : {
    "type" : "OrgDomainLog",
    "url" : "/services/data/v56.0/tooling/sobjects/OrgDomainLog/9UXXXXXXXXXXXXXOAA"
  },
  "Id" : "9UXXXXXXXXXXXXXOAA",
  "IsDeleted" : false,
  "CreatedDate" : "2022-10-02T21:04:38.000+0000",
  "CreatedById" : "005XXXXXXXXXXXXIAG",
  "LastModifiedDate" : "2022-10-02T21:04:38.000+0000",
  "LastModifiedById" : "005XXXXXXXXXXXXIAG",
  "SystemModstamp" : "2022-10-02T21:04:38.000+0000",
  "DomainPartition" : "none",
  "MyDomainName" : "mycompany",
  "ProdSuffixType" : "MySalesforceLimited"
}
```

