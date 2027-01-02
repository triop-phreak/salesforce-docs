---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b49e2787c96ed3b945ab79d9dca9eff8d67b8527e72925c6f22784ded48f3e8e
title: Salesforce Marketing Cloud
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/examples_salesforce_marketing_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/examples_salesforce_marketing_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c45425f45eea152ea2f464af3ec4f958e16e43072340b6874ff2818e61da43b
description: Connect Tableau to Salesforce Marketing Cloud and configure the instance for API connections.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Skip to main content](#main-content)

# Salesforce Marketing Cloud

This article describes how to connect Tableau to the Salesforce Marketing Cloud connector. To begin, you must install the connector and configure the instance to accept Application Programming Interface (API) connections. The Marketing Cloud connector needs a plugin (.taco file) and a driver.

**Note:** Multi-factor authentication (MFA) isn't supported.

## Driver required

Check that the driver is installed on your computer. If the driver isn't installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download page](https://www.tableau.com/en-gb/support/drivers?_ga=2.20630968.1085652253.1659977445-2116059056.1644518172), where you can find driver links and installation instructions.

## MFA Work Around

If you are having problems using MFA with Salesforce Marketing Cloud. You first need to enable MFA on the web UI login, then follow the steps on the Tableau Exchange. To get the instructions, see:

[Salesforce Marketing Cloud](https://extensiongallery.tableau.com/products/695)

### Install the Connector

Complete the following steps to install the connector in Tableau.

1. In Tableau, in the **Connect** panel, locate the **To a Server** section.
2. Select More, and in the connections list, select **Salesforce Marketing Cloud.** If necessary, let Tableau install the connector and restart.
3. In the dialog that appears, enter the following information:
    1. In User, enter the name of the Marketing Cloud API user.
    2. In Password, enter the password associated with the API user account in Marketing Cloud.
    3. In Subdomain, enter the subdomain listed as part of the SOAP Base URI in Marketing Cloud's configuration summary (for example, `https://<<SubDomain>>.soap.marketingcloudapis.com/`).
4. Click Sign In to finish making the connection.

## Configure the Marketing Cloud Instance

The Marketing Cloud Connector needs an API integration to be configured and given appropriate privileges. After it's configured, your instance has a Subdomain value that can be entered into Tableau’s connector dialog.

Use the Salesforce Marketing Cloud [documentation](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/your-subdomain-tenant-specific-endpoints.html "link to Salesforce Marketing Cloud subdomain documentation") to identify your subdomain.

**Note:** Only Marketing Cloud Administrators can configure a subdomain.

## Refresh your data

Tableau only supports data extract connections for the Marketing Cloud connector. You can update the data by refreshing the data extract. For more information, see [Refresh Extracts](https://help.tableau.com/current/pro/desktop/en-gb/extracting_refresh.htm). For information about refresh schedules, see [Schedule Extract Refreshes as You Publish a Workbook](https://help.tableau.com/current/pro/desktop/en-gb/publish_workbooks_schedules.htm).

#### See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
- [Build Charts and Analyse Data](https://help.tableau.com/current/pro/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.
- Salesforce Help: [Set Up Tableau in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_GB)
- Salesforce Help: [Enable Customer Data Platform in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_GB)
- Salesforce Help: [Using Customer Data Platform Data in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_GB)