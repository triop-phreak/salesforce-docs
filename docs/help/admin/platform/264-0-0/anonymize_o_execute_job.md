---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10f2da60ae95a421f22cc4be22b811d877d45d7beece8d69771b662bf61a78ba
title: Define and Execute Anonymize Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/anonymize_o_execute_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.anonymize_o_execute_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d947250dbcb0b28767cc0c46e7bd2d6ae38403274bbca7ba236d88c1325accd
description: After your anonymize templates are created and configured with the ‌objects and fields, you can proceed to execute anonymize jobs. The Anonymize application enables you to select the service data to be anonymized. The service data to be anonymized can be retrieved either from the live service or from service backups.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Define and Execute Anonymize Jobs

After your anonymize templates are created and configured with the ‌objects and fields, you can proceed to execute anonymize jobs. The Anonymize application enables you to select the service data to be anonymized. The service data to be anonymized can be retrieved either from the live service or from service backups.

1. In the Templates tab of the Anonymize tab, scroll through the page and find the anonymize template that you want to use for the anonymize job.
2. In the anonymize template tile, click the three dots and select Anonymize. The \[template name\] window opens.
    
    You can also open the \[template name\] window by selecting the anonymize template that you want to use the Templates tab in the Anonymize tab. When the selected anonymize template is displayed in the My Templates page, click Anonymize in the upper right corner of the page. The \[template name\] window opens.
3. From the Anonymize Service field's drop-down list, select the service you want to anonymize.
4. In the Fetch Service Data From field, define the source from which to retrieve the service data.
    
    Live is the field's default entry. Retrieve realtime data that exists in the live source of the service that you selected to anonymize.
5. When the selected Anonymize Service has backups from the past 6 months, the Fetch Service Data From field provides these options:
    
    - Live: Always the first, listed option.
    - Recent backups: The Recent Backups section lists all backups from the past 6 months that exist for the selected Anonymize Service. You can select any one of these backups from which to retrieve the service data. Backups are listed in descending chronological order (newest to oldest) by their processing start date/time. If a label is defined for a backup (a best practice), it displays alongside the backup's start date/time. Backups must contain all the object(s) and field(s) defined in the anonymize template.
    
    For very large sandboxes, to reduce API calls, and/or to reduce data retrieval time, it is recommended to select a recent backup from which to retrieve the service data to be anonymized, rather than retrieving realtime data from the live source.
    
    The recent backups option isn't available for block storage, where customer backups that are stored on hard drives.
6. In the Automations section, you can select Salesforce automations that you want to disable.
    
    Anonymize processing may take longer when disabling all Validation Rules, Workflows, Triggers and Processes.
7. In the pane listing the automation groups, click the arrow of an automation group to open that group and display its list of automations. You can open multiple groups to display their automations. Use either the search field or the Show field dropdown to filter to find the automations you want to disable. The number of automations that are selected to disable is displayed. The number of unavailable automations also displays. You can't select automations that can't be externally disabled and that can only be manually disabled in the sandbox.
8. Click Anonymize.
    
    If you selected a recent backup to be the source of the service data to retrieve/anonymize and that backup is missing objects that are defined in the anonymize template, the anonymize job doesn't start. The UI shows an error message that says why the backup you chose can’t be used for the anonymize job. The message lists all the objects that are missing from the backup you chose.
    
    If you select either Live or a valid, recent backup, the anonymize processing starts. The Activities tab opens and lists an entry for the anonymize job being processed. During processing, the anonymize job entry in the Activities tab displays the current object, and the number of records for that object. Also, you can view the total number of retrieved records to be anonymized.

When an anonymize job’s processing finishes, these reports about the job are available:

- Anonymization Report: This report provides detailed information about the anonymization job - both the records anonymized and any failures. You can download a CSV file of the log.
- ‌ Automations Report: This report is only prepared if you selected, in the \[template name\] window, to disable Salesforce automations during the anonymize job. The report provides details about disabled, and reenabled Salesforce automations.

## Abort an Anonymize Job that’s Being Processed

You can abort an anonymize job that is being processed.

You can also abort an anonymize job during the update of the destination service \[the synchronizing processing step\], however, doing so is not recommended because the Anonymize application won't know what data, if any, was successfully updated before aborting the job.

