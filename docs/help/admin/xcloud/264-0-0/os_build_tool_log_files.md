---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47746d4b9c220af5c7b7208e8f6b67bbd499067feba8181141a32ca06d5059d3
title: Log Files (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_log_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_log_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbc188fbe890376441fed4d4871f14dea974326f6ef9ea048b5b4635910d452d
description: For the managed package runtime, three log files are generated for every command run.
products:
  - Omnistudio
release: "264"
---
# Log Files (Managed Package)

For the managed package runtime, three log files are generated for every command run.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To include all logging into the log files, run commands with `--verbose`.

VlocityBuildLog.yaml

Provides a summary of what was executed during the command. This file appears in the directory where you run the command.

VlocityBuildErrors.log

Contains any errors that occur during the job. This file appears in the directory where you run the command.

vlocity-temp/logs/<JobName>-<Timestamp>-<Command>.yaml

This file is a saved version of the VlocityBuildLog.yaml in the logs folder for every command run.