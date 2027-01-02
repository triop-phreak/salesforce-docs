---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ec9e27387f2dce0af914f0e33287398bc265e5b2608adebedeabb4ad624cc1b
title: Log Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/site-development/b2c-log-files-overview.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-log-files-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6685e2ffb3e49757c77809abc3d730c3b3551e2c10ca835de9b7bf7702289039
products:
  - B2C Commerce
---
# Log Files

Log files capture information about system resources, performance, errors, and quotas.

## Log File Types

B2C Commerce includes several different types of log files, including system logs, custom logs, import and export logs, a quota log, security logs, and batch processing logs.

To see system and custom application log files, click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Site Development** > **Development Setup**. In the WebDAV Access section, click the Log files links. The Log files home page (Index of /) shows a list of log files in alphabetical order. With the right permission, access the log files via a WebDAV client.

There are two types of log files:

- **System logging**: System information logging is turned on by default. Ask Salesforce Support to change your configuration if you want to change your system's logging configuration.
- **Custom logging**: If you perform programmatic logging using script files, configure custom logging in Business Manager. Custom logging is turned on for certain types of messages. Configure it for the other types of messages. Custom debug and info logs are disabled by default. Enabled or disable them for a specific instance by clicking App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then selecting **Administration** > **Operations** > **Custom Log Settings**. If custom logging is disabled, no messages are logged. Custom log files begin with _custom._

Production and Staging instance log files are captured daily, stored for 30 days, and then automatically deleted. The only exception is security log files, which are automatically deleted after 90 days.

**note:** Log retention applies only to Production and Staging instances. Development and sandbox instances aren't supported, which means logs aren't guaranteed to be kept. Log files and the `log_archive` directory are stored on the server that currently hosts the instance. If Salesforce moves the instance to another server, these files can be lost and can't be recovered. A restart that keeps the instance on the same server doesn't remove logs. To keep Development or sandbox logs you need, download them regularly.

Delete log files more frequently using WebDAV. After three days, the log files are moved into a `log_archive` directory and compressed into gzip files. On Development and sandbox instances, `log_archive` is stored on the same server as the instance and isn't guaranteed to be kept (see the note above). If you want to retain log files for more than their retention time, download the files and store them locally.

### Tail and Query Logs with the B2C Commerce CLI

Instead of downloading log files via WebDAV, use the B2C CLI to stream and filter logs directly from your terminal. To install the tool and authenticate, see [Agentic B2C Developer Toolkit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/b2c-developer-tooling.md).

```bash
# List available log files on the instance
b2c logs list

# Tail all ERROR- and FATAL-level entries in real time
b2c logs tail --level ERROR --level FATAL

# Tail only custominfo log files
b2c logs tail --filter custominfo

# Get the 200 most recent ERROR entries as structured JSON
b2c logs get --count 200 --level ERROR --json

# Search the last hour for a specific string
b2c logs get --since 1h --search "NullPointerException"
```

