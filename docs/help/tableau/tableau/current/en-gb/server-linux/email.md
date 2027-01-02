---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ab8136b52632211d49f57a69e09307705d1cd8611c09c19d87a08c9475d431c
title: Configure Server Event Notification
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/email.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6dc5afbc76e8daf966b5b1a761ce8a1281c0556e3cec88cded3932d99acdae18
description: Configure Tableau Server event notifications for content updates and other server events.
---
[Skip to main content](#main-content)

# Configure Server Event Notification

A Tableau Services Manager (TSM) administrator can configure Tableau Server to allow notifications for the following events:

- Content updates
    - Extract failures (enabled by default)
    - Subscription views for users (disabled by default)
- Server health monitoring
    - Server status changes (disabled by default)
    - Desktop Licence reporting (disabled by default)
- Drive space
    - Email alerts when disk space crosses or remains below pre-configured thresholds (disabled by default)
    - Recording usage history (enabled by default)

**Note:** You need to configure SMTP before you can configure subscriptions or notifications. For more information, see [Configure SMTP Setup](https://help.tableau.com/current/server-linux/en-gb/config_smtp.htm).

1. Open TSM in a browser:
    
    `https://<tsm-computer-name>:8850`.
    
    For more information, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server-linux/en-gb/sign_in_tsm.htm).
2. Click Notificationson the Configuration tab and click Events.
3. Configure notification settings for your organisation:
    
    - Content updates
        - Send emails for extract refresh failures
            
            When this option is enabled (the default), a server administrator can configure email notifications to be sent when extract refreshes fail. These messages are configured at the site level, so even if this option is enabled, messages are not sent unless the Send email to data source and workbook owners when scheduled refreshes fail option is enabled for a site (this is enabled by default). For details, see [Enable Extract Refresh Scheduling and Failure Notification](https://help.tableau.com/current/server-linux/en-gb/schedule_enable.htm).
        - Allow users to receive email for views that they have subscribed to
            
            When this option is enabled (by default is it disabled), a server administrator can configure a site to send subscription email. These email messages are configured at the site level and can only be configured when this option is enabled. For details, see [Set Up a Site for Subscriptions](https://help.tableau.com/current/server-linux/en-gb/subscribe.htm).
            
            When users subscribe to a workbook or view, a snapshot of the view is emailed to them on a scheduled basis, so they can see the latest updates without having to sign into Tableau Server.
            
            To allow users to attach PDF renderings on subscription emails, select Let users add attachments to subscribed views.
    - Server health monitoring
        - Send emails for Tableau Server process events (up, down and failover)
            
            Tableau Server sends an email message when the data engine, file store, gateway or repository server processes stop or restart, or when the initial Tableau Server node stops or restarts.
            
            If you are running a single-server installation (all processes on the same computer), health alerts are only sent when Tableau Server is up. No "down" alerts are sent. If you are running a distributed installation that's configured for failover, a DOWN alert means that the active repository or a data engine instance has failed and the subsequent UP alert means that the passive instance (repository) or second instance (data engine) of that process has taken over.
            
            **Note:** Tableau Server is designed to be self-correcting. If a service or process stops responding or goes down, Tableau Server attempts to restart it. This can take 15 to 30 minutes to complete. Because of this, reacting immediately to service or process alerts can be counter-productive, especially in an installation with redundant services that can handle requests while one restarts.
        - Enable Tableau Desktop Licence reporting
            
            Licence reporting data originates in Tableau Desktop and is sent to Tableau Server. When this option is enabled, Tableau Server will generate and display the administrative report for Desktop Licence reporting. For information on the report, see [Tableau Desktop Licence Usage](https://help.tableau.com/current/server-linux/en-gb/adminview_desktop_license_usage.htm).
        - Drive space
            
            Enable notifications (alerts) for remaining disk space on your Tableau Server.
            
            - Send emails when unused drive space drops below thresholds
                
                You can configure Tableau Server to send email notifications when disk space usage on any node crosses a threshold, or remains below the threshold. And you can configure how often threshold notifications are sent.
                
                There are two thresholds you must set, Warning threshold and Critical threshold. Thresholds are expressed in percentage of disk space remaining. The critical threshold must be less than the warning threshold.
                
                You also specify the Send threshold alert every option. This determines how often, in minutes, warning and critical notifications should be sent. The default value is 60 minutes.
            - Record disk space usage information and threshold violations for use in custom administrative views
                
                When you configure Tableau Server to record disk space usage, information about free disk space is saved in the repository and you can view the usage history using the Administrative Views.
4. Click Save Pending Changes after you've entered your configuration information.
5. Click Pending Changes at the top of the page:
    
    ![Tableau Server Manager toolbar indicating that there are pending changes.](/tableau/current/en-gb/server-linux/en-gb/Img/tsm-ui-pending-changes-btn.png)
6. Click Apply Changes and Restart.

The various notification values described above can be set individually with the [tsm configuration set](https://help.tableau.com/current/server-linux/en-gb/cli_configuration_tsm.htm#TSMSet) command. Alternatively, you can construct a json file and pass all configuration values in one operation. Both methods are described in this section.

### Set notification values individually

The following table shows the key/value pairs that map to the notification events described earlier in this topic. Use the [tsm configuration set](https://help.tableau.com/current/server-linux/en-gb/cli_configuration_tsm.htm#TSMSet) command with the following syntax to set a single key/value pair:

`tsm configuration set -k <config.key> -v <config_value>`

For example, to enable job failure notifications, run the following command:

`tsm configuration set -k backgrounder.notifications_enabled -v true`

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><tbody><tr><th>Notification option</th><th>Key</th><th>Value</th></tr><tr><td>Extract failures or Flow run failures</td><td><code>backgrounder.notifications_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Enable subscription views for user</td><td><code>subscriptions.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Enable PDF attachments for subscriptions</td><td><code>subscriptions.attachments_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Maximum attachment size (MB) for subscription notifications</td><td><code>subscriptions.max_attachment_size_megabytes</code></td><td>integer value, default is <code>150</code></td></tr><tr><td>Server status changes</td><td><code>svcmonitor.notification.smtp.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Licence reporting</td><td><code>features.DesktopReporting</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Remaining space thresholds: enable email notifications</td><td><code>storage.monitoring.email_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Remaining space thresholds: warning percentage</td><td><code>storage.monitoring.warning_percent</code></td><td>integer value, for example, <code>20</code></td></tr><tr><td>Remaining space thresholds: critical percentage</td><td><code>storage.monitoring.critical_percent</code></td><td>integer value, for example, <code>15</code></td></tr><tr><td>Set email interval</td><td><code>storage.monitoring.email_interval_min</code></td><td>integer value, in minutes, for example, <code>25</code></td></tr><tr><td>Record usage history</td><td><code>storage.monitoring.record_history_enabled</code></td><td><code>true</code> | <code>false</code></td></tr></tbody></table>

After you are done setting values, you must run the following command:

`tsm pending-changes apply`

If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case, there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behaviour. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server-linux/en-gb/cli_pending-changes.htm#pending-changes-apply).

### Set all notification values with a single json file

To make all notifications settings with a single configuration, you can pass a json file.

Copy and edit the following template to create a file for your configuration.

{
  "configKeys": {
    "backgrounder.notifications\_enabled": true,
    "subscriptions.enabled": true,
    "subscriptions.attachments\_enabled": true,
    "subscriptions.max\_attachment\_size\_megabytes": 150,
    "svcmonitor.notification.smtp.enabled": true,
    "features.DesktopReporting": true,
    "storage.monitoring.email\_enabled": true,
    "storage.monitoring.warning\_percent": 20,
    "storage.monitoring.critical\_percent": 15,
    "storage.monitoring.email\_interval\_min": 25,
    "storage.monitoring.record\_history\_enabled": true
  }
}

After you have saved the file, pass it with the following command:

`[tsm settings import](https://help.tableau.com/current/server-linux/en-gb/cli_settings_tsm.htm#TSMSet) -f <path-to-file.json>`

To apply changes, run the following command:

`tsm pending-changes apply`

If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case, there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behaviour. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server-linux/en-gb/cli_pending-changes.htm#pending-changes-apply).