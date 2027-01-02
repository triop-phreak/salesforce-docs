---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f2b217e4364691e60bf23786bcdc56178a1e792fe9b457e02046f830eb60148
title: Cancel TSM Jobs
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/tsm-jobs-cancel.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/tsm-jobs-cancel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e4551ddf6a6f2f7cecc5e471db20d1d3309d133f26181d2de093647eb6ec796
description: Cancel TSM jobs using the web interface or CLI.
---
[Skip to main content](#main-content)

# Cancel TSM Jobs

TSM Jobs can be cancelled through TSM web interface or TSM CLI. There are many TSM jobs, but only certain jobs can be cancelled once they are in progress. Any job that hasn’t yet started can be cancelled using TSM CLI.

**TSM web interface**: For jobs that can be cancelled while they are running, the Cancel option is available in the Job dialog box as shown below:

![Cancel Running Job confirmation window.](/tableau/current/en-gb/server-linux/en-gb/Img/tsm-job--confirm-cancel.png)

**TSM CLI:** To cancel jobs using TSM CLI, see [tsm jobs](https://help.tableau.com/current/server-linux/en-gb/cli_jobs_tsm.htm).

To see more information about TSM jobs in general, see [Tableau Service Manager Jobs](https://help.tableau.com/current/server-linux/en-gb/tsm-jobs.htm).

## Cancelling Jobs that are in progress

Only certain jobs can be cancelled while they are already running: Clean-up, Decommission File Store, Generate Backup, Restart Server, Start Server. The cancel behaviour can be different depending on the job and the state of the job at the time it was cancelled. This is explained in detail below:

- **Cleanup:** If you cancel a cleanup job, it will stop any services that were started in order to do the cleanup. Depending on when it was cancelled, some files may be deleted and some may not have been deleted yet resulting in partial cleanup.
- **Decommission File Store:** If you cancel this job, it returns the Tableau Server File Store topology to the state that it was prior to starting the decommissioning process.
- **Generate Backup:** If you cancel this job, any services used for backup are stopped and Tableau Server will try to delete any files that it created as part of the backup process.
- **Restart Server**:
    - Job is cancelled when Tableau Server processes are stopping: The job is cancelled, but the services will try to get to a stopped state.
    - Job is cancelled while Tableau Server processes are restarting: The job is cancelled, but the services will try to restart.
- **Start Server**: The job will be cancelled, but the processes will still try to start.
- **Stop Server**: The job will be cancelled, but the services will try to stop.

Here are some of the main reasons why you may want to cancel a job:

1. Since tsm jobs can only be run one at a time, you might need to cancel a current job if you need to run another job instead.
2. If the running job includes changes to the Tableau Server that you did not intend to make.