1. To abort an anonymize job, n the Activities tab, on the right side of the progress bar of an anonymize job entry, click the (enabled) X to abort that anonymize job being processed.
2. To abort an anonymize job during the update of the destination service \[the synchronizing processing step\]:
    1. Access the Salesforce Setup interface of the destination <service>.
    2. Open the Setup Home tab.
    3. In the Quick Find field, search for the term Bulk Data Load Jobs.
    4. In the In Progress table, look for Bulk Data Load jobs that meet the criteria:
        
        The job was submitted by the authenticated user.
        
        The job's operation (update) matches with the object mentioned beneath the progress bar of the anonymize job entry in the Activities tab.
        
        In the Action column, click **Abort** for any Bulk Data Load jobs meeting the criteria.

## Understanding Anonymize Job Summaries in the Activities Tab

The Activities tab lists an information entry for each anonymize job. The entries summarize either an anonymize job that is currently being processed or a completed anonymize job.

### Job Summary Information

![Activities tab with anonymize jobs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/anonymize_o_activities_tab.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:12.594458438287154%">
              <col style="width:20.277078085642316%">
              <col style="width:67.12846347607052%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d95534e252">#</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d95534e255">Label</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d95534e258">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="#" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d95534e252 ">(1)</td>

                <td data-label="Label" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d95534e255 ">ID</td>

                <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d95534e258 ">ID of the anonymize job, and the date and time the job processing
                  started.</td>

              </tr>
              <tr class="">
                <td data-label="#" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e252 ">(2)</td>

                <td data-label="Label" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e255 ">Anonymized Service</td>

                <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e258 ">
                  <p>1st line: The name of the service whose data either is being or was anonymized by
                    the job.</p>
                  <p style="margin-bottom:0;">2nd line: The source of the service data, meaning the data was retrieved from
                    either Live or a specific Backup: &lt;date&gt;, &lt;time&gt;.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="#" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e252 ">(3)</td>

                <td data-label="Label" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e255 ">Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e258 ">Name of the anonymization template that was used for the job</td>

              </tr>
              <tr class="">
                <td data-label="#" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e252 ">(4)</td>

                <td data-label="Label" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e255 ">Status</td>

                <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e258 ">
                  <ul>
                    <li>Progress bar - a progress bar displays while an anonymize job is currently
                      processing. The progress bar annotates both the percent of processing completed
                      and the current processing step. The job's processing steps are subsequently
                      listed in the Anonymization Report.</li>

                    <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/anonymize_sucess.png" alt="Success"></span>Completed Successfully - all records were successfully anonymized.</li>

                    <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/anonymize_o_i_abort.png" alt="Aborted"></span>Aborted - anonymize processing aborted.</li>

                    <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/anonymize_o_i_complete_w_errors.png" alt="Completed with errors"></span>Completed with Errors - the anonymize job completed, but processing
                      failed to insert (or delete when using the Clean and insert seeding method) some
                      of the records.</li>

                    <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/anonymize_o_i_fail.png" alt="Failed"></span>Failed - the anonymization failed due to error(s).</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="#" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e252 ">(5)</td>

                <td data-label="Label" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e255 ">Duration</td>

                <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e258 ">Amount of time to process the job to conclusion.</td>

              </tr>
              <tr class="">
                <td data-label="#" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e252 ">(6)</td>

                <td data-label="Label" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e255 ">Success</td>

                <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e258 ">Number of records successfully anonymized in the service selected to be
                  anonymized.</td>

              </tr>
              <tr class="">
                <td data-label="#" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e252 ">(7)</td>

                <td data-label="Label" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e255 ">Errors</td>

                <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e258 ">Number of records that failed to be anonymized in the service selected to be
                  anonymized.</td>

              </tr>
              <tr class="">
                <td data-label="#" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e252 ">(8)</td>

                <td data-label="Label" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e255 ">Actions</td>

                <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95534e258 ">
                  <p>Click <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/anonymize_o_i_anonymization_report.png" alt="Anonymization report"></span> to view ‌the Anonymization report.</p>
                  <p style="margin-bottom:0;">Click <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/anonymize_o_i_automation_report.png" alt="Automation Report"></span> to view ‌the Automations report.</p>
                </td>

              </tr>
            </tbody>
          </table>