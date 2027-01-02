---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85101160556985b4de9eef0a3b186c1bab665c060a8dfb609726455c7c44c2f7
title: User Definition File for Customizing a Scratch Org User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/sfdx-dev-scratch-orgs-users-def-file.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-users-def-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96671c5c348b80e3c408633d26de108ea7064c32854b1506d9cb0ffbfe9f229a
products:
  - Salesforce Platform
---

# User Definition File for Customizing a Scratch Org User

To customize a new scratch org user, rather than use the default and generated values, create a definition file.

The user definition file uses JSON format and can include any Salesforce User object field and these Salesforce DX-specific options.

| Salesforce DX Option | Description                                                                                                                                                                                                                                               | Default If Not Specified |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `permsets`           | An array of permission sets assigned to the user. Separate multiple values with commas, and enclose in square brackets. You must have previously deployed the permission sets to the scratch org with `project deploy start`.                             | None                     |
| `generatePassword`   | Boolean. Specifies whether to generate a random password for the user. If set to `true`, `org create user` displays the generated password after it completes. You can also view the password with the `org display user` CLI command.                    | False                    |
| `profileName`        | Name of a profile to associate with the user. Similar to the ProfileId field of the User object except that you specify the name of the profile and not its ID. Convenient when you know only the name of the profile.                                    | Standard User            |
| `roleDeveloperName`  | Developer name (API name) of a role to assign to the new scratch org user. The value corresponds to the `UserRole.DeveloperName` object field in the org. You must have previously deployed the user role to the scratch org with `project deploy start`. | None                     |

The user definition file options are case-insensitive. However, we recommend that you use lower camel case for the Salesforce DX-specific options and upper camel case for the User object fields. This format is consistent with other Salesforce DX definition files.

This user definition file includes some User object fields and all four Salesforce DX options (`profileName`, `permsets`, `generatePassword`, and `roleDeveloperName`).

```nolang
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

In the example, the username `tester1@sfdx.org` must be unique across the entire Salesforce ecosystem. Otherwise, the `org create user` command fails. We recommend that you use the `--set-unique-username` flag, which overrides the value in the configuration file and ensures a unique username. The alias in the Alias option is different from the alias that you specify with the `--set-alias` flag of `org create user`. Use the Alias option only with the Salesforce UI. The `--set-alias` flag is local to the computer from which you run the CLI, and you can use it with other CLI commands.

Indicate the path to the user definition file with the `--definition-file` flag. You can name this file whatever you like and store it anywhere the CLI can access.

```nolang
sf org create user --set-alias qa-user --definition-file config/user-def.json --target-org my-scratch
```

You can override an option in the user definition file by specifying it as a name-value pair at the command line. This technique allows multiple users or continuous integration jobs to share a base definition file and then customize options when they run the command. This example overrides the username, list of permission sets, and whether to generate a password.

```nolang
sf org create user --set-alias qa-user --definition-file config/user-def.json permsets="Dreamy,Cloudy" Username=tester345@sfdx.org generatePassword=false --target-org my-scratch
```

You can also add options at the command line that aren’t in the user definition file. This example adds the City option.

```nolang
sf org create user --set-alias qa-user --definition-file config/user-def.json City=Oakland --target-org my-scratch
```

**See Also**

- [User sObject API Reference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_user.htm)
