---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6172c9d31d0a307303eb5ab4822a3eb9e09712998503af173183f001abcc7e28
title: Technical Vendors in Intelligence Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_more.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_more.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aeb044c2d72825e1acee3f7c659aeb7150a2218026420acde3df6d6549176640
description: "Marketing Cloud Intelligence Data Pipelines supports these technical vendors:"
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Technical Vendors in Intelligence Data Pipelines

Marketing Cloud Intelligence Data Pipelines supports these technical vendors:

## Technical Vendors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25.44485713592115%">
            <col style="width:74.55514286407885%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9042e43">VENDOR</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9042e46">DETAILS</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Amazon Web Services Redshift</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Port - 5439</p>
                <p style="margin-bottom:0;">jdbc:postgresql://HOST:PORT/DATABASE?user=USER&amp;password=PASSWORD</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Amazon Web Services S3</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>S3 Bucket Name – The highest hierarchy in S3 </p>
                <p style="margin-bottom:0;">Directory – The folder, inside the bucket, from which you
                  want to retrieve files.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">ATARA</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Host/Port - Enter host, port should be 22</p>
                <p>User - enter username and password</p>
                <p>Use Private Key Authentication - If you are using private key
                  authentication, enter it here. </p>
                <p style="margin-bottom:0;">Directory - Enter the relevant directory with the location of
                  the file.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Box</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Credentials - Add your Box.com credentials</p>
                <p style="margin-bottom:0;">Directory - Enter the relevant directory with the location of
                  the file. Note that when using the Box.com the directory
                  should include the folders' ID's and not the folder names.
                  Folder ID's can be retrieved from the URL in the provider's
                  platform.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Cloudera IMPALA</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">jdbc:hive2://HOST:PORT/SCHEMA</td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Dropbox</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Credentials - Add your Dropbox credentials</p>
                <p style="margin-bottom:0;">Directory - Enter the relevant directory with the location of
                  the file.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">ftp:</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Host/Port</p>
                <p>Connection Mode – Set according to your settings</p>
                <p>Credentials (User/Pass) - Enter your username and password </p>
                <p>Directory – The folder in which the relevant file is
                  located</p>
                <p style="margin-bottom:0;">Security Mode – Set according to your settings</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Google Big Query</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">&nbsp;</td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Google Drive</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Credentials - Add your Google credentials</p>
                <p style="margin-bottom:0;">Directory - Enter the relevant directory with the location of
                  the file.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Google Storage</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Credentials - Add your credentials (identical to the Google
                  Big Query credentials) </p>
                <p>Bucket Name The highest hierarchy in Google Storage</p>
                <p style="margin-bottom:0;">Directory - The file location.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">GreenPlum</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Port 5432</p>
                <p style="margin-bottom:0;">jdbc:postgresql://HOST:PORT/DATABASE?user=USER&amp;password=PASSWORD</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Hadoop HDFS</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Host/Port - Enter both host and port</p>
                <p>HDFS User - Enter username only, no password required.</p>
                <p style="margin-bottom:0;">HDFS Directory</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Hive</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">jdbc:hive2://HOST:PORT/SCHEMA?user=USER&amp;password=PASSWORD</td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">HP VERTICA</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Port - 5433</p>
                <p style="margin-bottom:0;">jdbc:vertica://HOST:PORT/DATABASE?user=USER&amp;password=PASSWORD</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">http://</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>File Extension – In case the URL does not lead to a specific
                  file, enter the file extension so that the system will know
                  how to process the file. </p>
                <p>Authentication Type – None means there is no need for
                  authentication. Basic authentication type will require you
                  to enter user and password.</p>
                <p>Headers - </p>
                <p style="margin-bottom:0;">POST Body (Optional) – You can add further information to the
                  request</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Microsoft Azure Blob Storage</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Connection String - Insert the connection details which can
                  be found in the 'Access Keys' tab. For example:</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>DefaultEndpointsProtocol=https;AccountName=ACCOUNT_NAME;
AccountKey=ACCOUNT_KEY;EndpointSuffix=core.windows.net</code></pre>
                <p style="margin-bottom:0;">Container - Enter the relevant container where your blobs
                  (files) can be found</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Microsoft SQL Server</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Port - 1433</p>
                <p style="margin-bottom:0;">jdbc:sqlserver://HOST:PORT;database=DATABASE;user=USER;password=PASSWORD</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">MongoDB</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">mongodb://USER:PASSWORD@HOST:PORT/DATABASE.COLLECTION</td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">OneDrive for Business</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Credentials - Add your credentials.</p>
                <p>Directory - Enter the relevant directory with the location of
                  the file. For example, if the path is Files &gt; Shared &gt;
                  Mapping Tables, use: /Shared/Mapping Tables</p>
                <p style="margin-bottom:0;">Note: we do not support a connection in the OneDrive
                  connector with a folder used for integration with other
                  Microsoft services - for example SharePoint. We do however
                  support connections with Shared folders - so if possible,
                  move the files to a shared folder, enabling MDP to retrieve
                  them with the proper path.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">OneDrive Personal</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Credentials - Add your credentials.</p>
                <p>Directory - Enter the relevant directory with the location of
                  the file. For example, if the path is Files &gt; Shared &gt;
                  Mapping Tables, use: /Shared/Mapping Tables</p>
                <p style="margin-bottom:0;">Note: we do not support a connection in the OneDrive
                  connector with a folder used for integration with other
                  Microsoft services - for example SharePoint. We do however
                  support connections with Shared folders - so if possible,
                  move the files to a shared folder, enabling MDP to retrieve
                  them with the proper path.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Oracle</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Port - 1521</p>
                <p style="margin-bottom:0;">jdbc:oracle:thin:USER/PASSWORD@HOST:PORT:SID</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Presto</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">jdbc:presto://HOST:PORT/DATABASE</td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">rss:</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>File Extension – In case the URL does not lead to a specific
                  file, enter the file extension so that the system will know
                  how to process the file. </p>
                <p>Authentication Type – None means there is no need for
                  authentication. Basic authentication type will require you
                  to enter user and password.</p>
                <p>Headers</p>
                <p style="margin-bottom:0;">POST Body (Optional) – You can add further information to the
                  request, for example, parameters</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">SAP HANA</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>port - 30015</p>
                <p style="margin-bottom:0;">jdbc:sap://HOST:PORT/DATABASE?user=USER&amp;password=PASSWORD</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">SmartSheet</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Credentials: Add your SmartSheet Credentials</p>
                <p style="margin-bottom:0;">Folder/Workspace ID: Enter either the Folder ID or the
                  Workspace ID. Leaving this box empty will retrieve data from
                  the 'Sheets' root folder</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">SnowFlake</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">
                <p>Connection String: </p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>jdbc:snowflake://ACCOUNT_NAME.snowflakecomputing.com/?warehouse=WAREHOUSE
&amp;db=DATABASE&amp;schema=SCHEMA&amp;role=USER_ROLE</code></pre>
                <p style="margin-bottom:0;">Credentials: Enter your User Name and Password</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Treasure Data</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">jdbc:presto://HOST:PORT/DATABASE</td>

            </tr>
            <tr class="">
              <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e43 ">Treasure Data Tank</td>

              <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d9042e46 ">jdbc:presto://HOST:PORT/DATABASE</td>

            </tr>
          </tbody>
        </table>