---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb06e2ad31f99ea2b0d363a5b3ed70d3884547ec2a728206fa00b45c4f15d16b
title: Troubleshoot Web Interface Timeouts
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/rmt-troubleshoot-web-interface-timeout.md
canonical_url: https://help.tableau.com/current/server/en-gb/rmt-troubleshoot-web-interface-timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dee63e093304a2348704da79cf80c64821f0db97f7b4e19b32e0f57df55e1ea9
description: Troubleshoot web interface timeouts in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Troubleshoot Web Interface Timeouts

When you try to navigate to the Tableau Resource Monitoring Tool web interface, you see the following error:

![Error message showing that something went wrong.](/tableau/current/en-gb/server/en-gb/Img/rmt-web-interface-timeout.png)

This can happen when the load time takes longer than the default 30 seconds threshold. The load time can be affected by the following:

- The size of the underlying PostgreSQL database.
- If RMT is connected to Tableau Server environments that push the current scale that RMT can support, this may also have an effect on the load times.
- Port conflict. Make sure the port Resource Monitoring Tool is using is not in conflict with the ports that Tableau Server is using.

To resolve this issue you can either change the data retention time period or change the threshold to greater than 30 seconds.

**To change the data retention time period, use the following steps:**

1. Navigate to the Configuration UI as described in [this topic](https://help.tableau.com/current/server/en-gb/rmt-config-configGui.htm).
2. Navigate to the Data tab.
    
    There are two types of Data Configurations:
    
    - Data retention that is set to 2 weeks by default. It includes detailed activity data and the data displayed in the charts.
    - Reporting data that is set to 10 year time period by default. It includes aggregated historical data and data used for chargeback reports.
3. Tableau recommends changing the data retention time period to 1 week.

To change the timeout threshold, use the following steps:

1. Log in to the machine where the RMT Server is installed.
2. Find the "master" configuration file. The file when installed in the default location can be found at:
    
    `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config\config.json`
3. Add or change the key: **db:timeoutSeconds**

If you need to reduce the size of the PostgreSQL database immediately, use the rmtadmin command line utility to delete the data. For more information, see [rmtadmin Command Line Utility](https://help.tableau.com/current/server/en-gb/rmt-admin-cmdline.htm##heading--delete-env-data).

## Who can do this

You need to be an Administrator on the machine and be a Resource Monitoring Tool Administrator in order to make configuration and database changes.