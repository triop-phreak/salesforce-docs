---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d59b42be5a0b9820b2b706f2c38eeb28dd45608f46083d8a859cf74df0bbd6e8
title: EmployeeUserSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-employeeusersettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-employeeusersettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aed1ba49279b35414fd6e6d530ead16540bb8ca78c2ea9c4e1bedaf46839aa5f
products:
  - Salesforce Platform
---

# EmployeeUserSettings

Represents the employee-user settings used for automatically creating or syncing employee and user data in work.com orgs.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

A EmployeeUserSettings component file has the suffix `.settings` and is stored in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 50.0.

## Special Access Rules

Access to the EmployeeUserSettings type requires the Workplace Command Center permission set license available in the org and assigned to the user. The WorkplaceCommandCenterUser scratch org feature must also be enabled in the org.

## Fields

### emailEncoding

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The default encoding setting is Unicode: `UTF-8`.

Valid values include:
- **Possible values:**
  - **UTF-8** — Unicode (UTF-8)
  - **ISO-8859-1** — General US & Western Europe (ISO-8859–1, ISO-LATIN-1)
  - **Shift_JIS** — Japanese (Shift-JIS)
  - **ISO-2022-JP** — Japanese (JIS)
  - **EUC-JP** — Japanese (EUC-JP)
  - **x-SJIS_0213** — Japanese (Shift-JIS_2004)
  - **ks_c_5601-1987** — Korean (ks_c_5601-1987)
  - **Big5** — Traditional Chinese (Big5)
  - **GB2312** — Simplified Chinese (GB2312)
  - **Big5-HKSCS** — Traditional Chinese Hong Kong (Big5–HKSCS)

### enableEmployeeAutoCreateUser

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, users are auto-created when a new employee record is created. The default value for this field is `false`.

### enableEmployeeIsSourceOfTruth

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, the employee record is the source of truth. The default value for this field is `false`.

### permset

- **Type:** string
- **Required:** No
- **Description:** Represents a set of permissions that's used to grant more access to a user. You can use permission sets to grant access but not to deny access.

### profile

- **Type:** string
- **Required:** Yes
- **Description:** Required. Represents a user profile. A profile defines a user’s permission to perform different functions within Salesforce.

### usernameSuffix

- **Type:** string
- **Required:** No
- **Description:** Represents a domain name. We create a unique login by combining this domain name with each employee’s username.

## Declarative Metadata Sample Definition

```

```

The following is an example `EmployeeUser.settings-meta.xml` that deploys the EmployeeUserSettings metadata to an org. The file is in the dir path `force-app/main/default/settings`:

```
<?xml version="1.0" encoding="UTF-8"?>
<EmployeeUserSettings xmlns="http://soap.sforce.com/2006/04/metadata">
<emailEncoding>ISO-8859-1</emailEncoding>
<enableEmployeeAutoCreateUser>true</enableEmployeeAutoCreateUser>
<enableEmployeeIsSourceOfTruth>false</enableEmployeeIsSourceOfTruth>
<profile>MarketingProfile</profile>
<usernameSuffix>example.com</usernameSuffix>
</EmployeeUserSettings>
```

The following example of `package.xml` file retrieves the EmployeeUserSettings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
<types>
<name>Settings</name>
<members>EmployeeUser</members>
</types>
<version>50.0</version>
</Package>
```

