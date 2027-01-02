---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 940cc391d5d1537c9c99708fc97fd9cbfc613796b0db29d7b1e8f1597cc82d15
title: ApexEmailNotifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-apexemailnotifications.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-apexemailnotifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3c4f8c83469f836d26aea6f4f4ab983ccd5509cd9897076b9221b930ae35cca
products:
  - Salesforce Platform
---

# ApexEmailNotifications

The ApexEmailNotifications type allows you to define users and email addresses that receive email for unhandled Apex errors. Flow errors can also use this metadata type.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

The component filename is `apexEmailNotifications.notifications`. The Apex email notification file is stored in the `apexEmailNotifications` folder in the corresponding package directory.

## Version

Introduced in API version 49.0.

## Fields

### apexEmailNotification

- **Type:** [ApexEmailNotification[]](#apexemailnotification-type)
- **Required:** No
- **Description:** A specific Apex email notification. You can specify multiple notifications.

## ApexEmailNotification Type

Represents an Apex email notification.

**note:** Each ApexEmailNotification can contain an email or a user but not both.

**note:** Each ApexEmailNotification can contain an email or a user but not both.

### Fields

#### email

- **Type:** string
- **Required:** No
- **Description:** The external email address to which the notification is sent. Mutually exclusive with the `user` field.

#### user

- **Type:** string
- **Required:** No
- **Description:** The username of the Salesforce user to be notified. Mutually exclusive with the `email` field.

## Declarative Metadata Sample Definition

To deploy Apex email notifications, you can specify either the exact file name or use a wildcard in `package.xml`.

This example specifies the exact file name in `package.xml`.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>apexEmailNotifications</members>
        <name>ApexEmailNotifications</name>
    </types>
    <version>49.0</version>
</Package>
```

This example uses a wildcard in `package.xml`.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ApexEmailNotifications</name>
    </types>
    <version>49.0</version>
</Package>
```

This sample deploys an Apex email notification that notifies a Salesforce user in the org.

```
<?xml version="1.0" encoding="UTF-8"?>
<ApexEmailNotifications xmlns="http://soap.sforce.com/2006/04/metadata">
    <apexEmailNotification>
        <user>user1@example.com</user>
    </apexEmailNotification>
</ApexEmailNotifications>
```

This sample deploys an Apex email notification that notifies an external email address.

```
<?xml version="1.0" encoding="UTF-8"?>
<ApexEmailNotifications xmlns="http://soap.sforce.com/2006/04/metadata">
    <apexEmailNotification>
        <email>test@example.com</email>
    </apexEmailNotification>
</ApexEmailNotifications>
```

## Usage

Deploying ApexEmailNotifications deletes all previous notifications in the org. For example, consider two notifications, test1@example.com and test2@example.com, that are deployed in an org. When the following `apexEmailNotifications.notifications` is deployed, test1@example.com is deleted, because it's not in the deployed list.

```
<?xml version="1.0" encoding="UTF-8"?>
<ApexEmailNotifications xmlns="http://soap.sforce.com/2006/04/metadata">
 <apexEmailNotification>
 <email>test2@example.com</email>
 </apexEmailNotification>
</ApexEmailNotifications>
```

**note:** The ApexEmailNotifications metadata type isn't supported in ` destructiveChanges.xml`. To delete specific ApexEmailNotification items, deploy a new ApexEmailNotifications without those items. To delete all Apex email notifications in an org, deploy an empty list of ApexEmailNotifications.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

