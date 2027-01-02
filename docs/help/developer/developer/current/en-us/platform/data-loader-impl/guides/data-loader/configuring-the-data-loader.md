---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00041185cca299d6fe1cc869d2d8bce213cd58540956950ccfde6968915cf6a0
title: Configure Data Loader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/configuring-the-data-loader.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/configuring-the-data-loader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79edef7855c52147990e94bbf189d933da9c1c84cdc88d4efe128e19bcbb7c48
products:
  - Salesforce Platform
---

# Configure Data Loader

Use the Settings menu to change the Data Loader default operation settings.

## Before You Begin

Connect to Salesforce using OAuth 2.0. See [Create a Secure Connection with an External Client App](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/loader_eca_oauth_pkce.htm).

1.  To start Data Loader, double-click the Data Loader icon on your Desktop or in your Applications folder.

2.  Select **Settings** | **Settings**.

3.  Edit the fields as needed.

    <sfdocstbl><table>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Field
    </th>
    <th>
      Description
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      <code>Import batch size</code>
    </td>
    <td>
      The maximum import batch size is 200 records for SOAP API and 10000 records for Bulk API. If the
      <code>Use SOAP API</code>
      option is selected, then both
      <code>Import Batch Size</code>
      and
      <code>Export Batch Size</code>
      are used. If the
      <code>Use Bulk API</code>
      option is selected, then only
      <code>Import Batch Size</code>
      is used. If the
      <code>Use Bulk API 2.0</code>
      option is selected, then neither batch size is used because Bulk API 2.0 handles batch size automatically.
      <p>
        For more information about working with Bulk API batches, see
        <a href="https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_planning_guidelines.htm">General Guidelines for Data Loads</a>
        in the Bulk API 2.0 and Bulk API Developer Guide.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>Insert null values</code>
    </td>
    <td>
      Select this option to insert blank mapped values as
      <code>null</code>
      values during data operations. When you’re updating records, this option instructs Data Loader to overwrite existing data in mapped fields.
      <p>
        This option isn’t available if either the
        <code>Use Bulk API</code>
        or the
        <code>Use Bulk Api 2.0</code>
        option is selected. Empty field values are ignored when you update records using either API. To set a field value to
        <code>null</code>
        when either API option is selected, use a field value of
        <code>#N/A</code>
        in the import CSV file.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>Assignment rule</code>
    </td>
    <td>
      Specify the ID of the assignment rule to use for inserts, updates, and upserts. This option applies to inserts, updates, and upserts on cases and leads. The assignment rule overrides
      <code>Owner</code>
      values in your CSV file.
    </td>
  </tr>
  <tr>
    <td>
      <code>Server host</code>
    </td>
    <td>
      Enter the URL of the Salesforce server with which you want to communicate. For example, if you’re loading data into a sandbox, change the URL to
      https://MyDomainName--SandboxName.sandbox.my.salesforce.com
      .
    </td>
  </tr>
  <tr>
    <td>
      <code>Reset URL on Login</code>
    </td>
    <td>
      By default, Salesforce resets the URL after login to the one specified in
      <code>Server host</code>
      . To turn off this automatic reset, disable this option.
    </td>
  </tr>
  <tr>
    <td>
      <code>Compression</code>
    </td>
    <td>
      Compression enhances the performance of Data Loader and is turned on by default. Disabling compression is helpful when debugging the underlying SOAP messages. To turn off compression, enable this option.
    </td>
  </tr>
  <tr>
    <td>
      <code>Timeout</code>
    </td>
    <td>
      Specify how many seconds Data Loader waits to receive a response back from the server before returning an error for the request.
    </td>
  </tr>
  <tr>
    <td>
      <code>Export Batch Size</code>
    </td>
    <td>
      For a single SOAP export or SOAP query operation (if the
      <code>Use SOAP API</code>
      option is selected), records are returned from Salesforce in batches of this size. Larger values can improve performance but use more memory on the client.
      <p>
        The default is 500; the minimum is 200, and the maximum is 2,000. There’s no guarantee that the requested batch size requested is the actual batch size; changes are sometimes made to maximize performance.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>Generate status files for exports</code>
    </td>
    <td>
      Select this option to generate success and error files when exporting data.
    </td>
  </tr>
  <tr>
    <td>
      <code>Read all CSVs with UTF-8 encoding</code>
    </td>
    <td>
      Select this option to force files to open in UTF-8 encoding, even if they were saved in a different format.
    </td>
  </tr>
  <tr>
    <td>
      <code>Write all CSVs with UTF-8 encoding</code>
    </td>
    <td>
      Select this option to force files to be written in UTF-8 encoding.
    </td>
  </tr>
  <tr>
    <td>
      <code>Use European date format</code>
    </td>
    <td>
      Select this option to support the date formats
      <code>dd/MM/yyyy</code>
      and
      <code>dd/MM/yyyy HH:mm:ss</code>
      .
    </td>
  </tr>
  <tr>
    <td>
      <code>Allow field truncation</code>
    </td>
    <td>
      Select this option to truncate data in the following types of fields when loading that data into Salesforce: Email, Multi-select Picklist, Phone, Picklist, Text, and Text (Encrypted).
      <p>
        In Data Loader versions 14.0 and earlier, Data Loader truncates values for fields of those types if they’re too large. In Data Loader version 15.0 and later, the load operation fails if a value is specified that is too large.
      </p>
      <p>
        Selecting this option allows you to specify that the previous behavior, truncation, be used instead of the new behavior in Data Loader versions 15.0 and later. This option is selected by default and has no effect in versions 14.0 and earlier.
      </p>
      <p>
        This option isn’t available if either the
        <code>Use Bulk API</code>
        or the
        <code>Use Bulk Api 2.0</code>
        option is selected. In that case, the load operation fails for the row if a value is specified that is too large for the field.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>Allow comma as a CSV delimiter</code>
    </td>
    <td>
      Select this option if your CSV file uses commas to delimit records.
    </td>
  </tr>
  <tr>
    <td>
      <code>Allow tab as a CSV delimiter</code>
    </td>
    <td>
      Select this option if your CSV file uses tab characters to delimit records.
    </td>
  </tr>
  <tr>
    <td>
      <code>Allow other characters as CSV delimiters</code>
    </td>
    <td>
      Select this option if your CSV file uses a character other than a comma or tab to delimit records.
    </td>
  </tr>
  <tr>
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
      <code>Use Bulk API</code>
    </td>
    <td>
      Select this option to use Bulk API to insert, update, upsert, delete, and hard-delete records. Bulk API is optimized to load or delete many records asynchronously. It’s faster than the default SOAP-based API due to parallel processing and fewer network round-trips.
      <p>
        You can hard delete records when you configure Data Loader to
        <code>Use Bulk API</code>
        . Keep in mind that hard-deleted records are immediately deleted and can’t be recovered from the Recycle Bin.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>Enable serial mode for Bulk API</code>
    </td>
    <td>
      If
      <code>Use Bulk API</code>
      is selected, you can use serial processing instead of parallel processing. Processing in parallel can cause database contention. When contention is severe, the load can fail. Serial mode processes batches one at a time, and can be a solution to database contention (locking). However, it can increase the processing time for a load.
      <p>
        This option is only available if the
        <code>Use Bulk API</code>
        option is selected.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>Upload Bulk API Batch as Zip File</code>
    </td>
    <td>
      If
      <code>Use Bulk API</code>
      is selected, you can use Bulk API to upload zip files containing binary attachments, such as Attachment records or Salesforce CRM Content.
    </td>
  </tr>
  <tr>
    <td>
      <code>Use Bulk API 2.0</code>
    </td>
    <td>
      Select this option to use Bulk API 2.0 to insert, update, upsert, delete, and hard-delete records. Bulk API 2.0 is optimized to load or delete many records asynchronously. It’s faster than the default SOAP-based API due to parallel processing and fewer network round-trips. Supports all OAuth 2.0 flows supported by other Salesforce REST APIs. Bulk API 2.0's design is more consistent and better integrated with other Salesforce APIs. Bulk API 2.0 also has the advantage of future innovation.
      <p>
        You can hard-delete records when you configure Data Loader to
        <code>Use Bulk API 2.0</code>
        . Keep in mind that hard-deleted records are immediately deleted and can’t be recovered from the Recycle Bin.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>Time Zone</code>
    </td>
    <td>
      Select this option to specify a default time zone.
      <p>
        If a date value doesn’t include a time zone, this value is used.Valid values are any time zone identifier that can be passed to the Java
        <a href="http://download.oracle.com/javase/6/docs/api/java/util/TimeZone.html#getTimeZone(java.lang.String)"> <code>getTimeZone(java.lang.String)</code></a>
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
    </td>
  </tr>
  <tr>
    <td>
      <code>Proxy host</code>
    </td>
    <td>
      The host name of the proxy server, if applicable.
    </td>
  </tr>
  <tr>
    <td>
      <code>Proxy port</code>
    </td>
    <td>
      The proxy server port.
    </td>
  </tr>
  <tr>
    <td>
      <code>Proxy username</code>
    </td>
    <td>
      The username for proxy server authentication.
    </td>
  </tr>
  <tr>
    <td>
      <code>Proxy password</code>
    </td>
    <td>
      The password for proxy server authentication.
    </td>
  </tr>
  <tr>
    <td>
      <code>Proxy NTLM domain</code>
    </td>
    <td>
      The name of the Windows domain used for NTLM authentication.
    </td>
  </tr>
  <tr>
    <td>
      <code>Start at row</code>
    </td>
    <td>
      If your last operation failed, you can use this setting to begin where the last successful operation finished.
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

4.  Click **OK** to save your settings.


## Next Steps

Data Loader settings are saved in the properties.csv file. To find the path to the settings file, select **Settings** from the **Settings** menu, then click **Help** in the upper right of the Settings window. The path to the settings file is shown at the bottom of the Help window. Click the file name to view its contents.

