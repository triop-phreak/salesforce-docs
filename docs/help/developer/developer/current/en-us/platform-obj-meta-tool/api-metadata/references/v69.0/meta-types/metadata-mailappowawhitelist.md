---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e0a4da612d79ec8d187b2c3c1e1c7226ea5a4e848e00346953740b4c6202de2
title: MailAppOwaWhitelist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-mailappowawhitelist.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mailappowawhitelist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b1f9b149bd7852857f589dfc76256d191721e854bae87bcd30cb4f3290c591a
products:
  - Salesforce Platform
---
# MailAppOwaWhitelist

Represents the allowed domain entries for a mail application configured with the Outlook Web App (OWA). Permits admins to retrieve, deploy, and migrate the OWA allowlist across orgs declaratively, instead of managing it only through Setup.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

MailAppOwaWhitelist components have the suffix `.mailAppOwaWhitelist` and are stored in the `mailAppOwaWhitelists` folder.

## Fields

### domain

- **Type:** string
- **Required:** Yes
- **Description:** The OWA domain (URL) being allowlisted, for example https://outlook.office.com. Must begin with https://. Must be unique within the org.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The display name of the allowlist entry. Character limit of 80 characters.

## Declarative Metadata Sample Definition

The following is an example of a MailAppOwaWhitelist component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MailAppOwaWhitelist xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>MailAppOwaWhitelist</label>
    <domain>https://outlook.office.com</domain>
</MailAppOwaWhitelist>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>MailAppOwaWhitelist</members>
        <name>MailAppOwaWhitelist</name>
    </types>
    <version>68.0</version>
</Package>
```

