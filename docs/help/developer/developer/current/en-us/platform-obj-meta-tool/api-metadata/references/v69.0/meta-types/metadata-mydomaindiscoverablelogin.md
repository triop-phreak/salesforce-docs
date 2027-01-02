---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c7e09a84f943ddd35d99bd7f305fda343a2016143d6aea523d8b5d9254ce35d
title: MyDomainDiscoverableLogin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-mydomaindiscoverablelogin.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mydomaindiscoverablelogin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ba089e54b4663adce84433eba8ad0aa1493d913f6b4b480efd114f85c1d4631
products:
  - Salesforce Platform
---
# MyDomainDiscoverableLogin

Represents the configuration settings when the My Domain login page type is Discovery. Login Discovery provides an identity-first login experience, where the login page contains the identifier field only. Based on the identifier entered, a handler determines how to authenticate the user.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

MyDomainDiscoverableLogin components have the suffix `.myDomainDiscoverableLogin` in the `myDomainDiscoverableLogins` folder.

## Version

Introduced in API version 48.0.

## Fields

### apexHandler

- **Type:** string
- **Required:** Yes
- **Description:** Required. The Apex handler class that contains the Discovery authentication logic.

### executeApexHandlerAs

- **Type:** string
- **Required:** No
- **Description:** The user who is executing the handler. Requires the Manage User permission.

### usernameLabel

- **Type:** string
- **Required:** No
- **Description:** The login prompt when the My Domain login page type is Discovery. This label supports localization with custom labels.

## Declarative Metadata Sample Definition

The following is an example of a MyDomainDiscoverableLogin component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MyDomainDiscoverableLogin xmlns="http://soap.sforce.com/2006/04/metadata">
    <apexHandler>MyDomainDiscLoginHandler</apexHandler>
    <executeApexHandlerAs>executeUser@example.com</executeApexHandlerAs>
    <usernameLabel>Enter your email</usernameLabel>
</MyDomainDiscoverableLogin>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>MyDomainDiscoverableLogin</name>
    </types>
    <version>48.0</version>
</Package>
```

## Usage

Use this type to access the My Domain Login Discovery Page. This type of login page prompts users to identity themselves with an email address, phone number, or custom identifier. My Domain Login Discovery performs an interview-based login process, where users are prompted to provide identity for authentication. For example, users receive a verification code that they enter to complete the login process.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

