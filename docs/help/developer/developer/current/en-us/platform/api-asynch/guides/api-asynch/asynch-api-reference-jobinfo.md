---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e7e629721558c9657ed55340ee5583d1f7af535f41cae3f1e9f615279594b48
title: JobInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/asynch-api-reference-jobinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-reference-jobinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1df2849bb590d7a858269605f50557a746f59390aa7a6a2749c6b326b7b506a5
products:
  - Salesforce Platform
---

# JobInfo

A job contains one or more batches of data for you to submit to Salesforce for processing. When a job is created, Salesforce sets the job state to `Open`.

You can create a job, get information about a job, close a job, or abort a job using the JobInfo resource.

## Fields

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
      Name
    </th>
    <th>
      Type
    </th>
    <th>
      Request
    </th>
    <th>
      Description
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      <code>apiVersion</code>
    </td>
    <td>
      string
    </td>
    <td>
      Read only. Don’t set for new job.
    </td>
    <td>
      The API version of the job set in the URI when the job was created. The earliest supported version is 17.0.
    </td>
  </tr>
  <tr>
    <td>
      <code>apexProcessingTime</code>
    </td>
    <td>
      long
    </td>
    <td>
      Don’t specify for new job.
    </td>
    <td>
      The number of milliseconds taken to process triggers and other processes related to the job data. This number is the sum of the equivalent times in all batches in the job. This doesn't include the time used for processing asynchronous and batch Apex operations. If there are no triggers, the value is
      <code>0</code>
      . See also
      <code>apiActiveProcessingTime</code>
      and
      <code>totalProcessingTime</code>
      .
      <p>
        This field is available in API version 19.0 and later.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>apiActiveProcessingTime</code>
    </td>
    <td>
      long
    </td>
    <td>
      Don’t specify for new job.
    </td>
    <td>
      The number of milliseconds taken to actively process the job. It includes
      <code>apexProcessingTime</code>
      , but doesn't include the time the job waited in the queue to be processed or the time required for serialization and deserialization. This is the sum of the equivalent times in all batches in the job. See also
      <code>apexProcessingTime</code>
      and
      <code>totalProcessingTime</code>
      .
      <p>
        This field is available in API version 19.0 and later.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>assignmentRuleId</code>
    </td>
    <td>
      string
    </td>
    <td>
      Can't update after creation.
    </td>
    <td>
      The ID of a specific assignment rule to run for a case or a lead. The assignment rule can be active or inactive. The ID can be retrieved by using the SOAP-based SOAP API to query the
      <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assignmentrule.htm">AssignmentRule</a>
      object.
    </td>
  </tr>
  <tr>
    <td>
      <code>concurrencyMode</code>
    </td>
    <td>
      ConcurrencyModeEnum
    </td>
    <td>
       
    </td>
    <td>
      The concurrency mode for the job. The valid values are:
      <ul>
        <li>
          <p>
            <code>Parallel</code>
            : Process batches in
            <code>Parallel</code>
            mode. Default value. Batches from the same job, and from other jobs submitted with parallel mode, are processed simultaneously. Parallel processing, though, has the potential to cause lock contention on records. When record locking is severe, the job can fail. Any failed records must be resubmitted.
          </p>
        </li>
        <li>
          <p>
            <code>Serial</code>
            : Process batches in
            <code>Serial</code>
            mode. If parallel mode results in too many failed records or failed jobs, submit the job with
            <code>Serial</code>
            concurrency mode. In this mode, batches from the job and batches from other serial mode jobs are processed one at a time. However,
            <code>Serial</code>
            mode can significantly increase the processing time.
          </p>
        </li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <code>contentType</code>
    </td>
    <td>
      ContentType
    </td>
    <td>
       
    </td>
    <td>
      The content type for the job. The valid values are:
      <ul>
        <li>
          <p>
            <code>CSV</code>
            —data in CSV format (default and only supported content type for Bulk V2 type jobs)
          </p>
        </li>
        <li>
          <p>
            <code>JSON</code>
            —data in JSON format
          </p>
        </li>
        <li>
          <p>
            <code>XML</code>
            —data in XML format (default option for Bulk V1 type jobs)
          </p>
        </li>
        <li>
          <p>
            <code>ZIP_CSV</code>
            —data in CSV format in a zip file containing binary attachments
          </p>
        </li>
        <li>
          <p>
            <code>ZIP_JSON</code>
            —data in JSON format in a zip file containing binary attachments
          </p>
        </li>
        <li>
          <p>
            <code>ZIP_XML</code>
            —data in XML format in a zip file containing binary attachments
          </p>
        </li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <code>createdById</code>
    </td>
    <td>
      string
    </td>
    <td>
      System field
    </td>
    <td>
      The ID of the user who created this job. All batches must be created by this same user.
    </td>
  </tr>
  <tr>
    <td>
      <code>createdDate</code>
    </td>
    <td>
      dateTime
    </td>
    <td>
      System field
    </td>
    <td>
      The date and time in the UTC time zone when the job was created.
    </td>
  </tr>
  <tr>
    <td>
      <code>externalIdFieldName</code>
    </td>
    <td>
      string
    </td>
    <td>
      Required with upsert
    </td>
    <td>
      The name of the external ID field for an
      <code>upsert()</code>
      .
    </td>
  </tr>
  <tr>
    <td>
      <code>id</code>
    </td>
    <td>
      string
    </td>
    <td>
      Don’t specify for new job.
    </td>
    <td>
      Unique ID for this job.
      <p>
        All GET operations return this value in results.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>numberBatchesCompleted</code>
    </td>
    <td>
      int
    </td>
    <td>
      Don’t specify for new job.
    </td>
    <td>
      The number of batches that have been completed for this job.
    </td>
  </tr>
  <tr>
    <td>
      <code>numberBatchesQueued</code>
    </td>
    <td>
      int
    </td>
    <td>
      Don’t specify for new job.
    </td>
    <td>
      The number of batches queued for this job.
    </td>
  </tr>
  <tr>
    <td>
      <code>numberBatchesFailed</code>
    </td>
    <td>
      int
    </td>
    <td>
      Don’t specify for new job.
    </td>
    <td>
      The number of batches that have failed for this job.
    </td>
  </tr>
  <tr>
    <td>
      <code>numberBatchesInProgress</code>
    </td>
    <td>
      int
    </td>
    <td>
      Don’t specify for new job.
    </td>
    <td>
      The number of batches that are in progress for this job.
    </td>
  </tr>
  <tr>
    <td>
      <code>numberBatchesTotal</code>
    </td>
    <td>
      int
    </td>
    <td>
      Don’t specify for new job.
    </td>
    <td>
      The number of total batches currently in the job. This value increases as more batches are added to the job. When the job
      <code>state</code>
      is
      <code>Closed</code>
      , <code>Completed</code>,
      or
      <code>Failed</code>
      , this number represents the final total.
      <p>
        The job is complete when
        <code>numberBatchesTotal</code>
        equals the sum of
        <code>numberBatchesCompleted</code>
        and
        <code>numberBatchesFailed</code>
        .
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>numberRecordsFailed</code>
    </td>
    <td>
      long
    </td>
    <td>
      Don’t specify for new job.
    </td>
    <td>
      The number of records that weren’t processed successfully in this job.
      <p>
        This field is available in API version 19.0 and later.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>numberRecordsProcessed</code>
    </td>
    <td>
      long
    </td>
    <td>
      Don’t specify for new job.
    </td>
    <td>
      The number of records already processed. This number increases as more batches are processed.
    </td>
  </tr>
  <tr>
    <td>
      <code>numberRetries</code>
    </td>
    <td>
      int
    </td>
    <td>
       
    </td>
    <td>
      The number of times that Salesforce attempted to save the results of an operation. The repeated attempts are due to a problem, such as a lock contention.
    </td>
  </tr>
  <tr>
    <td>
      <code>object</code>
    </td>
    <td>
      string
    </td>
    <td>
      Required
    </td>
    <td>
      The object type for the data being processed. All data in a job must be of a single object type.
    </td>
  </tr>
  <tr>
    <td>
      <code>operation</code>
    </td>
    <td>
      <code>OperationEnum</code>
    </td>
    <td>
      Required
    </td>
    <td>
      The processing operation for all the batches in the job. The valid values are:
      <ul>
        <li>
          <p>
            <code>delete</code>
          </p>
        </li>
        <li>
          <p>
            <code>hardDelete</code>
          </p>
        </li>
        <li>
          <p>
            <code>insert</code>
          </p>
        </li>
        <li>
          <p>
            <code>query</code>
          </p>
        </li>
        <li>
          <p>
            <code>queryAll</code>
          </p>
        </li>
        <li>
          <p>
            <code>update</code>
          </p>
        </li>
        <li>
          <p>
            <code>upsert</code>
          </p>
        </li>
      </ul>
      <p>
        <strong>Warning</strong>
        : The operation value must match that shown here. For example, you get an error if you use
        <code>INSERT</code>
        instead of
        <code>insert</code>
      </p>
      <p>
        To ensure referential integrity, the delete operation supports cascading deletions. If you delete a parent record, you delete its children automatically, as long as each child record can be deleted. For example, if you delete a Case record, the Bulk API automatically deletes any child records, such as CaseComment, CaseHistory, and CaseSolution records associated with that case. However, if a CaseComment isn’t deletable or is being used, then the delete operation on the parent Case record fails.
      </p>
      <p>
        <strong>Warning</strong>
        : When the
        <code>hardDelete</code>
        value is specified, the deleted records aren't stored in the Recycle Bin. Instead, they become immediately eligible for deletion. The permission for this operation, “Bulk API Hard Delete,” is disabled by default and must be enabled by an administrator. A Salesforce user license is required for hard delete.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>state</code>
    </td>
    <td>
      <code>JobStateEnum</code>
    </td>
    <td>
      Required if creating, closing, or aborting a job.
    </td>
    <td>
      The current state of processing for the job:
      <ul>
        <li>
          <p>
            <code>Open</code>
            : The job has been created, and data can be added to the job.
          </p>
        </li>
        <li>
          <p>
            <code>Closed</code>
            : No new data can be added to this job. Data associated with the job may be processed after a job is closed. You can’t edit or save a closed job.
          </p>
        </li>
        <li>
          <p>
            <code>Aborted</code>
            : The job has been aborted. You can abort a job if you created it or if you’ve the “Manage Data Integrations” permission.
          </p>
        </li>
        <li>
          <p>
            <code>Failed</code>
            : The job has failed. Batches that were successfully processed can't be rolled back. The BatchInfoList contains a list of all batches for the job. From the results of BatchInfoList, results can be retrieved for completed batches. The results indicate which records have been processed. The
            <code>numberRecordsFailed</code>
            field contains the number of records that weren’t processed successfully.
          </p>
        </li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <code>systemModstamp</code>
    </td>
    <td>
      dateTime
    </td>
    <td>
      System field
    </td>
    <td>
      Date and time in the UTC time zone when the job finished.
    </td>
  </tr>
  <tr>
    <td>
      <code>totalProcessingTime</code>
    </td>
    <td>
      long
    </td>
    <td>
      Don’t specify for new job.
    </td>
    <td>
      The number of milliseconds taken to process the job. This number is the sum of the total processing times for all batches in the job. See also
      <code>apexProcessingTime</code>
      and
      <code>apiActiveProcessingTime</code>
      .
      <p>
        This field is available in API version 19.0 and later.
      </p>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

**See Also**

- [Quick Start: Bulk API](https://developer.salesforce.com/docs/platform/api-asynch/guide/jobs/asynch-api-jobs-intro.md)
- [Quick Start: Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/guide/quickstart/asynch-api-quickstart.md)
- [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/)
