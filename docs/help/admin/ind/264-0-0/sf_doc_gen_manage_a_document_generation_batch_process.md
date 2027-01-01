---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4164c4679047ba2fc386d360e5d149f72723eede162a9bc4e2aab6065bc312ce
title: Manage a Salesforce Document Generation Batch Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_doc_gen_manage_a_document_generation_batch_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_manage_a_document_generation_batch_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e7f7c7924f5305934a9c5397b23219b33541d8e980f4a5309e74572f7bbb878
description: You can run, pause, queue, dequeue, and delete a document generation batch process. You can continue adding document generation processes to a batch while it is In Progress or Queued. You can run only one batch at a time. If multiple batches are queued, they run sequentially. You can’t modify a batch after it reaches completed.
products:
  - Salesforce Doc Gen
release: "264"
---
# Manage a Salesforce Document Generation Batch Process

You can run, pause, queue, dequeue, and delete a document generation batch process. You can continue adding document generation processes to a batch while it is In Progress or Queued. You can run only one batch at a time. If multiple batches are queued, they run sequentially. You can’t modify a batch after it reaches completed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">REQUIRED EDITIONS</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, <strong class="uicontrol">Professional</strong>, and <strong class="uicontrol">Developer Editions</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">User Permissions Needed</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To run, pause, queue, dequeue, or delete a document generation batch
              process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>DocGen Designer </p>
              <p>OR</p>
              <p style="margin-bottom:0;">DocGen User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Omnistudio, in the Quick Find box, enter document batch process.
2. From the Document Generation Batch Processes list, locate and open the document batch process that you want to manage.
3. Select Run, Pause, or Cancel.
    
    Here's what each action does:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:10%">
              <col style="width:20%">
              <col style="width:30%">
              <col style="width:40%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10316e144">Action</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10316e147">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10316e150">Result</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10316e153">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e144 ">
                  <p style="margin-bottom:0;">Run</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e147 ">
                  <p>Starts the document generation batch process.</p>
                  <p>You can run only one
                    batch process at a time. </p>
                  <p style="margin-bottom:0;">Only one batch process can be in progress at a
                    time. To start another, the current batch must complete or be paused or
                    canceled. You can queue additional batches by setting their status to Queued.
                    When no batch is in progress, the system automatically picks up the next
                    queued batch based on the last modified date.</p>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e150 ">
                  <p>The batch process begins, triggering the individual document generation
                    processes associated with it.</p>
                  <p style="margin-bottom:0;">Consider an hourly document generation throughput limit of 1000 per hour and
                    a Batch Docgen Percent Limit Per Hour of 80% (0.8). If you have a batch
                    request of 1300 documents, the system processes 800 (80% of 1000) in the first
                    hour. The remaining 500 will be processed in the subsequent hour. This ensures
                    efficient document generation without overloading the system.</p>
                </td>

                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e153 ">
                  <p>When you click <strong class="uicontrol">Run</strong>:</p>
                  <ul>
                    <li>
                      <p>The status of the batch process changes to In Progress. The status of
                        each individual document generation process linked to the batch process
                        also changes to In Progress.</p>
                    </li>

                  </ul>
                  <p>When the batch process is completed:</p>
                  <ul>
                    <li>
                      <p>The status of the batch process changes to Completed. </p>
                    </li>

                    <li>
                      <p>The status of individual document generation processes that were successfully run within the batch changes to Success.</p>
                    </li>

                  </ul>
                  <p>If the execution is unsuccessful:</p>
                  <ul>
                    <li>
                      <p>If an individual document generation process within the batch fails, its status changes to Failed.</p>
                    </li>

                    <li>
                      <p>If the batch process fails, its status changes to Failed.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e144 ">
                  <p style="margin-bottom:0;">Pause</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e147 ">
                  <p style="margin-bottom:0;">Pauses the currently running batch process.</p>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e150 ">
                  <p style="margin-bottom:0;">Halts all associated individual document generation processes.</p>
                </td>

                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e153 ">
                  <p>When you click <strong class="uicontrol">Pause</strong>:</p>
                  <ul>
                    <li>
                      <p>The status of the batch process changes to Paused. </p>
                    </li>

                    <li>
                      <p>The status of each individual document generation process linked to the batch process also changes to Paused.</p>
                    </li>

                    <li>
                      <p>If you resume the process, the statuses change to In Progress. </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e144 ">
                  <p style="margin-bottom:0;">Cancel</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e147 ">
                  <p style="margin-bottom:0;">Terminates the currently running batch process.</p>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e150 ">
                  <p style="margin-bottom:0;">Stops all associated individual document generation processes.</p>
                </td>

                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e153 ">
                  <p>When you click <strong class="uicontrol">Cancel</strong>:</p>
                  <ul>
                    <li>
                      <p>The status of the batch process changes to Canceled.</p>
                    </li>

                    <li>
                      <p>The status of each individual document generation process linked to the batch process also changes to Canceled.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e144 ">Queue</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e147 ">
                  <p style="margin-bottom:0;">Marks a document generation batch as ready for processing by adding the
                    batch request to a processing queue.</p>
                  <p style="margin-bottom:0;">Use this action to move the batch to
                    the Queued state so the cron job can process it when no other batch is in
                    progress. The system automatically picks up the next queued batch based on the
                    last most modified date.</p>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e150 ">
                  <p style="margin-bottom:0;">The batch status changes from New to Queued.</p>
                  <p style="margin-bottom:0;">When the cron job finds
                    no batch in In Progress, it updates one Queued batch to In Progress and begins
                    document generation.</p>
                </td>

                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e153 ">
                  <p>When you click<strong> Queue:</strong></p>
                  <ul>
                    <li>
                      <p>The status of the batch process changes to Queued.</p>
                    </li>

                  </ul>
                  <p>When the cron job picks up the batch: </p>
                  <ul>
                    <li>
                      <p>The status of the batch process changes to In Progress. </p>
                    </li>

                  </ul>
                  <p style="margin-bottom:0;">When the batch is completed: </p>
                  <p style="margin-bottom:0;">The status of the batch process changes
                    to Completed. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e144 ">Dequeue</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e147 ">
                  <p>Removes a batch from a processing queue without canceling it.</p>
                  <p style="margin-bottom:0;">This action allows you to temporarily remove a batch from the queue without
                    permanently canceling it. Use this action if you need to change a batch that’s
                    already been queued.</p>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e150 ">
                  <p>The batch status changes from Queued back to New.</p>
                  <p style="margin-bottom:0;">You can edit the
                    batch and click <strong>Queue</strong> again when ready. This enables you to make
                    necessary updates and then re-queue the same batch again without having to
                    recreate it.</p>
                </td>

                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d10316e153 ">
                  <p>When you click Dequeue:</p>
                  <ul>
                    <li>
                      <p>The status of the batch process changes from Queued back to New. No
                        changes are made to cron job logic. This is a user-triggered action
                        only.</p>
                    </li>

                  </ul>
                  <p>When the cron job checks for batches:</p>
                  <ul>
                    <li>
                      <p>The batch is no longer in the queue and won’t be picked up for
                        processing.</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>