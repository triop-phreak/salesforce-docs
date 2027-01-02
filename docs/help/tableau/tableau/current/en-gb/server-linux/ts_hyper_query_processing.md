---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be7c1b236e91bb2ee628299827225d7d9113a118379c2c539e08038540d556f6
title: Hyper Query Processing (Beta)
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 825eead0289069198e04dd92987e4d0c5f97d24240b9fa482be29b7c4a6d3832
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[Skip to main content](#main-content)

# Hyper Query Processing (Beta)

**Note:** Since Hyper Query Processing is a Beta release, the name can change before general release.

The Customer Data Platform (CDP) connector is now powered with the Hyper Query Processing Engine. It supports interactive analytics with fast data query processing and simplifies the connect-to-data experience for faster data exploration. The Hyper query processing engine speeds up query time when querying Customer Data Platform data from Tableau with live connections and Tableau data extracts.

> [!IMPORTANT]
> 
> **Beta Feature:** Hyper Query Processing beta feature offers extra functionality at no cost. You can opt to try this service at your sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

## Enable Hyper Query Processing in Tableau Server

Complete the following steps to enable Hyper Query Processing.

1\. Connect to Salesforce CDP.

2\. Follow the directions on the screen to install the hyper JDBC driver.

`-Salesforce-cdp-hyper-beta-1.15.0.jar` or download the .jar file from [here](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases).

3\. Move the downloaded file to any of the following directory paths depending on your system.

Windows - `C:\Program Files\Tableau\Drivers`

macOS - `/Users/[user]/Library/Tableau/Drivers`

4\. After you’ve moved the driver to the correct path, connect again. Your Customer Data Platform connector is ready to use in Tableau Server.

**Note:** The Hyper Query Processing support is a beta release. It’s available for Tableau Server. Tableau Desktop and Tableau Online will be supported from December 2022. These dates are subject to change.

### See Also

- Tableau Help: [Connect Tableau Server to the Customer Data Platform](https://help.tableau.com/current/server-linux/en-gb/config_oauth_sfdc_cdp.htm)
- Salesforce Help: [Set Up Tableau in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_GB)
- Salesforce Help: [Enable Customer Data Platform in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_GB)
- Salesforce Help: [Using Customer Data Platform Data in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_GB)