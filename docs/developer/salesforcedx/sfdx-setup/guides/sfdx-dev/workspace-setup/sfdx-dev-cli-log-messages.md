---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1eaa0da267dc0e2d674df3088c77320e770a500357f160d82b7e67d00c9a1b28
title: Log Messages and Log Levels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-dev/workspace-setup/sfdx-dev-cli-log-messages.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-dev-cli-log-messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b559d6dab513b7db4dcbd57f71bc832a3c7d8a8d47e42304975fbff32454776
products:
  - Salesforce Platform
---

# Log Messages and Log Levels

Salesforce CLI writes all log messages to a rotating file in the user’s home directory whose name is based on the day. For example, the logs for August 8, 2024 are written to the file `USER_HOME_DIR/.sf/sf-2024-08-07.log`. Salesforce CLI command invocations append log messages to this running log file. Only errors are output to the terminal or command window from which you run the CLI.

**important:** The files in the USER_HOME_DIR/.sf directory are used internally by Salesforce CLI. Don’t remove or edit them.

The default level of log messages is `warn`. You can set the log level to one of the following, listed in order of least to most information. The level is cumulative: for the `debug` level, the log file also includes messages at the `info`, `warn`, and `error` levels.

- `error`
- `warn`
- `info`
- `debug`
- `trace`
- `fatal`

Globally set the log level for all CLI commands with the SF_LOG_LEVEL environment variable. For example, on UNIX:

```nolang
export SF_LOG_LEVEL=debug
```

**note:** Salesforce CLI gathers diagnostic information about its use and reports it to Salesforce so that the development team can investigate issues. The type of information includes command duration and command invocation counts.

## Rotating Log Files

Salesforce CLI uses rotating log files. By default, every day at midnight Salesforce CLI makes a backup copy of the log file and then clears out its entries to start afresh. This behavior ensures that the current log file doesn't get too large.

Salesforce CLI checks for, and then deletes, any log files that are older than seven days. If you want to keep these old log files, copy them to a different location.

You can change how often a new log file is created by setting the SF_LOG_ROTATION_PERIOD environment variable to either `1h` (one hour) or `1m` (one minute). Both of these values result in more, but smaller, log files. Any other value is treated as `1d`, which is the default value.

**See Also**

- [Salesforce CLI Environment Variables](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-dev-cli-env-variables.md)
