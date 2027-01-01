---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0d0cfd637cd85d437a7c26cda5d326d10f27f714a106b21739016c4a892e411
title: Technical Vendors in Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_more.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_more.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11daf1f22d6e8a46cb8240d2bb1ead3932dfdafb60104e15d2b93a4b5dd264db
description: "Intelligence supports these technical vendors:"
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Technical Vendors in Intelligence

Intelligence supports these technical vendors:

## Technical Vendors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.44485713592115%">
          <col style="width:74.55514286407885%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44592e41">VENDOR</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44592e44">DETAILS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Amazon Web Services Redshift</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Port - 5439</p>
              <p style="margin-bottom:0;">jdbc:postgresql://HOST:PORT/DATABASE?user=USER&amp;password=PASSWORD</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Amazon Web Services S3</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>S3 Bucket Name – The highest hierarchy in S3 </p>
              <p style="margin-bottom:0;">Directory – The folder, inside the bucket, from which you want to
                retrieve files.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">ATARA</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Host/Port - Enter host, port should be 22</p>
              <p>User - enter username and password</p>
              <p>Use Private Key Authentication - If you are using private key
                authentication, enter it here. </p>
              <p style="margin-bottom:0;">Directory - Enter the relevant directory with the location of the
                file.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Box</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Credentials - Add your Box.com credentials</p>
              <p style="margin-bottom:0;">Directory - Enter the relevant directory with the location of the
                file. Note that when using the Box.com the directory should
                include the folders' ID's and not the folder names. Folder ID's
                can be retrieved from the URL in the provider's platform.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Cloudera IMPALA</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">jdbc:hive2://HOST:PORT/SCHEMA</td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Dropbox</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Credentials - Add your Dropbox credentials</p>
              <p>Directory - Enter the relevant directory with the location of the
                file.</p>
              <p style="margin-bottom:0;">Team Space - Select to retrieve files from team space</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">ftp:</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Host/Port</p>
              <p>Connection Mode – Set according to your settings</p>
              <p>Credentials (User/Pass) - Enter your username and password </p>
              <p>Directory – The folder in which the relevant file is located</p>
              <p style="margin-bottom:0;">Security Mode – Set according to your settings</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Google Big Query</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">To connect to Google Big Query, you must have the default full
              owner access to the whole project.</td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Google Drive</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Credentials - Add your Google credentials</p>
              <p style="margin-bottom:0;">Directory - Enter the relevant directory with the location of the
                file.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Google Storage</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Credentials - Add your credentials (identical to the Google Big
                Query credentials) </p>
              <p>Bucket Name The highest hierarchy in Google Storage</p>
              <p style="margin-bottom:0;">Directory - The file location.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">GreenPlum</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Port 5432</p>
              <p style="margin-bottom:0;">jdbc:postgresql://HOST:PORT/DATABASE?user=USER&amp;password=PASSWORD</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Hadoop HDFS</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Host/Port - Enter both host and port</p>
              <p>HDFS User - Enter username only, no password required.</p>
              <p style="margin-bottom:0;">HDFS Directory</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Hive</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">jdbc:hive2://HOST:PORT/SCHEMA?user=USER&amp;password=PASSWORD</td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">HP VERTICA</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Port - 5433</p>
              <p style="margin-bottom:0;">jdbc:vertica://HOST:PORT/DATABASE?user=USER&amp;password=PASSWORD</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">http://</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>File Extension – In case the URL does not lead to a specific
                file, enter the file extension so that the system will know how
                to process the file. </p>
              <p>Authentication Type – None means there is no need for
                authentication. Basic authentication type will require you to
                enter user and password.</p>
              <p>Headers - </p>
              <p style="margin-bottom:0;">POST Body (Optional) – You can add further information to the
                request</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Microsoft Azure Blob Storage</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Connection String - Insert the connection details which can be
                found in the 'Access Keys' tab. For example:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>DefaultEndpointsProtocol=https;AccountName=ACCOUNT_NAME;
