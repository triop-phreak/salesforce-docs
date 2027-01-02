---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f153603285237a5df22825d5f9aaf247b9ddd5e0e361341ffd862e68a7b1417
title: Mapping ConnectionType Names
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/rest_api/REST/rest_api_concepts_connectiontype.md
canonical_url: https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_connectiontype.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3907d870b11bdbfde0a86a07d57003a56e8a4748fbe91ef4aa7343b11ff471c7
description: Using the Tableau Server REST API, you can access connection information used by data sources, workbooks, and flows
---
[Skip to main content](#main-content)

# Mapping ConnectionType Names

Using the Tableau Server REST API, you can access connection information used by data sources, workbooks, and flows.

In some cases you might need to identify the connection type used by the content. When you request information about databases, the request returns a “connectionType” attribute in the response body. The value returned for the "connectionType" attribute is the name of the connection type.

Use the table below to map the "connectionType" name to the connection name that's displayed in various places within the Tableau platform.

<table style="">
                    <colgroup><col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>ConnectionType Name</th>
                            <th>Display Name</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                        asterncluster
                    </td>
                            <td>Aster Database</td>
                        </tr>
                        <tr>
                            <td>
                        athena
                    </td>
                            <td>Amazon Athena</td>
                        </tr>
                        <tr>
                            <td>
                        aurora
                    </td>
                            <td>Amazon Aurora for MySQL</td>
                        </tr>
                        <tr>
                            <td>
                        awshadoophive
                    </td>
                            <td>Amazon EMR Hadoop Hive</td>
                        </tr>
                        <tr>
                            <td>
                        azure_sql_dw
                    </td>
                            <td>Azure SQL Data Warehouse</td>
                        </tr>
                        <tr>
                            <td>
                        bigquery
                    </td>
                            <td>Google BigQuery</td>
                        </tr>
                        <tr>
                            <td>
                        bigsql
                    </td>
                            <td>IBM BigInsights</td>
                        </tr>
                        <tr>
                            <td>
                        box
                    </td>
                            <td>Box</td>
                        </tr>
                        <tr>
                            <td>
                        cloudfile:box-excel-direct
                    </td>
                            <td>Microsoft Excel (Box)</td>
                        </tr>
                        <tr>
                            <td>
                        cloudfile:box-semistructpassivestore-direct
                    </td>
                            <td>JSON file (Box)</td>
                        </tr>
                        <tr>
                            <td>
                        cloudfile:box-textscan
                    </td>
                            <td>Text file (Box)</td>
                        </tr>
                        <tr>
                            <td>
                        cloudfile:dropbox-excel-direct
                    </td>
                            <td>Microsoft Excel (Dropbox)</td>
                        </tr>
                        <tr>
                            <td>
                        cloudfile:dropbox-semistructpassivestore-direct
                    </td>
                            <td>JSON file (Dropbox)</td>
                        </tr>
                        <tr>
                            <td>
                        cloudfile:dropbox-textscan
                    </td>
                            <td>Text file (Dropbox)</td>
                        </tr>
                        <tr>
                            <td>
                        cloudfile:googledrive-excel-direct
                    </td>
                            <td>Microsoft Excel (Google Drive)</td>
                        </tr>
                        <tr>
                            <td>
                        cloudfile:googledrive-semistructpassivestore-direct
                    </td>
                            <td>JSON file (Google Drive)</td>
                        </tr>
                        <tr>
                            <td>
                        cloudfile:googledrive-textscan
                    </td>
                            <td>Text file (Google Drive)</td>
                        </tr>
                        <tr>
                            <td>
                        cloudfile:onedrive-excel-direct
                    </td>
                            <td>Microsoft Excel (OneDrive)</td>
                        </tr>
                        <tr>
                            <td>
                        cloudfile:onedrive-semistructpassivestore-direct
                    </td>
                            <td>JSON file (OneDrive)</td>
                        </tr>
                        <tr>
                            <td>
                        cloudfile:onedrive-textscan
                    </td>
                            <td>Text file (OneDrive)</td>
                        </tr>
                        <tr>
                            <td>
                        composite
                    </td>
                            <td>TIBCO Data Virtualization</td>
                        </tr>
                        <tr>
                            <td>
                        csv
                    </td>
                            <td>Text file (legacy)</td>
                        </tr>
                        <tr>
                            <td>
                        databricks
                    </td>
                            <td>Databricks</td>
                        </tr>
                        <tr>
                            <td>
                        dataengine
                    </td>
                            <td>Tableau Data Engine</td>
                        </tr>
                        <tr>
                            <td>
                        db2
                    </td>
                            <td>IBM DB2</td>
                        </tr>
                        <tr>
                            <td>
                        denodo
                    </td>
                            <td>Denodo</td>
                        </tr>
                        <tr>
                            <td>
                        drill
                    </td>
                            <td>Apache Drill</td>
                        </tr>
                        <tr>
                            <td>
                                <p>dropbox</p>
                            </td>
                            <td>Dropbox</td>
                        </tr>
                        <tr>
                            <td>
                        essbase
                    </td>
                            <td>Oracle Essbase</td>
                        </tr>
                        <tr>
                            <td>
                        exasolution
                    </td>
                            <td>Exasol</td>
                        </tr>
                        <tr>
                            <td>
                        excel
                    </td>
                            <td>Microsoft Excel (legacy) </td>
                        </tr>
                        <tr>
                            <td>
                        excel-direct
                    </td>
                            <td>Microsoft Excel</td>
                        </tr>
                        <tr>
                            <td>
                        excel-reader
                    </td>
                            <td>Microsoft Excel Reader </td>
                        </tr>
                        <tr>
                            <td>
                        firebird
                    </td>
                            <td>Firebird</td>
                        </tr>
                        <tr>
                            <td>
                        genericjdbc
                    </td>
                            <td>Other Databases (JDBC)</td>
                        </tr>
                        <tr>
                            <td>
                        genericodbc
                    </td>
                            <td>Other Databases (ODBC)</td>
                        </tr>
                        <tr>
                            <td>
                        google-analytics
                    </td>
                            <td>Google Analytics</td>
                        </tr>
                        <tr>
                            <td>
                        googlecloudsql
                    </td>
                            <td>Google Cloud SQL</td>
                        </tr>
                        <tr>
                            <td>
                        googledrive
                    </td>
                            <td>Google Drive</td>
                        </tr>
                        <tr>
                            <td>
                        google-sheets
                    </td>
                            <td>Google Sheets</td>
                        </tr>
                        <tr>
                            <td>
                        greenplum
                    </td>
                            <td>Pivotal Greenplum Database</td>
                        </tr>
                        <tr>
                            <td>
                        hadoophive
                    </td>
                            <td>Cloudera Hadoop</td>
                        </tr>
                        <tr>
                            <td>
                        hive
                    </td>
                            <td>Apache Hive</td>
                        </tr>
                        <tr>
                            <td>
                        hortonworkshadoophive
                    </td>
                            <td>Hortonworks Hadoop Hive</td>
                        </tr>
                        <tr>
                            <td>
                        hyper
                    </td>
                            <td>Tableau Data Engine</td>
                        </tr>
                        <tr>
                            <td>
                        jdbc
                    </td>
                            <td>Other Databases (JDBC) Note: This might display as "unknown."</td>
                        </tr>
                        <tr>
                            <td>
                        kognitio
                    </td>
                            <td>Kognitio</td>
                        </tr>
                        <tr>
                            <td>
                        maprhadoophive
                    </td>
                            <td>MapR Hadoop Hive</td>
                        </tr>
                        <tr>
                            <td>
                        mariadb
                    </td>
                            <td>MariaDB</td>
                        </tr>
                        <tr>
                            <td>
                        marklogic
                    </td>
                            <td>MarkLogic</td>
                        </tr>
                        <tr>
                            <td>
                        memsql
                    </td>
                            <td>MemSQL</td>
                        </tr>
                        <tr>
                            <td>
                        monetdb
                    </td>
                            <td>MonetDB</td>
                        </tr>
                        <tr>
                            <td>
                        mongodb
                    </td>
                            <td>MongoDB BI Connector</td>
                        </tr>
                        <tr>
                            <td>
                        msaccess
                    </td>
                            <td>Microsoft Access</td>
                        </tr>
                        <tr>
                            <td>
                        msolap
                    </td>
                            <td>Microsoft Analysis Services</td>
                        </tr>
                        <tr>
                            <td>
                        mysql
                    </td>
                            <td>MySQL</td>
                        </tr>
                        <tr>
                            <td>
                        mysql_odbc
                    </td>
                            <td>Other Databases (ODBC) Note: This might display as "unknown."</td>
                        </tr>
                        <tr>
                            <td>
                        netezza
                    </td>
                            <td>IBM PDA (Netezza)</td>
                        </tr>
                        <tr>
                            <td>
                        odata
                    </td>
                            <td>OData</td>
                        </tr>
                        <tr>
                            <td>
                        odbc
                    </td>
                            <td>Other Databases (ODBC) Note: This might display as "unknown."</td>
                        </tr>
                        <tr>
                            <td>
                        ogr
                    </td>
                            <td>Spatial file</td>
                        </tr>
                        <tr>
                            <td>
                        ogrdirect
                    </td>
                            <td>Spatial file</td>
                        </tr>
                        <tr>
                            <td>
                        onedrive
                    </td>
                            <td>OneDrive</td>
                        </tr>
                        <tr>
                            <td>
                        oracle
                    </td>
                            <td>Oracle</td>
                        </tr>
                        <tr>
                            <td>
                        paraccel
                    </td>
                            <td>Actian Matrix</td>
                        </tr>
                        <tr>
                            <td>
                        pdf
                    </td>
                            <td>PDF file</td>
                        </tr>
                        <tr>
                            <td>
                        postgres
                    </td>
                            <td>PostgreSQL</td>
                        </tr>
                        <tr>
                            <td>
                        powerpivot
                    </td>
                            <td>Microsoft PowerPivot</td>
                        </tr>
                        <tr>
                            <td>
                        presto
                    </td>
                            <td>Presto</td>
                        </tr>
                        <tr>
                            <td>
                        progressopenedge
                    </td>
                            <td>Progress OpenEdge</td>
                        </tr>
                        <tr>
                            <td>
                        redshift
                    </td>
                            <td>Amazon Redshift</td>
                        </tr>
                        <tr>
                            <td>
                        remote-domain
                    </td>
                            <td>Tableau Server</td>
                        </tr>
                        <tr>
                            <td>
                        salesforce
                    </td>
                            <td>Salesforce</td>
                        </tr>
                        <tr>
                            <td>
                        sapbw
                    </td>
                            <td>SAP NetWeaver Business Warehouse</td>
                        </tr>
                        <tr>
                            <td>
                        saphana
                    </td>
                            <td>SAP HANA</td>
                        </tr>
                        <tr>
                            <td>
                        semistructpassivestore
                    </td>
                            <td>JSON file Note: This might display as blank. </td>
                        </tr>
                        <tr>
                            <td>
                        semistructpassivestore-direct
                    </td>
                            <td>JSON file</td>
                        </tr>
                        <tr>
                            <td>
                        sharepoint
                    </td>
                            <td>SharePoint Lists</td>
                        </tr>
                        <tr>
                            <td>
                        snowflake
                    </td>
                            <td>Snowflake</td>
                        </tr>
                        <tr>
                            <td>
                        spark
                    </td>
                            <td>Spark SQL</td>
                        </tr>
                        <tr>
                            <td>
                        splunk
                    </td>
                            <td>Splunk</td>
                        </tr>
                        <tr>
                            <td>
                        sqlproxy
                    </td>
                            <td>Tableau Server</td>
                        </tr>
                        <tr>
                            <td>
                        sqlserver
                    </td>
                            <td>Microsoft SQL Server</td>
                        </tr>
                        <tr>
                            <td>
                        stat
                    </td>
                            <td>Statistical file</td>
                        </tr>
                        <tr>
                            <td>
                        stat-direct
                    </td>
                            <td>Statistical file</td>
                        </tr>
                        <tr>
                            <td>
                        sybasease
                    </td>
                            <td>SAP Sybase ASE</td>
                        </tr>
                        <tr>
                            <td>
                        sybaseiq
                    </td>
                            <td>SAP Sybase IQ</td>
                        </tr>
                        <tr>
                            <td>
                        tbio
                    </td>
                            <td>Teradata OLAP Connector</td>
                        </tr>
                        <tr>
                            <td>
                        teradata
                    </td>
                            <td>Teradata</td>
                        </tr>
                        <tr>
                            <td>
                        textclean
                    </td>
                            <td>Text file</td>
                        </tr>
                        <tr>
                            <td>
                        textscan
                    </td>
                            <td>Text file</td>
                        </tr>
                        <tr>
                            <td>
                        vectorwise
                    </td>
                            <td>Actian Vector</td>
                        </tr>
                        <tr>
                            <td>
                        vertica
                    </td>
                            <td>Vertica</td>
                        </tr>
                        <tr>
                            <td>
                        vizengine
                    </td>
                            <td>VizEngine</td>
                        </tr>
                        <tr>
                            <td>
                        webdata
                    </td>
                            <td>Web Data Connector</td>
                        </tr>
                        <tr>
                            <td>
                        webdata-direct
                    </td>
                            <td>Web Data Connector</td>
                        </tr>
                        <tr>
                            <td>
                        webdata-direct:anaplan-anaplan
                    </td>
                            <td>Anaplan</td>
                        </tr>
                        <tr>
                            <td>
                        webdata-direct:google-ads
                    </td>
                            <td>Google Ads</td>
                        </tr>
                        <tr>
                            <td>
                        webdata-direct:intuit-quickbooks
                    </td>
                            <td>Intuit QuickBooks Online (9.3-2018.1)</td>
                        </tr>
                        <tr>
                            <td>
                        webdata-direct:intuit-quickbooks-v3
                    </td>
                            <td>Intuit QuickBooks Online</td>
                        </tr>
                        <tr>
                            <td>
                        webdata-direct:marketo-marketo
                    </td>
                            <td>Marketo</td>
                        </tr>
                        <tr>
                            <td>
                        webdata-direct:oracle-eloqua
                    </td>
                            <td>Oracle Eloqua</td>
                        </tr>
                        <tr>
                            <td>
                        webdata-direct:ServiceNowITSM-ServiceNowITSM
                    </td>
                            <td>ServiceNow ITSM</td>
                        </tr>
                    </tbody>
                </table>