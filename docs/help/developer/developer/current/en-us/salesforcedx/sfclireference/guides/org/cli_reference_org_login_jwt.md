---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30cfc4f4eacdde6099b079b35e09d0c9a460791442582fd4e2296b230991a357
title: org login jwt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_login_jwt.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_login_jwt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2962ad1d47b2ea3a658ea6f6edbe48b5e3b460955ea187d2565d207a9e9271ed
products:
  - Salesforce Platform
---


# org login jwt

Log in to a Salesforce org using a JSON web token (JWT).

## Description for org login jwt

Use this command in automated environments where you can’t interactively log in with a browser, such as in CI/CD scripts.

Logging into an org authorizes the CLI to run other commands that connect to that org, such as deploying or retrieving a project. You can log into many types of orgs, such as sandboxes, Dev Hubs, Env Hubs, production orgs, and scratch orgs.

Complete these steps before you run this command:

1. Create a digital certificate (also called digital signature) and the private key to sign the certificate. You can use your own key and certificate issued by a certification authority. Or use OpenSSL to create a key and a self-signed digital certificate.

2. Store the private key in a file on your computer. When you run this command, you set the --jwt-key-file flag to this file.

3. Create a custom connected app in your org using the digital certificate. Make note of the consumer key (also called client id) that’s generated for you. Be sure the username of the user logging in is approved to use the connected app. When you run this command, you set the --client-id flag to the consumer key.

See https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_jwt_flow.htm for more information.

We recommend that you set an alias when you log into an org. Aliases make it easy to later reference this org when running commands that require it. If you don’t set an alias, you use the username that you specified when you logged in to the org. If you run multiple commands that reference the same org, consider setting the org as your default. Use --set-default for your default scratch org or sandbox, or --set-default-dev-hub for your default Dev Hub.

## Aliases for org login jwt

`force:auth:jwt:grant`

`auth:jwt:grant`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--alias` | `-a` | **Type:** Value<br><br>Alias for the org. |
| `--client-id` | `-i` | **Type:** Value<br>**Required**<br><br>OAuth client ID (also called consumer key) of your custom connected app. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--instance-url` | `-r` | **Type:** Value<br><br>URL of the instance that the org lives on.<br><br>If you specify an --instance-url value, this value overrides the sfdcLoginUrl value in your sfdx-project.json file.<br><br>To specify a My Domain URL, use the format "https://&lt;MyDomainName&gt;.my.salesforce.com".<br><br>To specify a sandbox, set --instance-url to "https://&lt;MyDomainName&gt;--&lt;SandboxName&gt;.sandbox.my.salesforce.com". |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--jwt-key-file` | `-f` | **Type:** Value<br>**Required**<br><br>Path to a file containing the private key. |
| `--set-default` | `-s` | **Type:** Boolean<br><br>Set the authenticated org as the default that all org-related commands run against. |
| `--set-default-dev-hub` | `-d` | **Type:** Boolean<br><br>Set the authenticated org as the default Dev Hub. |
| `--username` | `-o` | **Type:** Value<br>**Required**<br><br>Username of the user logging in. |

## Examples for org login jwt

Log into an org with username jdoe@example.org and on the default instance URL (https://login.salesforce.com). The private key is stored in the file /Users/jdoe/JWT/server.key and the command uses the connected app with consumer key (client id) 04580y4051234051.

```shell
sf org login jwt --username jdoe@example.org --jwt-key-file /Users/jdoe/JWT/server.key --client-id 04580y4051234051
```

Set the org as the default and give it an alias:

```shell
sf org login jwt --username jdoe@example.org --jwt-key-file /Users/jdoe/JWT/server.key --client-id 04580y4051234051 --alias ci-org --set-default
```

Set the org as the default Dev Hub and give it an alias:

```shell
sf org login jwt --username jdoe@example.org --jwt-key-file /Users/jdoe/JWT/server.key --client-id 04580y4051234051 --alias ci-dev-hub --set-default-dev-hub
```

Log in to a sandbox using URL https://MyDomainName--SandboxName.sandbox.my.salesforce.com:

```shell
sf org login jwt --username jdoe@example.org --jwt-key-file /Users/jdoe/JWT/server.key --client-id 04580y4051234051 --alias ci-org --set-default --instance-url https://MyDomainName--SandboxName.sandbox.my.salesforce.com
```

