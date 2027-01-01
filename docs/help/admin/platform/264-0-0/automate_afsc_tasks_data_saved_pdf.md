---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4247a7a8ba7352109a0b4fe44dbfc76d460af16a8115ecc721d72660d55cbc8f
title: Save Task Data as a PDF in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_tasks_data_saved_pdf.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_data_saved_pdf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10e15441179c0fbd990763143a994712413b7c3834495c3f4697122cff08f40a
description: Configure a task to save a copy of the submitted data as a PDF. Use the PDF to save the information, to share with form fillers, or to pass to downstream tasks.
products:
  - Cross Cloud
release: "264"
---
# Save Task Data as a PDF in Regrello

Configure a task to save a copy of the submitted data as a PDF. Use the PDF to save the information, to share with form fillers, or to pass to downstream tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d38444e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d38444e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table>

## How Task Data Is Saved to a PDF

When you turn on PDF generation for a task, Regrello creates a PDF of all fields and forms on the task when the task completes. The PDF shows in the task header, saves as a field that you can use in downstream tasks, and is sent via email if the task expires.

## When to Save Data to a PDF

Use this option to:

- Give form fillers a copy of their submission for their records
- Create auditable records of completed tasks
- Pass a snapshot of the submission to automations that store data in shared drives like Box or SharePoint

## Included Data

The PDF includes the task name, Assigned to, Assigned by, workflow name, Completed by, Completed on, provided fields, and requested fields. Task metadata, message, and audit history aren’t included.

If there are uploaded documents, the document name appears in the PDF, but not the file itself.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note You can't change the PDF format.

## How to Configure a Task to Save Data as a PDF

In the task's Advanced section, select **Save a copy of submitted data as a PDF**.

## How to Download the PDF

After a task completes, the **Download submission PDF** button shows in the task header after a short delay. To download the PDF, click **Download submission PDF**.