For the full command reference, see [Logs Commands](https://salesforcecommercecloud.github.io/b2c-developer-tooling/cli/logs.html) in the Agentic B2C Developer Toolkit documentation.

Allowing files to grow indefinitely can cause performance and storage issues, so files are restricted by size. Each application server can write up to 10 MB per day into the `customdebug`, `custominfo`, `customfatal`, `customerror`, and `customwarn` log files. The same limit applies to the number of fatal, error, warn, debug, and info messages that can be stored in `custom named log files`.

To maintain optimal performance and stability, delete unnecessary log files as soon as possible. Don’t store more than 100,000 files in a single folder. If there are more than 100,000 files in a single folder, files are deleted starting with the oldest first even if the files are newer than the retention period for the folder. The 100,000 limit applies to files in one specific folder, not across subfolders.

A day is 00:00 to 24:00 (12:00 a.m. to midnight next day) in Greenwich Mean Time (GMT). Logging is suspended until the next day (00:00) once the 10 MB limit has been reached. If the maximum possible log size is almost reached, for example, the log file size is 9.9 MB, and the next log message will exceed the limit, the log message is still written, but only up to an additional 100 KB beyond the 100 MB. This uses the log content's full permitted amount. When the log file has reached its maximum size for the day, the following info message is written to the log file:

```txt
+++++++++++ Maximum log file size per day reached, logging suspended. +++++++++++
```

**note:** System log settings have no storage limit.

One log file exists per log level, per application server. Log levels for system and customization include:

- info
- error
- warn
- debug
- fatal

The `debug` log level is always disabled on production instances and enabled for `in memory logging` on non-production instances. In memory logging allows for the `Show Request Log` feature, but doesn't generate log files.

This table describes how different log files work.

<table><col /><col /><col /><col /><thead><tr><th>Log file</th><th>How do I activate/configure this?</th><th>How long is it retained by time or file size?</th><th>Purpose</th></tr></thead><tbody><tr><td>dbinit-sql</td><td>Not configurable</td><td>30 days</td><td>SQL used during dbinit.</td></tr><tr><td>deprecation</td><td>Not configurable</td><td>30 days</td><td>Shows usage of deprecated APIs: date and time, API name, number of times used. If the file is empty, no deprecated APIs were used.</td></tr><tr><td>analytics</td><td>Not configurable</td><td>30 days</td><td>Shows any activity with B2C Commerce analytics. Review these for messages for active merchandising reports or any errors.</td></tr><tr><td>api</td><td>Not configurable</td><td>30 days</td><td>Shows API problems: area (Pipeline Dictionary, Pipeline) date and time, problem type (Error, Info, Template, Warn), path, detail type (Key, Pipelet, Pipeline, Site) and problem details. Review these for script usage and violation messages.</td></tr><tr><td>customdebug</td><td><p><strong>Administration</strong> > <strong>Operations</strong> > <strong>Custom Log Settings</strong></p> <p>Logger.debug in script</p></td><td><p>10 megabytes after clicking the <strong>Log To File</strong> button</p> <p>Repeatable</p> <p>30 days</p></td><td>Review this for debug messages in custom jobs, imports, payment or code that could impact users.</td></tr><tr><td>customerror</td><td><p><strong>Administration</strong> > <strong>Operations</strong> > <strong>Custom Log Settings</strong></p> <p>Logger.error in script</p></td><td><p>10 megabytes after clicking the <strong>Log To File</strong> button</p> <p>Repeatable</p> <p>30 days</p></td><td>Review this for errors in custom jobs, imports, payment or code that could impact users.</td></tr><tr><td>customfatal</td><td><p><strong>Administration</strong> > <strong>Operations</strong> > <strong>Custom Log Settings</strong></p> <p>Receive Email: Enter a comma-separated list of valid email addresses to enable email notification of <emph>Fatal</emph> messages. Email notifications are sent once every minute.</p></td><td><p>10 megabytes after clicking the <strong>Log To File</strong> button</p> <p>Repeatable</p>30 days</td><td>Review this for fatal errors in custom jobs, imports, payment or code.</td></tr><tr><td>custominfo</td><td><p><strong>Administration</strong> > <strong>Operations</strong> > <strong>Custom Log Settings</strong></p> <p>Logger.info in script</p></td><td><p>10 megabytes after clicking the <strong>Log To File</strong> button</p> <p>Repeatable</p> <p>30 days</p></td><td>Review this for informational logs in in custom jobs, imports, payment or code.</td></tr><tr><td>customwarn</td><td><p><strong>Administration</strong> > <strong>Operations/<strong> > <strong>Custom Log Settings</strong></p> <p>Logger.warn in script</p></td><td><p>Always logged to file.</p> <p>Repeatable</p> <p>30 days</p></td><td>Review this for <code>warn</code> messages in custom jobs, imports, payment or code that could impact users.</td></tr><tr><td>debug</td><td>Not configurable</td><td>30 days</td><td>Shows debug information for the entire site if the <emph>Debug</emph> flag is enabled. Use this with SOAP testing.</td></tr><tr><td>error</td><td>Not configurable</td><td>30 days</td><td>Shows errors in B2C Commerce scripts, templates, code and other areas.</td></tr><tr><td>fatal</td><td>Not configurable</td><td>30 days</td><td>Shows fatal errors in B2C Commerce scripts, templates, code and other areas.</td></tr><tr><td>info</td><td>Not configurable</td><td>30 days</td><td>Shows information logs reported on B2C Commerce scripts, templates, code and other areas.</td></tr><tr><td>jobs</td><td>Not configurable</td><td>30 days</td><td>Shows job status information: date and time, area, status (for example, <code>Job Manager Stopped</code>) on all Salesforce B2C Commerce instances and custom jobs.</td></tr><tr><td>migration</td><td>Not configurable</td><td>30 days</td><td>Internal migration data.</td></tr><tr><td>performance</td><td>Not configurable</td><td>30 days</td><td>Internal performance data. Not available in PIG instances.</td></tr><tr><td>quota</td><td>Not configurable</td><td>30 days</td><td><p>Contains B2C Commerce quota details such as: object quotas, object relation quotas and API quotas. Select also <strong>Administration</strong> > <strong>Operations</strong> > <strong>Quota Status</strong> to view status (in addition to logs).</p></td></tr><tr><td>sql</td><td>Not configurable</td><td>30 days</td><td>Review these if you have replication issues.</td></tr><tr><td>staging</td><td>Replication info during replication. Not configurable.</td><td>30 days</td><td>Information on B2C Commerce data and code replication processes (only on production, staging and development instances).</td></tr><tr><td>sysevent</td><td>Not configurable</td><td>30 days</td><td>Shows Appserver registration and cartridge-related logs. Shows date and time, event (for example, Active code version set to mobile).</td></tr><tr><td>syslog</td><td>Not configurable</td><td>30 days</td><td>Shows information that is related to API processing, data staging, and error handling. This file also shows import and export related task info, host information, and code version activation. These logs might provide useful information when troubleshooting import and export related issues.</td></tr><tr><td>console</td><td>Not configurable</td><td>30 days</td><td><p>Internal console log entries. Not available in PIG instances.</p> <p>The name of the console log file follows this pattern:</p> <p>console-hostname-appserver_id-server_name-timestamp.log</p> <p>In this pattern, timestamp is in yyyyMMdd format.</p> <p>Each entry contains: date and time, path, command (init, load, start, log), and message type (Error, Info, Severe, Warning).</p></td></tr><tr><td>warn</td><td><strong>Administration</strong> > <strong>Operations</strong> > <strong>Custom Log Settings</strong></td><td>30 days</td><td>Shows lock status reports (good for job info), slot warnings and warnings for servlets. Shows date and time, WARN, area (RequestHandlerServlet, Rendering, server|application name, message details.</td></tr></tbody></table></sfdocstbl>

Retention periods in this table are guaranteed only for Production and Staging instances.

### Redundancy Tracking

_Error_ and _Warning_ messages are tracked for redundancy. If a message appears more than 10 times in 3 minutes, it is suppressed if it reappears within the next 3 minutes. When suppression begins, the following text precedes the log message text within the log entry:

```txt
The following message was generated more than 10 times within the last 180 seconds.
It will be suppressed for 180 seconds:
```

Tracking of repeated messages continues while the suppression is in place. After the suppression period has ended, if a new log message appears whose occurrence rate is over the 10 message per 180-second threshold, it is logged with the message described. A new suppression period begins.

### Custom Named Log Files

The method `public static Log getLogger( String fileNamePrefix, String category )` obtains a log instance and writes to a custom log file through that log instance. When you call the method with the given file name prefix the first time, B2C Commerce creates a log instance and a corresponding log file in the usual log directory. When you call the method with the same file name prefix a second time, B2C Commerce returns the same log instance as the first call, and all log messages are stored in the same log file.

The log messages are written with the same pattern as used in system and custom logs, as follows:

```txt
custom - <file name prefix> - <hostname> - appserver - <creation date of the file in GMT>.log
```

This is an example:

```txt
custom-prefix-blade0-1-appserver-20110706.log
```

The file name prefix must follow these rules:

- Cannot be null or an empty string
- Must be at least three characters long
- Can contain characters a-z A-Z 0–9 '-' '\_' only
- Can have up to 25 characters
- Cannot start or end with '-' or '\_'
- Can only start or end with a-z A-Z 0–9

The log categories provided through Business Manager for the custom script log are also applied to this type of logger.

**note:** Governance allows only 200 different log file names (therefore, 200-log instances and log files) per day. This quota is a hard limit and is counted per appserver.

### Quota Log

The quota log contains B2C Commerce quota details such as:

- System object (data) quota status and limits
- System API quotas status and limits
- Sandbox system's database status
- Name of deprecated methods and how often they were used within the last 24 hours

### Security Logs

Security log files are located at `https://<instance name>.demandware.net/on/demandware.servlet/webdav/Sites/Securitylogs`.

Security log entries can look like this:

```
[2015-10-28 02:23:19.139 GMT] [DW-SEC] : User: 'username' (Sites), IP: 100.100.10.100 [LOGIN] : logged in.
```

The security log also includes:

- The session ID to the log entry for Business Manager logins
- Log entries for re-logins (when the Business Manager requires the password due to inactivity). These log entries log both the old and the new session ID.
- The name of the zone where the security event (for example, a login) occurred, appended to the end of each message, after a comma, as `, ZoneName: <zone name>` (for example, `, ZoneName: example.com`)

With the zone name appended, a security log entry looks like this:

```
[2015-10-28 02:23:19.139 GMT] [DW-SEC] : User: 'username' (Sites), IP: 100.100.10.100 [LOGIN] : logged in., ZoneName: example.com
```

Security log files are automatically deleted after 90 days. Users and clients can’t delete security logs, or turn off security logging. If you want to retain log files longer than 90 days, you must download the files and store them locally or in a dedicated storage.

### Import and Export Log

Find import and export specific information in the import and export log files. In Business Manager, click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Site Development** > **Development Setup**. In the WebDAV Access section, click the **Import/Export** link to view log details on any activity relative to import and export. This information can provide you with critical insight into job failures or data errors. Use this link or access the data via a WebDAV client when performing import and export functions via Business Manager or programmatically via a pipelet. Import and export can be performed on many types of data.

Analyze the data in these logs as part of daily operations and each time there is an issue with a related process such as catalog import, price book or custom feed.

The Import/Export directory has the following structure on all instances.

#### log/ - Log Directory

This directory contains logs for specific processes such as catalog, customer, or product batch processing, catalog import and export, inventory import, and price book import. It also contains validation logs for Price Book, Promotions, Metadata, Coupon, Inventory, and Catalog.

processlogs_archive/ Archive of logs

#### src/ - B2C Commerce import and export source Files

This directory contains import and export source files, which include processes such as catalog import and custom jobs for feeds such as affiliates and channel advisor.

The following is an example of a subdirectory structure for src/:

```txt
activedata/
affiliatefeeds/
archive/
catalog/
catalog_archive/
channeladvisor/
customer/
customization/
customobject/
export/
instance/
library/
operations/
order/
upload/ (Directory for upload of files before processing)
```

Files in the /Impex folder and files in the /Impex subfolders are automatically deleted after 30 days. The subfolders are saved.

### Batch Processing Logs

Perform batch processing on catalogs, customers, and products. Product/catalog batch processing and customer batch processing aren't combined into the same interface. View the results of either from their respective Business Manager sections. For example, view customer batch processes by clicking App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then selecting **Merchant Tools** > **_site_** > **Customers** > **Batch Processing**, but not by selecting **_site_** > **Merchant Tools** > **Products and Catalogs** > **Batch Processing**.

Batch processing logs can contain error reports as a result of a failed batch process. A log file can contain WARN, ERROR, or FATAL log messages. View the logs from the specific Batch Processing page, or from the Import/Export log directory, for example:

```txt
/Impex/log/Batch-Customer-20100128192425062.log
```

## Access Log Files

Access log files from Business Manager or a WebDAV client.

1.  To access log files from Business Manager, click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Site Development** > **Development Setup** and scroll to the **WebDAV Acess** section, where you can click links to see the logs.

2.  To access log files from a WebDAV client:

    1.  Set up an SSL connection in Total Commander, using a valid Business Manager user name and password with proper access to connect to the Logs directory.

        Use any WebDAV client but we recommend Total Commander. Make sure to use the Total Commander WebDAV client and not the FTP client, as sFTP isn't supported.

    2.  Use the following URL to access the logs:

        `https://{\<instance name>}/on/demandware.servlet/webdav/Sites/Logs`

        When connected, browse logs, search for error strings, or download to your environment.

## Quota Log Files

Quota log files aggregate quota messages over a set period. Messages are written when the warn threshold or limit of a quota is exceeded.

The code location of the most recent event is written to the log file. The code locations of the aggregated events aren’t exposed. Quota log files show information about the location where a quota-warn threshold or limit was exceeded. The information includes the site name, job name, and top pipeline name. Additional information is sometimes included about the executed pipelet, script, pipeline node, and template.

Quota log files use this general format:

- a timestamp
- the thread name (contains type of request, site, pipeline name, and other parameters)
- the actual message

This format produces log entries such as the following:

```txt
[2012-05-23 13:00:22.577 GMT] [RequestHandlerServlet|14320460|Sites-SiteGenesis-Site|Product-Show|
PipelineCall|pRLNN0PXCp7rqIClq7IcPUvuEEjtkOWUAMBdUWhniPRFlV4Xvim3HwhDw96bRZ7e5BUxhnkC2ExrVYZVBFLJtw==]
Quota api.jsStringLength (enforced, warn 600000, limit 1000000): warn threshold exceeded 1 time(s),
max actual was 600010, current location: request/site Sites-SiteGenesis-Site/top pipeline Product-Show/
interaction node/template refapp.default_.CustomDisplay
```

This section of the entry is the timestamp:

```txt
[2012-05-23 13:00:22.577 GMT]
```

This section of the entry is the internal reference:

```txt
[RequestHandlerServlet|14320460|Sites-SiteGenesis-Site|Product-Show|PipelineCall|
 pRLNN0PXCp7rqIClq7IcPUvuEEjtkOWUAMBdUWhniPRFlV4Xvim3HwhDw96bRZ7e5BUxhnkC2ExrVYZVBFLJtw==]
```

This section of the entry is the message:

```txt
Quota api.jsStringLength (enforced, warn 600000, limit 1000000): warn threshold exceeded 1 time(s),
max actual was 600010, current location: request/site Sites-SiteGenesis-Site/top pipeline
Product-Show/interaction node/template refapp.default_.CustomDisplay
```

The message contains details to help identify problems. See:

- If a quota is _enforced_ or _not enforced_
- If applicable, the _warn_ threshold
- The limit
- The number of times since the last log entry for this quota that the warn threshold or limit was exceeded
- The highest observed reading (max actual)
- The _current location,_ which shows where the warn threshold or limit was exceeded

**note:** Read-only quotas don't have a warn threshold or limit, for example, _Quota object.ProductPO.readonly@SF (enforced)._
