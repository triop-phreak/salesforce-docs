---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 901caffcc7ea3bac24a24b970ff0d90badf75c348584988e5873688beb24f1f1
title: Tableau Service Manager Jobs
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/tsm-jobs.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/tsm-jobs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 272aea1ba4497d49e50507b640bb873c17684c08fb66d5c02ec7757953c53aed
description: Understand TSM jobs that configure and maintain Tableau Server.
---
[Skip to main content](#main-content)

# Tableau Service Manager Jobs

TSM jobs are administrative tasks that help configure and maintain Tableau Server. These jobs run by Tableau Services Manager.

Here are some key TSM jobs:

- **Cleanup**: This job is created when a cleanup command is issued to Tableau Server. The cleanup command deletes old log files and temporary files. For more information on the TSM CLI cleanup command, see [tsm maintenance](https://help.tableau.com/v0.0/server-linux/en-us/cli_maintenance_tsm.htm#tsm-maintenance-cleanup).
- **Deployments**: This job is created to apply any configuration updates that you make to Tableau Server. This can be initiated either through the TSM web interface or TSM CLI. For more information on the TSM CLI command, see [tsm pending-changes](https://help.tableau.com/v0.0/server-linux/en-us/cli_pending-changes.htm). Here are a few examples of configuration updates: enabling SSL, enabling Run as User, and server topology changes.
    
    Depending on how many topology changes are being made, and the complexity, this job can take longer than the previous time it ran successfully. For example, if the previous change was a hot topology change, and the current one is not, the current job can take longer to complete than the previous one.
- **Generate backup**: This job is created when a backup command is issued to Tableau Server. The backup command creates a backup file of Tableau data (data in the File Store and repository). For more information on the TSM CLI backup command, see [tsm maintenance backup](https://help.tableau.com/v0.0/server-linux/en-us/cli_maintenance_tsm.htm#tsm).
    
    The time taken for the backup job to complete depends on the amount of data that needs to be backed up. If the amount of data to be backed up has increased from the last time this job was run, it will take longer for the job to complete compared to the previous time.
- **Initialize Tableau Server**: This job is initiated to initialize Tableau Server during the installation process. For more information on the TSM CLI command, see [tsm initialize](https://help.tableau.com/v0.0/server-linux/en-us/cli_initialize_tsm.htm)
- **Restore**: This job is created when a restore command is issued to Tableau Server. The restore command restores a Tableau Server data backup file. For more information on the TSM CLI restore command, see [tsm maintenance](https://help.tableau.com/v0.0/server-linux/en-us/cli_maintenance_tsm.htm#tsm-maintenance-restore). The time taken for the restore job to complete depends on the size of the backup file. If the backup file is larger than the previous times, the restore job will take more time to complete.
- **Start Server**: The job is created to start all the stopped Tableau Server processes. This can be initiated either through the TSM web interface or TSM CLI. For more information on the TSM CLI command see, [tsm start](https://help.tableau.com/v0.0/server-linux/en-us/cli_start_tsm.htm).
- **Stop Server**: This job is created to stop all the running Tableau Server processes. This can be initiated either through the TSM web interface or TSM CLI. For more information on the TSM CLI command, see [tsm stop](https://help.tableau.com/v0.0/server-linux/en-us/cli_stop_tsm.htm).

## Canceling tsm Jobs

You can cancel jobs either through the TSM web interface or using the TSM CLI. For more information, see [Cancel TSM Jobs](https://help.tableau.com/v0.0/server-linux/en-us/tsm-jobs-cancel.htm).

## Other articles in this section