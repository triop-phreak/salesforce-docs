---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bd979dcebe3b31820173f14c2d4c1b7685bfdb68a2e40e588ce59e6f93da2e5
title: Data Loader Process Configuration Parameters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/loader-params.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader-params.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b03270d8d0382a883c16120b73c44c28703fbe64134477dc6a4098233a0e2df
products:
  - Salesforce Platform
---

# Data Loader Process Configuration Parameters

When running Data Loader from the command line, you can specify configuration parameters in the process-conf.xml file. In some cases, the parameter is also represented in the UI at **Settings** | **Settings**.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5)) and Lightning Experience|
|Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** editions|

The Data Loader command-line interface is supported for Windows only. A sample process-conf.xml file is in the \samples directory that’s installed with Data Loader.

<sfdocstbl><table>
<col>
</col>
<col>
</col>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Parameter Name
    </th>
    <th>
      Data Type
    </th>
    <th>
      Equivalent Option in Settings Dialog
    </th>
    <th>
      Description
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      <code>dataAccess.readUTF8</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Read all CSVs with UTF-8 encoding</code>
    </td>
    <td>
      Select this option to force files to open in UTF-8 encoding, even if they were saved in a different format.
      <p>
        Sample value:
        <code>true</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>dataAccess.writeUTF8</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Write all CSVs with UTF-8 encoding</code>
    </td>
    <td>
      Select this option to force files to be written in UTF-8 encoding.
      <p>
        Sample value:
        <code>true</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>dataAccess.name</code>
    </td>
    <td>
      string
    </td>
    <td>
      Not applicable (N/A)
    </td>
    <td>
      Name of the data source to use, such as a CSV file name. For databases, use the name of the database configuration in
      database-conf.xml
      .
      <p>
        Sample value:
        c:\dataloader\data\extractLead.csv
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>dataAccess.readBatchSize</code>
    </td>
    <td>
      integer
    </td>
    <td>
      N/A
    </td>
    <td>
      Number of records read from the database at a time. The maximum value is 200.
      <p>
        Sample value:
        <code>50</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>dataAccess.type</code>
    </td>
    <td>
      string
    </td>
    <td>
      N/A
    </td>
    <td>
      Standard or custom data source type. Standard types are
      <code>csvWrite</code>
      ,
      <code>csvRead</code>
      ,
      <code>databaseWrite</code>
      , and
      <code>databaseRead</code>
      .
      <p>
        Sample value:
        <code>csvWrite</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>dataAccess.writeBatchSize</code>
    </td>
    <td>
      integer
    </td>
    <td>
      N/A
    </td>
    <td>
      Number of records written to the database at a time. The maximum value is 2,000. Note the implication for a large parameter value: if an error occurs, all records in the batch are rolled back. In contrast, if the value is set to 1, each record is processed individually (not in batch) and errors are specific to a given record. We recommend setting the value to 1 when you need to diagnose problems with writing to a database.
      <p>
        Sample value:
        <code>500</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>loader.csvComma</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Allow comma as a CSV delimiter</code>
    </td>
    <td>
      Select this option if your CSV file uses commas to delimit records.
    </td>
  </tr>
  <tr>
    <td>
      <code>loader.csvTab</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Allow tab as a CSV delimiter</code>
    </td>
    <td>
      Select this option if your CSV file uses tab characters to delimit records.
    </td>
  </tr>
  <tr>
    <td>
      <code>loader.csvOther</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Allow other characters as CSV delimiters</code>
    </td>
    <td>
      Select this option if your CSV file uses a character other than a comma or tab to delimit records.
    </td>
  </tr>
  <tr>
    <td>
      <code>loader.csvOtherValue</code>
    </td>
    <td>
      string
    </td>
    <td>
      <code>Other delimiters (enter multiple values with no separator; for example, !+?)</code>
    </td>
    <td>
      The characters in this field are used only if the
      <strong>Allow other characters as CSV delimiters</strong>
      option is selected. For example, if you use the | (pipe) character to delimit data records, enter that character in this field.
    </td>
  </tr>
  <tr>
    <td>
      <code>process.enableExtractStatusOutput</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Generate status files for exports</code>
    </td>
    <td>
      Select this option to generate success and error files when exporting data.
      <p>
        Sample value:
        <code>true</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>process.enableLastRunOutput</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      N/A
    </td>
    <td>
      When running Data Loader in batch mode, you can disable the generation of output files such as
      <code>sendAccountsFile_lastRun.properties</code>
      . Files of this type are saved by default to the
      conf
      directory. To stop the writing of these files, set this option to
      <code>false</code>
      .
      <p>
        Alternatively, you can change the location of the directory where these files are saved, using
        <code>process.lastRunOutputDirectory</code>
        .
      </p>
      <p>
        Sample value:
        <code>true</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>process.encryptionKeyFile</code>
    </td>
    <td>
      string (file name)
    </td>
    <td>
      N/A
    </td>
    <td>
      Name of the file that contains the encryption key. This parameter is required in Data Loader version 43.0 and later. See
      <a href="https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader_encryption.md" title="Data Loader offers an encryption utility to secure passwords specified in configuration files. While Data Loader does not handle encryption directly, data in transit is encrypted when using a secure connection such as HTTPS.">Encrypt from the Command Line</a>
      .
      <p>
        Sample value:
        c:\Users\{user}\.dataloader\dataloader.key
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>process.initialLastRunDate</code>
    </td>
    <td>
      date
    </td>
    <td>
      N/A
    </td>
    <td>
      The initial setting for the
      <code>process.lastRunDate</code>
      parameter, which can be used in a SQL string and is automatically updated when a process has run successfully. For an explanation of the date format syntax, see
      <a href="https://developer.salesforce.com/docs/platform/data-loader-impl/guide/supported_data_types.md" title="Data Loader supports these data types.">Date Formats</a>
      .
      <p>
        Format must be
        <code>yyyy-MM-ddTHH:mm:ss.SSS+/-HHmm</code>
        . For example: 2006-04-13T13:50:32.423-0700
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>process.lastRunOutputDirectory</code>
    </td>
    <td>
      string (directory)
    </td>
    <td>
      N/A
    </td>
    <td>
      When running Data Loader in batch mode, you can change the location where output files such as
      <code>sendAccountsFile_lastRun.properties</code>
      are written. Files of this type are saved by default to the
      \conf
      directory. To change the location, change the value of this option to the full path where you want the output files written.
      <p>
        Alternatively, you can stop the files from being written, using
        <code>process.enableLastRunOutput</code>
        .
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>process.loadRowToStartAt</code>
    </td>
    <td>
      number
    </td>
    <td>
      <code>Start at row</code>
    </td>
    <td>
      If your last operation failed, you can use this setting to begin where the last successful operation finished.
      <p>
        Sample value:
        <code>1008</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>process.mappingFile</code>
    </td>
    <td>
      string (file name)
    </td>
    <td>
      N/A
    </td>
    <td>
      Name of the field mapping file to use. See
      <a href="https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader_columns.md" title="When running Data Loader in batch mode from the command line, you must create a properties file that maps values between Salesforce and data access objects.">Map Columns</a>
      .
      <p>
        Sample value:
        c:\dataloader\conf\accountExtractMap.sdl
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>process.operation</code>
    </td>
    <td>
      string
    </td>
    <td>
      N/A
    </td>
    <td>
      The operation to perform. See
      <a href="https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader_operations.md" title="When running Data Loader in batch mode from the command line, several operations are supported. An operation represents the flow of data between Salesforce and an external data source, such as a CSV file or database. You can use these operations and refer to these exit codes.">Data Loader Command-Line Operations</a>
      .
      <p>
        Sample value:
        <code>extract</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>process.statusOutputDirectory</code>
    </td>
    <td>
      string (directory)
    </td>
    <td>
      N/A
    </td>
    <td>
      The directory where “success” and “error” output files are saved. The file names are automatically generated for each operation unless you specify otherwise in
      <code>process-conf.xml</code>
      .
      <p>
        Sample value:
        c:\dataloader\status
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>process.outputError</code>
    </td>
    <td>
      string (file name)
    </td>
    <td>
      N/A
    </td>
    <td>
      The name of the CSV file that stores error data from the last operation.
      <p>
        Sample value:
        c:\dataloader\status\myProcessErrors.csv
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>process.outputSuccess</code>
    </td>
    <td>
      string (file name)
    </td>
    <td>
      N/A
    </td>
    <td>
      The name of the CSV file that stores success data from the last operation. See also
      <code>process.enableExtractStatusOutput</code>
      .
      <p>
        Sample value:
        c:\dataloader\status\myProcessSuccesses.csv
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>process.useEuropeanDates</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Use European date format</code>
    </td>
    <td>
      Select this option to support the date formats
      <code>dd/MM/yyyy</code>
      and
      <code>dd/MM/yyyy HH:mm:ss</code>
      .
      <p>
        Sample value:
        <code>true</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.assignmentRule</code>
    </td>
    <td>
      string
    </td>
    <td>
      <code>Assignment rule</code>
    </td>
    <td>
      Specify the ID of the assignment rule to use for inserts, updates, and upserts. This option applies to inserts, updates, and upserts on cases and leads. The assignment rule overrides
      <code>Owner</code>
      values in your CSV file.
      <p>
        Sample value:
        <code>03Mc00000026J7w</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.bulkApiCheckStatusInterval</code>
    </td>
    <td>
      integer
    </td>
    <td>
      N/A
    </td>
    <td>
      The number of milliseconds to wait between successive checks to determine if the asynchronous Bulk API operation is complete or how many records have been processed. See also
      <code>sfdc.useBulkApi</code>
      . We recommend a value of 5000.
      <p>
        Sample value:
        <code>5000</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.bulkApiSerialMode</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Enable serial mode for Bulk API</code>
    </td>
    <td>
      To use serial processing instead of parallel processing for Bulk API, select this option. Processing in parallel can cause database contention. When contention is severe, the load can fail. Serial mode processes batches one at a time, however it can increase the processing time for a load. See also
      <code>sfdc.useBulkApi</code>
      .
      <p>
        Sample value:
        <code>false</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.bulkApiZipContent</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Upload Bulk API Batch as Zip File</code>
    </td>
    <td>
      Select this option to use Bulk API to upload zip files containing binary attachments, such as Attachment records or Salesforce CRM Content. See also
      <code>sfdc.useBulkApi</code>
      .
      <p>
        Sample value:
        <code>true</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.connectionTimeoutSecs</code>
    </td>
    <td>
      integer
    </td>
    <td>
      N/A
    </td>
    <td>
      The number of seconds to wait for a connection during API calls.
      <p>
        Sample value:
        <code>60</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.debugMessages</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      N/A
    </td>
    <td>
      If true, enables SOAP message debugging. By default, messages are sent to STDOUT unless you specify an alternate location in
      <code>sfdc.debugMessagesFile</code>
      .
      <p>
        Sample value:
        <code>false</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.debugMessagesFile</code>
    </td>
    <td>
      string (file name)
    </td>
    <td>
      N/A
    </td>
    <td>
      See
      <code>process.enableExtractStatusOutput</code>
      . Stores SOAP messages sent to or from Salesforce. As messages are sent or received, they are appended to the end of the file. As the file does not have a size limit, monitor your available disk storage appropriately.
      <p>
        Sample value:
        \lexiloader\status\sfdcSoapTrace.log
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.enableRetries</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      N/A
    </td>
    <td>
      If true, enables repeated attempts to connect to Salesforce servers. See
      <code>sfdc.maxRetries</code>
      and
      <code>sfdc.minRetrySleepSecs</code>
      .
      <p>
        Sample value:
        <code>true</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.endpoint</code>
    </td>
    <td>
      URL
    </td>
    <td>
      <code>Server host</code>
    </td>
    <td>
      Enter the URL of the Salesforce server with which you want to communicate. For example, if you are loading data into a sandbox, change the URL to https://
      MyDomainName--SandboxName.sandbox.my.salesforce.com
      or
      https://test.salesforce.com
      .
      <p>
        Sample production values:
        https://MyDomainName.my.salesforce.com/services/Soap/u/53.0
        and
        https://login.salesforce.com/services/Soap/u/53.0
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.entity</code>
    </td>
    <td>
      string
    </td>
    <td>
      N/A
    </td>
    <td>
      The Salesforce object used in the operation.
      <p>
        Sample value:
        <code>Lead</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.externalIdField</code>
    </td>
    <td>
      string
    </td>
    <td>
      N/A
    </td>
    <td>
      Used in upsert operations; specifies the custom field with the “External ID” attribute that is used as a unique identifier for data matching.
      <p>
        Sample value:
        <code>LegacySKU__c</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.extractionRequestSize</code>
    </td>
    <td>
      integer
    </td>
    <td>
      <code>Query request size</code>
    </td>
    <td>
      In a single export or query operation, records are returned from Salesforce in increments of this size. Larger values can improve performance but use more memory on the client.
      <p>
        Sample value:
        <code>500</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.extractionSOQL</code>
    </td>
    <td>
      string
    </td>
    <td>
      N/A
    </td>
    <td>
      The SOQL query for the data export.
      <p>
        Sample value:
        <code>SELECT Id, LastName, FirstName, Rating, AnnualRevenue, OwnerId FROM Lead</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.insertNulls</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Insert null values</code>
    </td>
    <td>
      Select this option to insert blank mapped values as
      <code>null</code>
      values during data operations. When you are updating records, this option instructs Data Loader to overwrite existing data in mapped fields.
      <p>
        Sample value:
        <code>false</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.loadBatchSize</code>
    </td>
    <td>
      integer
    </td>
    <td>
      <code>Batch size</code>
    </td>
    <td>
      In a single insert, update, upsert, or delete operation, records moving to or from Salesforce are processed in increments of this size. The maximum is 200 records. We recommend a value from 50 through 100.
      <p>
        Sample value:
        <code>100</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.maxRetries</code>
    </td>
    <td>
      integer
    </td>
    <td>
      N/A
    </td>
    <td>
      The maximum number of repeated attempts to connect to Salesforce. See
      <code>sfdc.enableRetries</code>
      .
      <p>
        Sample value:
        <code>3</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.minRetrySleepSecs</code>
    </td>
    <td>
      integer
    </td>
    <td>
      N/A
    </td>
    <td>
      The minimum number of seconds to wait between connection retries. The wait time increases with each try. See
      <code>sfdc.enableRetries</code>
      .
      <p>
        Sample value:
        <code>2</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.noCompression</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Compression</code>
    </td>
    <td>
      Compression enhances the performance of Data Loader and is turned on by default. If you want to disable compression when debugging the underlying SOAP messages, enable this option.
      <p>
        Sample value:
        <code>false</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.password</code>
    </td>
    <td>
      encrypted string
    </td>
    <td>
      N/A
    </td>
    <td>
      An encrypted Salesforce password that corresponds to the username provided in
      <code>sfdc.username</code>
      . This parameter is required in Data Loader version 43.0 and later. See also
      <a href="https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader_encryption.md" title="Data Loader offers an encryption utility to secure passwords specified in configuration files. While Data Loader does not handle encryption directly, data in transit is encrypted when using a secure connection such as HTTPS.">Encrypt from the Command Line</a>
      .
      <p>
        Sample value:
        <code>4285b36161c65a22</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.proxyHost</code>
    </td>
    <td>
      URL
    </td>
    <td>
      <code>Proxy host</code>
    </td>
    <td>
      The host name of the proxy server, if applicable.
      <p>
        Sample value:
        http://myproxy.internal.company.com
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.proxyPassword</code>
    </td>
    <td>
      encrypted string
    </td>
    <td>
      <code>Proxy password</code>
    </td>
    <td>
      An encrypted password that corresponds to the proxy username provided in
      <code>sfdc.proxyUsername</code>
      . See also
      <a href="https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader_encryption.md" title="Data Loader offers an encryption utility to secure passwords specified in configuration files. While Data Loader does not handle encryption directly, data in transit is encrypted when using a secure connection such as HTTPS.">Encrypt from the Command Line</a>
      .
      <p>
        Sample value:
        <code>4285b36161c65a22</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.proxyPort</code>
    </td>
    <td>
      integer
    </td>
    <td>
      <code>Proxy port</code>
    </td>
    <td>
      The proxy server port.
      <p>
        Sample value:
        <code>8000</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.proxyUsername</code>
    </td>
    <td>
      string
    </td>
    <td>
      <code>Proxy username</code>
    </td>
    <td>
      The username for proxy server authentication.
      <p>
        Sample value:
        <code>jane.doe</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.resetUrlOnLogin</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Reset URL on Login</code>
    </td>
    <td>
      By default, Salesforce resets the URL after login to the one specified in
      <code>sfdc.endpoint</code>
      . To turn off this automatic reset, disable this option by setting it to
      <code>false</code>
      .
      <p>
        Valid values:
        <code>true</code>
        (default),
        <code>false</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.timeoutSecs</code>
    </td>
    <td>
      integer
    </td>
    <td>
      <code>Timeout</code>
    </td>
    <td>
      Specify how many seconds Data Loader waits to receive a response back from the server before returning an error for the request.
      <p>
        Sample value:
        <code>540</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.timezone</code>
    </td>
    <td>
      string
    </td>
    <td>
      <code>Time Zone</code>
    </td>
    <td>
      <p>
        If a date value does not include a time zone, this value is used.Valid values are any time zone identifier that can be passed to the Java
        <a href="http://download.oracle.com/javase/6/docs/api/java/util/TimeZone.html#getTimeZone(java.lang.String)"><code>getTimeZone(java.lang.String)</code></a>
        method. The value can be a full name such as
        <code>America/Los_Angeles</code>
        , or a custom ID such as
        <code>GMT-8:00</code>
        .
      </p>
      <ul>
        <li>
          <p>
            If no value is specified, the time zone of the computer where Data Loader is installed is used.
          </p>
        </li>
        <li>
          <p>
            If an incorrect value is entered, GMT is used as the time zone and this fact is noted in the Data Loader log.
          </p>
        </li>
      </ul>
      <p>
        You can retrieve the default value by running the
        <code>TimeZone.getDefault()</code>
        method in Java. This value is the time zone on the computer where Data Loader is installed.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.truncateFields</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Allow field truncation</code>
    </td>
    <td>
      Select this option to truncate data in the following types of fields when loading that data into Salesforce: Email, Multi-select Picklist, Phone, Picklist, Text, and Text (Encrypted).
      <p>
        In Data Loader versions 14.0 and earlier, Data Loader truncates values for fields of those types if they are too large. In Data Loader version 15.0 and later, the load operation fails if a value is specified that is too large.
      </p>
      <p>
        Selecting this option allows you to specify that the previous behavior, truncation, be used instead of the new behavior in Data Loader versions 15.0 and later. This option is selected by default and has no effect in versions 14.0 and earlier.
      </p>
      <p>
        This option is not available if the <code>Use Bulk API</code> option is selected.
        In that case, the load operation fails for the row if a value is specified that is too large for the field.
      </p>
      <p>
        Sample value:
        <code>true</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.useBulkApi</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      <code>Use Bulk API</code>
    </td>
    <td>
      Select this option to use Bulk API to insert, update, upsert, delete, and hard-delete records. Bulk API is optimized to load or delete many records asynchronously. It’s faster than the default SOAP-based API due to parallel processing and fewer network round-trips. See also
      <code>sfdc.bulkApiSerialMode</code>
      .
      <p>
        Sample value:
        <code>true</code>
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>sfdc.username</code>
    </td>
    <td>
      string
    </td>
    <td>
      N/A
    </td>
    <td>
      Salesforce username. See
      <code>sfdc.password</code>
      .
      <p>
        Sample value:
        <code>jdoe@mycompany.com</code>
      </p>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

