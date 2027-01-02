---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b24ea5b64abab002ca4d4b8569a3959509af0cc778c8ab423eb2137d3e9ba474
title: org login web
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_login_web.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_login_web.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3cfb7ed42a6476c482325bf5b7299b61f9fb2a03259a4cbbb01b80da9c1ee8e
products:
  - Salesforce Platform
---


# org login web

Log in to a Salesforce org using the web server flow.

## Description for org login web

Opens a Salesforce instance URL in a web browser so you can enter your credentials and log in to your org. After you log in, you can close the browser window.

Logging into an org authorizes the CLI to run other commands that connect to that org, such as deploying or retrieving metadata. You can log into many types of orgs, such as sandboxes, Dev Hubs, Env Hubs, production orgs, and scratch orgs.

We recommend that you set an alias when you log into an org. Aliases make it easy to later reference this org when running commands that require it. If you don’t set an alias, you use the username that you specified when you logged in to the org. If you run multiple commands that reference the same org, consider setting the org as your default. Use --set-default for your default scratch org or sandbox, or --set-default-dev-hub for your default Dev Hub.

By default, this command uses the global out-of-the-box connected app in your org. If you need more security or control, such as setting the refresh token timeout or specifying IP ranges, create your own connected app using a digital certificate. Make note of the consumer key (also called cliend id) that’s generated for you. Then specify the consumer key with the --client-id flag.

You can also use this command to link one or more connected or external client apps in an org to an already-authenticated user. Then Salesforce CLI commands that have API-specific requirements, such as new OAuth scopes or JWT-based access tokens, can use these custom client apps rather than the default one. To create the link, you use the --client-app flag to give the link a name and the --username flag to specify the already-authenticated user. Use the --scopes flag to add OAuth scopes if required. After you create the link, you then use the --client-app value in the other command that has the API-specific requirements. An example of a command that uses this feature is "agent preview"; see the "Preview an Agent" section in the "Agentforce Developer Guide" for details and examples. (https://developer.salesforce.com/docs/einstein/genai/guide/agent-dx-preview.html)

## Aliases for org login web

`force:auth:web:login`

`auth:web:login`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--alias` | `-a` | **Type:** Value<br><br>Alias for the org. |
| `--browser` | `-b` | **Type:** Value<br>**Valid Values:** `chrome`, `edge`, `firefox`<br><br>Browser in which to open the org.<br><br>If you don’t specify --browser, the command uses your default browser. The exact names of the browser applications differ depending on the operating system you're on; check your documentation for details. |
| `--client-app` | `-c` | **Type:** Value<br><br>Name to give to the link between the connected app or external client and the already-authenticated user. You can specify any string you want. Must be used with --username. |
| `--client-id` | `-i` | **Type:** Value<br><br>OAuth client ID (also called consumer key) of your custom connected app. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--instance-url` | `-r` | **Type:** Value<br><br>URL of the instance that the org lives on.<br><br>If you specify an --instance-url value, this value overrides the sfdcLoginUrl value in your sfdx-project.json file.<br><br>To specify a My Domain URL, use the format "https://&lt;MyDomainName&gt;.my.salesforce.com".<br><br>To specify a sandbox, set --instance-url to "https://&lt;MyDomainName&gt;--&lt;SandboxName&gt;.sandbox.my.salesforce.com". |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--scopes` | N/A | **Type:** Value<br><br>Authentication (OAuth) scopes to request. Use the scope's short name; specify multiple scopes using just one flag instance and separated by spaces: --scopes "sfap_api chatbot_api". |
| `--set-default` | `-s` | **Type:** Boolean<br><br>Set the authenticated org as the default that all org-related commands run against. |
| `--set-default-dev-hub` | `-d` | **Type:** Boolean<br><br>Set the authenticated org as the default Dev Hub. |
| `--username` | N/A | **Type:** Value<br><br>Username of the already-authenticated user to link to the connected app or external client app. Must be used with --client-app. |

## Examples for org login web

Run the command with no flags to open the default Salesforce login page (https://login.salesforce.com):

```shell
sf org login web
```

Log in to your Dev Hub, set it as your default Dev Hub, and set an alias that you reference later when you create a scratch org:

```shell
sf org login web --set-default-dev-hub --alias dev-hub
```

Log in to a sandbox and set it as your default org:

```shell
sf org login web --instance-url https://MyDomainName--SandboxName.sandbox.my.salesforce.com --set-default
```

Use --browser to specify a specific browser, such as Google Chrome:

```shell
sf org login web --instance-url https://MyDomainName--SandboxName.sandbox.my.salesforce.com --set-default --browser chrome
```

Use your own connected app by specifying its consumer key (also called client ID) and specify additional OAuth scopes:

```shell
sf org login web --instance-url https://MyDomainName--SandboxName.sandbox.my.salesforce.com --set-default --browser chrome --client-id 04580y4051234051 --scopes "sfap_api chatbot_api"
```

