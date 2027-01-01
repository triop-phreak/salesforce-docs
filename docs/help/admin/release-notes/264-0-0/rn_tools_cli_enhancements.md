---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56d0f6dba0c73a24765c2df8cf2f4d2435647a4faae1d67ef654f7a82d881bca
title: Keep up with the Latest Salesforce CLI Enhancements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tools_cli_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tools_cli_enhancements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 096a35d74deefb3c0146970dac1c8cc117de78303da0bc28dcd00f281de407ed
description: Stay up to date with recent Salesforce CLI enhancements.
products:
  - Cross Cloud
release: "264"
---
# Keep up with the Latest Salesforce CLI Enhancements

Stay up to date with recent Salesforce CLI enhancements.

**Where:** These changes apply to Salesforce CLI version 2.131.7 and later.

**How:** Read the [Salesforce CLI weekly release notes](https://github.com/forcedotcom/cli/blob/main/releasenotes/README.md#salesforce-cli-release-notes) for detailed information about all the new and changed features and fixed issues in recent weekly releases.

## Enhanced Credential Security in Salesforce CLI Commands

To improve security and reduce the accidental exposure of sensitive credentials, Salesforce CLI no longer includes access tokens, SFDX Auth URLs, and user passwords in the output of these commands:

- `org display`
- `org list --json`
- `org create scratch --json`
- `org resume scratch --json`
- `org display user --json`
- `org list users --json`
- `org login jwt --json`
- `org login web --json`
- `org login sfdx-url --json`
- `org login access-token --json`
- `org list auth --json`

Use these new commands to view the credentials:

- `org auth show-access-token`: Shows the current access token.
- `org auth show-sfdx-auth-url`: Shows the SFDX Auth URL.
- `org auth show-user-password`: Shows the stored user password.

As a temporary override during the transition period, you can set the environment variable `SF_TEMP_SHOW_SECRETS=true` to restore the previous behavior. This override will be turned off in a future release.

## Use Unverified Email Domains in Scratch Orgs

Send emails from a scratch org to users with unverified email domains by setting the `EmailAuthorizationSettings.enableSubstituteFromAddress` field to `true` in your scratch org definition file. With this scratch org feature you can work around the [Salesforce requirement](https://help.salesforce.com/s/articleView?id=005316090&type=1&language=en_US) that emails sent from Salesforce must have verified email domains. This feature is useful if, for example, you run Apex tests in the scratch org that send emails to test users.

Here's an example of including this setting in a scratch org definition file:

```
{
  "orgName": "My Company",
  "edition": "Developer",
  "features": ["EnableSetPasswordInApi"],
  "settings": {
    "lightningExperienceSettings": {
      "enableS1DesktopEnabled": true
    },
    "mobileSettings": {
      "enableS1EncryptedStoragePref2": false
    },
    "emailAuthorizationSettings": {
      "enableSubstituteFromAddress": true
    }
  }
}
```

## Scaffold Asynchronous Apex Classes with Built-In Best Practices

Scaffold asynchronous Apex classes with built-in best practices with these values of the `--template` flag of the `template generate apex class` CLI command: `Batchable` and `Queueable`.

- The `Batchable` template generates a strongly typed `Database.Batchable<SObject>` with a typed `List<SObject>` scope, inline (compile-checked) Salesforce Object Query Language (SOQL) query instead of a dynamic string query, and `Database.RaisesPlatformEvents` so that batch iteration failures surface as platform events.
- The `Queueable` template generates a `Queueable` class that implements `Finalizer` and attaches it, ensuring post-job logic runs reliably even after an unhandled exception. The generated code explicitly handles `UNHANDLED_EXCEPTION` cases.

This example generates a batchable class for processing accounts:

```
sf template generate apex class --name ProcessAccounts --template Batchable
```

This example generates a queueable class for sending emails:

```
sf template generate apex class --name SendEmail --template Queueable
```

## Query Package Dependencies Protected by Installation Key

Query the dependencies of a package version that is protected by an installation key with the `--installation-key` flag (short name `-k`) of the `package version displaydependencies` command. For example:

```
sf package version displaydependencies --package 04t.. --installation-key YOUR_KEY --target-dev-hub devhub@example.com
```

## Assign User Role to a Scratch Org User

Assign a user role to a scratch org user with the new `roleDeveloperName` option of the user definition file. You specify this file when you run the `org create user` command to create a user. Set the option to the developer name (API name) of the role. The value corresponds to `UserRole.DeveloperName` in the org.

In this sample user definition file, the user is assigned the `Customer_Support` role:

```
{
    "Username": "tester1@sfdx.org",
    "LastName": "Hobbs",
    "Email": "tester1@sfdx.org",
    "Alias": "tester1",
    "TimeZoneSidKey": "America/Denver",
    "LocaleSidKey": "en_US",
    "EmailEncodingKey": "UTF-8",
    "LanguageLocaleKey": "en_US",
    "profileName": "Standard Platform User",
    "permsets": ["Dreamhouse", "Cloudhouse"],
    "generatePassword": true,
    "roleDeveloperName": "Customer_Support"
}
```

#### See Also

- [_GitHub_: Salesforce CLI Release Notes](https://github.com/forcedotcom/cli/blob/main/releasenotes/README.md)
- [_Salesforce CLI Setup Guide_](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)
- [_Salesforce CLI Command Reference_](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_top.htm)
- [_Salesforce CLI Plugin Developer Guide_](https://developer.salesforce.com/docs/platform/salesforce-cli-plugin/guide/conceptual-overview.html)
- [_Salesforce DX Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm)