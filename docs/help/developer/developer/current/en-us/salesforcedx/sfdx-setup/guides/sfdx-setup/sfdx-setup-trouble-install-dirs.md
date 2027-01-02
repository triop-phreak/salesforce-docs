---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfd8a2e911909749da1a3cc88cdca78ab300db0a07c3e2df7ecef2f745d583f3
title: Where is Salesforce CLI Installed?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-trouble-install-dirs.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-install-dirs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af301f21cba34cc9b79c9c2ffdc0f19ad28d1907985d5ad7624773af7d854f1a
products:
  - Salesforce Platform
---

# Where is Salesforce CLI Installed?

When troubleshooting installation problems, it's often useful to know which directories Salesforce CLI is installed in.

Run this command and search the output for the `location` property, which points to the global Salesforce CLI installation directory. The command works for all types of installations: installers, `npm`, and TAR files.

```nolang
sf plugins inspect @salesforce/cli
```

In this sample output, Salesforce CLI is installed in the `/Users/astro/.local/share/sf/client/2.25.7-b42201f` directory.

```nolang
sf plugins inspect @salesforce/cli
└─ @salesforce/cli
   ├─ version 2.25.7
   ├─ homepage https://github.com/salesforcecli/cli
   ├─ location /Users/astro/.local/share/sf/client/2.25.7-b42201f
   ├─ commands
   │  ├─ cmdt:generate:field
      ...
   └─ dependencies
      ├─ @inquirer/select ^1.3.1 => 1.3.1
      ...

```

To find the directories in which the plugins are installed, set the DEBUG environment variable to `sf` and run the `version` command. For example:

```nolang
DEBUG=sf sf version
```

The `data` property in the output contains the directory that contains the installed plugins. In this truncated sample output, plugins are installed in the `/Users/astro/.local/share/sf` directory.

```nolang
DEBUG=sf sf version
  sf                        OS: +0ms
  sf                  platform: darwin +1ms
  sf              architecture: x64 +0ms
  sf                   release: 23.2.0 +0ms
  sf                     shell: bash +0ms
  sf                      NODE: +0ms
  sf                   version: 20.10.0 +0ms
  sf                       CLI: +0ms
  sf                   version: 2.25.7 +0ms
  sf                   channel: stable +0ms
  sf                       bin: sf +0ms
  sf                      data: /Users/astro/.local/share/sf +0ms
  sf                     cache: /Users/astro/Library/Caches/sf +0ms
  sf                    config: /Users/astro/.config/sf +0ms
  sf                       ENV: +1ms
  sf                SF_BINPATH: /Users/astro/.local/share/sf/client/bin/sf +0ms
  sf             SF_REDIRECTED: 1 +0ms
...
```