AccountKey=ACCOUNT_KEY;EndpointSuffix=core.windows.net</code></pre>
              <p style="margin-bottom:0;">Container - Enter the relevant container where your blobs (files)
                can be found</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Microsoft SQL Server</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Port - 1433</p>
              <p style="margin-bottom:0;">jdbc:sqlserver://HOST:PORT;database=DATABASE;user=USER;password=PASSWORD</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">MongoDB</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>mongodb://USER:PASSWORD@HOST:PORT/DATABASE.COLLECTION</p>
              <p style="margin-bottom:0;">Mongo DB
                expects to receive a basic JSON file, without an array of nested
                values. If the JSON file you upload is structured differently
                than the default structure, you may need to make changes in the
                <a href="https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers.htm&amp;language=en_US" target="_blank">transformers</a> to ensure
                MCI can digest the file properly.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">OneDrive for Business</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Credentials - Add your credentials.</p>
              <p>Directory - Enter the relevant directory with the location of the
                file. For example, if the path is Files &gt; Shared &gt; Mapping
                Tables, use: /Shared/Mapping Tables</p>
              <p style="margin-bottom:0;">Note: we do not support a connection in the OneDrive connector
                with a folder used for integration with other Microsoft services
                - for example SharePoint. We do however support connections with
                Shared folders - so if possible, move the files to a shared
                folder, enabling Datorama to retrieve them with the proper
                path.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">OneDrive Personal</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Credentials - Add your credentials.</p>
              <p>Directory - Enter the relevant
                directory with the location of the file. For example, if the path is Files &gt;
                Shared &gt; Mapping Tables, use: /Shared/Mapping Tables</p>
              <p>To link your OneDrive
                account to SharePoint, click <strong>Use Sharepoint </strong>and entering your SharePoint site
                name.</p>
              <p>Microsoft Graph API permissions must be enabled in your SharePoint
                account.</p>
              <p style="margin-bottom:0;">Note: We support connections with Shared folders - so if possible,
                move the files to a shared folder, enabling Marketing Cloud Intelligence to
                retrieve them with the proper path.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Oracle</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Port - 1521</p>
              <p style="margin-bottom:0;">jdbc:oracle:thin:USER/PASSWORD@HOST:PORT:SID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Presto</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">jdbc:presto://HOST:PORT/DATABASE</td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">rss:</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>File Extension – In case the URL does not lead to a specific
                file, enter the file extension so that the system will know how
                to process the file. </p>
              <p>Authentication Type – None means there is no need for
                authentication. Basic authentication type will require you to
                enter user and password.</p>
              <p>Headers</p>
              <p style="margin-bottom:0;">POST Body (Optional) – You can add further information to the
                request, for example, parameters</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">SAP HANA</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>port - 30015</p>
              <p style="margin-bottom:0;">jdbc:sap://HOST:PORT/DATABASE?user=USER&amp;password=PASSWORD</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">SmartSheet</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Credentials: Add your SmartSheet Credentials</p>
              <p style="margin-bottom:0;">Folder/Workspace ID: Enter either the Folder ID or the Workspace
                ID. Leaving this box empty will retrieve data from the 'Sheets'
                root folder</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">SnowFlake</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">
              <p>Connection String: </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>jdbc:snowflake://ACCOUNT_NAME.snowflakecomputing.com/?warehouse=WAREHOUSE
&amp;db=DATABASE&amp;schema=SCHEMA&amp;role=USER_ROLE</code></pre>
              <p style="margin-bottom:0;">Credentials: Enter your User Name and Password</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Treasure Data</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">jdbc:presto://HOST:PORT/DATABASE</td>

          </tr>
          <tr class="">
            <td data-label="VENDOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e41 ">Treasure Data Tank</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d44592e44 ">jdbc:presto://HOST:PORT/DATABASE</td>

          </tr>
        </tbody>
      </table>