---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f81857cff152531d1121234d97ff97867ce2eee984c0fe40924bff68fd30e46c
title: Configuration Variables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-dev/workspace-setup/sfdx-dev-cli-config-values.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-dev-cli-config-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a71ada098f197b34c2e43dd5ecc8d55e2e85f3d4b95607a0853882853456c815
products:
  - Salesforce Platform
---

# Configuration Variables

You can set configuration (config) variables for your current project or for all projects. You can set two kinds of config variables: global and local. Global config variables apply to all projects on your computer. Local config variables apply to a specific project. Local config variables override global ones when commands are run from within a Salesforce DX project directory.

To set a config variable for the current project:

```nolang
sf config set name <value>
```

For local config variables, you must issue the command from within the Salesforce DX project directory.

To set the config variable for all your projects:

```nolang
sf config set name <value> --global
```

You can issue global commands anywhere or within any Salesforce DX project, yet they apply to all the Salesforce CLI commands you run.

View the local and global config variables that you have set with the `config list` command. The output lists the local variables for the project directory from which you’re running the command and all global variables.

```nolang
sf config list
```

```nolang
List Config
==========================================================
| Name                Value                       Location
| ─────────────────── ─────────────────────────── ────────
| org-instance-url    https://test.salesforce.com Local
| org-max-query-limit 20000                       Local
| target-dev-hub      DevHub                      Local
```

To return one or more previously set config variables, use `config get`. It’s often useful to specify JSON output for this command for easier parsing in a continuous integration (CI) environment. For example, to return the value of `target-org` and `target-dev-hub`:

```nolang
sf config get target-org target-dev-hub --json
```

To unset a config variable, run the `config unset` command. For example, to unset the `org-instance-url` config variable:

```nolang
sf config unset org-instance-url
```

**note:** Alternately, you can set all CLI config variables as environment variables. Environment variables override config variables.

## List of Configuration Variables

These are the Salesforce CLI configuration variables.

### org-api-version

The API version for a specific project or all projects. Normally, Salesforce CLI assumes that you’re using the same version of the CLI as the Dev Hub org.

This example sets the API version for all projects (globally) to 57.0.

```nolang
sf config set org-api-version 57.0 --global
```

Be sure not to confuse this config variable with the [`sourceApiVersion`](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_config.htm) project option, which has a similar name. See [How API Version and Source API Version Work in Salesforce CLI](https://developer.salesforce.com/docs/platform/sfdx-setup/sfdx-setup-apiversion.md) for more information.

Environment variable: SF_ORG_API_VERSION

```nolang
SF_ORG_API_VERSION=57.0
```

### org-capitalize-record-types

Specifies whether Salesforce CLI capitalizes the first letter of a default record type when it creates a scratch org. Valid values are `true` or `false`. The default value is `true`.

Default record types are defined in the `objectSettings` option of a scratch org definition file, as described in [Scratch Org Definition File Options](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_def_file.htm). The setting is required before installing a package that creates record types.

```nolang
sf config set org-capitalize-record-types false --global
```

Environment variable: SF_CAPITALIZE_RECORD_TYPES

### org-custom-metadata-templates

Specifies either a local directory or a cloned GitHub repository that contains the default custom code templates used by the `project generate` command. The GitHub URL points to either the root directory that contains your templates or to a subdirectory on a branch in the repo that contains your templates. For example:

```nolang
sf config set org-custom-metadata-templates https://github.com/mygithubacct/salesforcedx-templates
```

Environment variable: SF_ORG_CUSTOM_METADATA_TEMPLATES

```nolang
SF_ORG_CUSTOM_METADATA_TEMPLATES=https://github.com/mygithubacct/salesforcedx-templates
```

### target-org

The username or alias for an org that all commands run against by default.

```nolang
sf config set target-org test-scratch-org@example.com
```

Environment variable: SF_TARGET_ORG

```nolang
SF_TARGET_ORG=test-scratch-org@example.com
```

### target-dev-hub

The username or alias for your default Dev Hub org.

```nolang
sf config set target-dev-hub my-dev-hub@devhub.org
```

Environment variable: SF_TARGET_DEV_HUB

```nolang
SF_TARGET_DEV_HUB=my-dev-hub@devhub.org
```

### target-devops-center (DevOps Center commands only)

The username or alias for the org in which DevOps Center is installed.

```nolang
sf config set target-devops-center myDevOpsCenterOrg@example.com
```

### disable-telemetry

By default, Salesforce CLI collects usage information, user environment information, and crash reports. This option allows you to opt out.

```nolang
sf config set disable-telemetry true
```

Environment variable: SF_DISABLE_TELEMETRY

### org-instance-url

The URL of the Salesforce instance that’s hosting your org. Default value is `https://login.salesforce.com`. We recommend that you set this config variable to the My Domain login URL for your org. You can find the My Domain login URL on the My Domain page in Setup.

```nolang
sf config set org-instance-url https://yoda.my.salesforce.com
```

Environment variable: SF_ORG_INSTANCE_URL

```nolang
SF_ORG_INSTANCE_URL=https://yoda.my.salesforce.com
```

### org-max-query-limit

The maximum number of Salesforce records returned by a Salesforce CLI command. Default value is 10,000.

For example, let’s say you run `sf org list metadata -m Role` on a Salesforce org that has 15,000 roles. By default the command displays only 10,000 roles. A message warns you that the command retrieved only some of the roles. To see all of them, set this config variable to a larger number.

```nolang
sf config set org-max-query-limit 20000
```

Environment variable: SF_ORG_MAX_QUERY_LIMIT

```nolang
SF_ORG_MAX_QUERY_LIMIT=200000
```

### org-metadata-rest-deploy

If `true`, Salesforce CLI uses Metadata REST API for deployments. By default, Salesforce CLI uses SOAP. Deployments using REST aren’t bound by the 39-MB.zip file size limit that applies to SOAP deployments.

```nolang
sf config set org-metadata-rest-deploy true
```

Environment variable: SF_ORG_METADATA_REST_DEPLOY

**See Also**

- [Disable Salesforce CLI Data Collection and Metrics](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-dev-cli-telemetry.md)
- [CLI Parameter Resolution Order](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-dev-cli-param-resolution.md)
- [_Salesforce DX Developer Guide_: Salesforce DX Usernames and Orgs](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-cli-usernames-orgs.html)
- [_Salesforce DX Developer Guide_: Authorization](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth.html)
