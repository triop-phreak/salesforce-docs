---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 405b48e29a503bac980308279ec7bd45752fc94c2904b22c3d9183d4b72cd3ce
title: license Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cli-reference-license-commands-unified.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cli-reference-license-commands-unified.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d26d55016cff3d1514e751fee468c2ea3b44158ab249fdbc3732b91914f7937
products:
  - AppExchange
---

# `license` Commands

Commands to provision and manage Permission Set Licenses in a scratch org.

## `license provision`

Provision Permission Set Licenses (PSL) into a target org.

### Description for `license provision`

Provision Permission Set Licenses (PSL) into the target org. Successful execution sets the quantity of seats for the given PSL in the indicated org.

There are two ways to run this command. You can provide the information to identify a single PSL via command line flags, or provision multiple PSLs in a single call by supplying a JSON formatted file.

See [sf license provision](https://github.com/salesforcecli/plugin-license-management#sf-license-provision) for the format and options contained within the JSON file.

### Examples for `license provision`

Provision a single Permission Set License into an org:

```nolang
sf license provision --target-org myScratchOrg --namespace demo --license newLicense --quantity 5
```

Use a JSON formatted input file to provision one or more Permission Set Licenses into an org:

```nolang
sf license provision --target-org myScratchOrg --definition-file test/config/provisionPSLs.json
```

### Flags

- `--json`

    - : Optional

      Format output as json.

      Type: boolean

 - `--flags-dir` FLAGS-DIR

    - : Optional

      Import flag values from a directory.

      Type: option

 - `-o` | `--target-org` TARGET-ORG

    - : Required

      Username or alias of the target org. Not required if the `target-org` configuration variable is already set.

      Type: option

 - `--api-version` API-VERSION

    - : Optional

      Override the api version used for api requests made by this command

      Type: option

 - `-n` | `--namespace` NAMESPACE

    - : Optional

      License package namespace.

      Type: option

 - `-l` | `--license` LICENSE

    - : Optional

      Permission Set License name.

      Type: option

 - `-q` | `--quantity` QUANTITY

    - : Optional

      Number of licenses to provision.

      Type: option

 - `-f` | `--definition-file` DEFINITION-FILE

    - : Optional

      Path to a JSON file that contains the PSL provisioning request information.

      Type: option



