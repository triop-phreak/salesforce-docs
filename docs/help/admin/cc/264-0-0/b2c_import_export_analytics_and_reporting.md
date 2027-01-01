---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 441e2cc5cc6bed189f7e8312754eb9100a756dedb2ab1cbc56725b69f685b4b9
title: Import/Export Analytics and Reporting in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_import_export_analytics_and_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_analytics_and_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 635f22e428e9a2a8388ae381686c06e67883204d7223d4b9ec2d200d2b126d2b
description: B2C Commerce reports on import and export processes via the Reports & Dashboards Technical dashboard, system logs, and import and export logs. System logs provide general information about the system and APIs. Import and export logs, in contrast, provide information that is specific to import/export processes (whether through Business Manager or via pipelets).
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import/Export Analytics and Reporting in B2C Commerce

B2C Commerce reports on import and export processes via the Reports & Dashboards Technical dashboard, system logs, and import and export logs. System logs provide general information about the system and APIs. Import and export logs, in contrast, provide information that is specific to import/export processes (whether through Business Manager or via pipelets).

## Reports & Dashboard Technical Dashboard

B2C Commerce provides the Technical Reports dashboard to give you insights about your site’s server-side technical operations data, including pipelines and controllers.

Download the Technical dashboard data as spreadsheet files.

## System Logs

The system logs, accessible via WebDAV, capture information that is related to API processing, data staging, and error handling. Use the links provided in Business Manager (Administration > Site Development > Development Setup > WebDAV section > Log files). These logs can provide useful information when troubleshooting import and export related issues.

## Import and Export Logs

If you use the `XMLValidation` pipelet to validate your import and export, generate a log. The log is located by default under `IMPEX/log` in your cartridge. Access this log via your WebDAV connection. For example: `https://you.dw.demandware.net/on/demandware.servlet/webdav/Sites/Impex/log`.

To find the name of the log generated for a particular execution of the pipeline, use a breakpoint on the `XMLValidation` node and check the log file attribute.

Not all errors thrown by the import pipelets and logged cause the pipeline processing to stop. It's important to include error handling for some of these exceptions, so that you’re aware of problems when they occur.

B2C Commerce automatically cleans up any log files in the `IMPEX/log` folder 30 days after they were created on Staging and Production instances and 7 days after they were created on Sandbox and Development instances.