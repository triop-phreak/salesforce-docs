---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a766f94dd8e70217c65be9dcb9c8a4d3f856997cdc251f27eeffd01ae32b5748
title: Configure Logs in the Checkout Management App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cma-configure-logging.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cma-configure-logging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56b405bb29be10c6bd500fe6b6d5e4da3e61f13a4ae33b7976fd125d0a38b38f
products:
  - AppExchange
---

# Configure Logs in the Checkout Management App

The Checkout Management App (CMA) creates debug logs to help you troubleshoot issues. By default, all logs are saved, but you can configure the CMA to delete logs that you no longer need. Delete logs regularly to stay within the data storage limits for your Salesforce edition.

**Audience:** ISV Partners Using the Checkout Management App

## Before You Begin

| User Permissions Needed                              |                       |
| ---------------------------------------------------- | --------------------- |
| To manage, create, edit, and delete custom settings: | Customize Application |
| To save changes to Apex classes and triggers:        | Author Apex           |

## Steps

1.  Log in to the org where the CMA is installed.

2.  Configure how long to save CMA logs.
    1.  From Setup, enter `Custom Settings` in the Quick Find box, and then click **Custom Settings**.

    2.  For CMALogSettings, click **Manage**.

    3.  Click **New**.

    4.  Enter a name. For example, `CMA Log Settings`.

    5.  For CMALogLifeSpan, enter how many days to save logs. For example, enter `30` to save all logs created in the past 30 days.

    **note:** To change how long CMA logs are saved, edit the value configured in this step. Don’t add more values to CMALogSettings.

3.  Schedule an Apex job to delete old CMA logs.
    1.  From Setup, enter `Apex Classes` in the Quick Find box, and then click **Apex Classes**.

    2.  Click **Schedule Apex**.

    3.  Configure the job as follows.

        | Field                | Value                                                                                        |
        | -------------------- | -------------------------------------------------------------------------------------------- |
        | Job Name             | CMA Log Cleanup                                                                              |
        | Apex Class           | ScheduledDeleteCMALogs <br><br>Namespace prefix: `sfcma`                                     |
        | Frequency            | Specify a weekly or monthly interval—we recommend running the job at least one time per week |
        | Start Date           | Today’s date                                                                                 |
        | End Date             | A future date—we recommend specifying a date that’s at least several years in the future     |
        | Preferred Start Time | Any value—we recommend choosing a time when your org is not under a heavy load               |

    4.  Click **Save**.
