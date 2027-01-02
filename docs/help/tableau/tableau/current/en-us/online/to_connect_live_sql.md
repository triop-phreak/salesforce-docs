---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f33680c95b04a8ab346b2bb6e1cb6a9d9d49b5b3a1904f435b44ee6b55f1d35d
title: "Tableau Cloud: Allow Live Connections to SQL-based Data in the Cloud"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_connect_live_sql.md
canonical_url: https://help.tableau.com/current/online/en-us/to_connect_live_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d38611c5be9be3090a866caa60429597d7f9b1ea5826b7ddfff2b8015b75244
description: Allow live connections to SQL-based cloud data on Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Allow Live Connections to Data Hosted on a Cloud Platform

You have many options for managing the data underlying your Tableau Cloud workbooks. You can choose how to keep the data current based on your business needs. Depending on the data source, you can leverage a live connection, or you can create an extract and define an extract schedule to keep the data fresh. You can also embed credentials or require users to provide credentials for accessing the data when they open views that connect to content.

If you maintain relational data on a cloud platform, you can use live connections to that data when you publish workbooks and data sources to Tableau Cloud. When you use a live connection, you don't need to publish a static extract of the data.

## Enable encrypted connections

Encrypting connections using SSL is an option for underlying data sources. You can enable SSL encryption for connections to your hosted SQL data when you create the connection in Tableau Desktop. Complete the following steps to enable encrypted connections.

> [!TIP]
> 
> Make sure that Tableau Cloud is on your data provider's authorized list (safe list).

1. In Tableau Desktop, connect to the data.
2. In the Server Connection dialog box, select the Require SSL check box.
3. For PostgreSQL, SQL Server-compatible connections, and other connections that don't have an option to embed certificates in the data source, click OK to finish.
    
    For some compatible connections, linked text appears under the Require SSL checkbox. This indicates that you can specify an alternative certificate file to use, such as a self-signed certificate.
4. (Optional) Use a self-signed or other custom certificate to connect to this data over SSL.
    
    1. Select the link text that appears.
        
        ![](/tableau/current/en-us/online/en-us/Img/to_connect_live_sql1.png)
    2. In the Configure and Use SSL Certificate dialog, specify the certificate’s **.pem** file.
        
        For example, for MySQL connections to data hosted on Amazon RDS, you can point to Amazon’s self-signed certificate file at [this address](https://rds.amazonaws.com/doc/mysql-ssl-ca-cert.pem).

### Untrusted certificates

If you are using certificates that aren't trusted by Tableau Cloud, such as self-signed certificates, or certificates signed by your company's internal CA, you may have problems connecting from Tableau Cloud. Try one of the following solutions.

- If your connector allows embedding custom certificates, then use that. (This is the method used in the previous section)
- Get new certificates for your database which are signed by a trusted public CA.
- Use [Tableau Bridge](https://help.tableau.com/current/online/en-us/to_sync_local_data.htm), which is Tableau’s connection proxy. You can configure your certificates to be trusted on the machine running Bridge, either by using TDC files, properties files, or by installing your certificates in the Windows System Trust Store.

### Supported connectors

Refer to the "Tableau Cloud" tab in the [Creators: Connect to Data on the Web](https://help.tableau.com/current/online/en-us/creator_connect.htm#connector_list) topic for the list of supported connectors.

For more information about supported features by connector, refer to the specific connector topic in the [Supported Connectors](https://help.tableau.com/current/pro/desktop/en-us/exampleconnections_overview.htm) section of the Tableau User Help.

**Note**: Not all connectors in this list are supported by Tableau Prep Conductor. To see the supported list of connectors, open Tableau Prep Builder and expand the Connect pane.

## See also

- [Connector Examples](https://help.tableau.com/current/pro/desktop/en-us/help.htm#exampleconnections_overview.htm) in the Tableau Help