---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1213de8a8153c0beab381f91eb4903bf944efebd7fe6f860529a651a7309dfc8
title: Troubleshoot Web Interface Timeouts
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/rmt-troubleshoot-web-interface-timeout.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/rmt-troubleshoot-web-interface-timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1116e257ac1a97bc0617dc49afbe3568b4b6b9bbbf6841e08a94e2acefd5afee
description: Troubleshoot web interface timeouts in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Troubleshoot Web Interface Timeouts

When you try to navigate to the Tableau Resource Monitoring Tool web interface, you see the following error:

![Error message showing that something went wrong.](/tableau/next/en-us/server/en-us/Img/rmt-web-interface-timeout.png)

This can happen when the load time takes longer than the default 30 seconds threshold. The load time can be affected by the following:

- The size of the underlying PostgreSQL database.
- If RMT is connected to Tableau Server environments that push the current scale that RMT can support, this may also have an effect on the load times.
- Port conflict. Make sure the port Resource Monitoring Tool is using is not in conflict with the ports that Tableau Server is using.

To resolve this issue you can either change the data retention time period or change the threshold to greater than 30 seconds.

**To change the data retention time period, use the following steps:**

1. Navigate to the Configuration UI as described in [this topic](https://help.tableau.com/v0.0/server/en-us/rmt-config-configGui.htm).
2. Navigate to the Data tab.
    
    There are two types of Data Configurations:
    
    - Data retention that is set to 2 weeks by default. It includes detailed activity data and the data displayed in the charts.
    - Reporting data that is set to 10 year time period by default. It includes aggregated historical data and data used for chargeback reports.
3. Tableau recommends changing the data retention time period to 1 week.

To change the timeout threshold, use the following steps:

1. Log into the machine where the RMT Server is installed.
2. Find the "master" configuration file. The file when installed in the default location can be found at:
    
    `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config\config.json`
3. Add or change the key: **db:timeoutSeconds**

If you need to reduce the size of the PostgreSQL database immediately, Use the rmtadmin command line utility to delete the data. For more information, see [rmtadmin Command Line Utility](https://help.tableau.com/v0.0/server/en-us/rmt-admin-cmdline.htm##heading--delete-env-data) .

## Who can do this

You need to be a Administrator on the machine and be a Resource Monitoring Tool Administrator in order to make configuration and database changes.