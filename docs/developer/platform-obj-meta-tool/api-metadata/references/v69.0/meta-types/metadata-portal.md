---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90faa187240f9afc1162c8d066b5bfad20535bb8eb48d51e3ee7b04f9910c61d
title: Portal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-portal.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-portal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98d6508e712493465361bbfd3f37a386c96308932dd089c275495f4f575b84a4
products:
  - Salesforce Platform
---
# Portal

The Portal metadata type represents a partner portal.

To use this metadata type, you must have a partner portal or Customer Portal enabled for your organization. For more information, see Partner Portal Overview in Salesforce Help.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Lightning Platform Portal components are stored in the `portals` directory of the corresponding package directory. The file name matches the portal name, and the extension is `.portal`.

## Version

Lightning Platform Portal components are available in API version 15.0 and later.

## Special Access Rules

All users, including unauthenticated guest users, can view portals via the API.

## Fields

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Denotes whether this portal is active.

### admin

- **Type:** string
- **Required:** No
- **Description:** The full name of the user designated to administer the portal.

### defaultLanguage

- **Type:** string
- **Required:** No
- **Description:** The default language for HTML messages for the portal. Use the abbreviation for the language, for example, en_US for United States English.

### description

- **Type:** string
- **Required:** No
- **Description:** The portal description.

### emailSenderAddress

- **Type:** string
- **Required:** Yes
- **Description:** Required. The email address used when sending emails using templates configured from the portal (for example, for resetting the password).

### emailSenderName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name to display when sending emails using templates configured from the portal (for example, for resetting the password).

### enableSelfCloseCase

- **Type:** boolean
- **Required:** No
- **Description:** For the Customer Portal, allows portal users to close their own cases.

### footerDocument

- **Type:** string
- **Required:** No
- **Description:** The file to be used as the footer for this portal.

### forgotPassTemplate

- **Type:** string
- **Required:** No
- **Description:** The email template to use when a user clicks the **Forgot Password** link.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

### fullName

- **Type:** string
- **Required:** No
- **Description:** Required. The name of the portal.

Inherited from Metadata , this field is defined in the WSDL for this metadata type. It must be specified when creating, updating, or deleting. See `createMetadata()` to see an example of this field specified for a call.

### headerDocument

- **Type:** string
- **Required:** No
- **Description:** The file to be used as the header for this portal.

### isSelfRegistrationActivated

- **Type:** boolean
- **Required:** No
- **Description:** Determines whether self-registration is active or not for this portal.

### loginHeaderDocument

- **Type:** string
- **Required:** No
- **Description:** The file to be used as the header for this portal's login page.

### logoDocument

- **Type:** string
- **Required:** No
- **Description:** The file to be used as the logo for this portal.

### logoutUrl

- **Type:** string
- **Required:** No
- **Description:** The URL that the user is redirected to on logout.

### newCommentTemplate

- **Type:** string
- **Required:** No
- **Description:** The email template to be used for auto-notifications on new case comments.

### newPassTemplate

- **Type:** string
- **Required:** No
- **Description:** The email template to be used for auto-notifications on password reset.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

### newUserTemplate

- **Type:** string
- **Required:** No
- **Description:** The email template to be used for auto-notifications on new user creation.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

### ownerNotifyTemplate

- **Type:** string
- **Required:** No
- **Description:** The email template to be used for auto-notifications on owner change.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

### selfRegNewUserUrl

- **Type:** string
- **Required:** No
- **Description:** The URL of the self-registration page.

### selfRegUserDefaultProfile

- **Type:** string
- **Required:** No
- **Description:** The default profile for self-registered users.

### selfRegUserDefaultRole

- **Type:** PortalRoles (enumeration of type string)
- **Required:** No
- **Description:** The default role for self-registered users. The valid values are:

- Executive
- Manager
- User
- PersonAccount

### selfRegUserTemplate

- **Type:** string
- **Required:** No
- **Description:** The email template to be used for auto-notifications on self-registration.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

### showActionConfirmation

- **Type:** boolean
- **Required:** No
- **Description:** Determines whether confirmation messages are displayed for actions in the portal.

### stylesheetDocument

- **Type:** string
- **Required:** No
- **Description:** The Document object to be used as the CSS style sheet for this portal.

### type

- **Type:** PortalType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type for this portal. The valid values are:

- CustomerSuccess
- Partner

## Declarative Metadata Sample Definition

Here’s a sample XML definition of a portal.

```
<?xml version="1.0" encoding="UTF-8"?>
<Portal xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <description>Customer Portal</description>
    <emailSenderName>rguest@albany.com</emailSenderName>
    <enableSelfCloseCase>false</enableSelfCloseCase>
    <forgotPassTemplate>unfiled$public/ChangePwdEmail</forgotPassTemplate>
    <isSelfRegistrationActivated>false</isSelfRegistrationActivated>
    <newPassTemplate>unfiled$public/ChangePwdEmail</newPassTemplate>
    <newUserTemplate>unfiled$public/NewUserEmail</newUserTemplate>
    <selfRegUserTemplate>unfiled$public/SelfRegUserEmail</selfRegUserTemplate>
    <showActionConfirmation>false</showActionConfirmation>
    <type>CustomerSuccess</type>
</Portal>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

