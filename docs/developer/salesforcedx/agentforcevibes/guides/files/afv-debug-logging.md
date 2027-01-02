---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fd70ecf30500940332e6bd6412dd6b178c72ec8fca83e2963c941c3713ab7f1
title: Debug Logging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-debug-logging.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-debug-logging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64037de4d963523e3cefe818b4b2fe3144034946c6098a319e0af156929c5c11
products:
  - Agentforce
---
# Debug Logging

Debug logging captures detailed records of Agentforce Vibes activity to help you troubleshoot issues. Logging is off by default. Enable it when you must investigate unexpected behavior or prepare a bug report.

## Enable Debug Logging

1. Open the Agentforce Vibes panel and click the **Settings** icon (⚙) in the top-right corner.
2. Click **Logging** to expand the section.
3. Toggle **debug logging** on.

Agentforce Vibes starts writing detailed logs to disk immediately. The toggle shows the current state—on or off.

## Log Files

Two log files are available under **LOG FILES**:

| File                  | Description                                                    | Max Size |
| :-------------------- | :------------------------------------------------------------- | :------- |
| **Open activity log** | Timeline of extension events. Start here for most bug reports. | 10 MB    |
| **Open full trace**   | Full request and response detail for each model call.          | 50 MB    |

Click either to open it in your editor. If a file shows 0 KB, Agentforce Vibes hasn't written any log data yet in the current session.

Use the activity log for general troubleshooting. Use the full trace when you must inspect exactly what the agent sent to and received from the model.

## Logging Options

Three options under **Advanced** control log behavior:

**Auto-off After 24 hours**—Agentforce Vibes automatically turns off debug logging After 24 hours. The toggle shows the scheduled off time (for example, "Turns off Jun 2, 4:42 PM"). Enable this option to avoid accumulating large log files during normal development.

**Wipe logs on reload**—clears both log files when VS Code reloads the window. Enable this option to start each session with a clean log. Disable it when you want logs to persist across reloads for extended troubleshooting.

**Redact sensitive data**—scrubs home path, tokens, and email addresses from log files before writing them to disk. This option is off by default so that raw developer logs include full context. Enable it before sharing logs with your team.

## Considerations

- Debug logging is off by default. Agentforce Vibes doesn't write log files until you enable it.
- The activity log and full trace are independent files. You can open either one while logging is active.
- Agentforce Vibes stores log files locally on your machine and doesn't send them to Salesforce.
- Enable **Redact sensitive data** before attaching logs to bug reports or sharing with support.

## See Also

- [Permissions and Safety](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-permissions-safety.md)
- [Frequently Asked Questions](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-faqs.md)
