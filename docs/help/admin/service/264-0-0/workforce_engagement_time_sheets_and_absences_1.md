---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f710239e52e0e0cc37c1d316f129ad341d3b1634ab045453c554991132277311
title: Preparing for Time Sheets and Resource Absences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_time_sheets_and_absences_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_time_sheets_and_absences_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 352f75e0d04d2840f21f4a14eb44adde19ffbf420f47574aeeda26e7f21dd05a
description: Before your support reps use time sheets or specify resource absences, set up these features.
products:
  - Service Cloud
release: "264"
---
# Preparing for Time Sheets and Resource Absences

Before your support reps use time sheets or specify resource absences, set up these features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Workforce Engagement is scheduled for retirement. See [Workforce Engagement Retirement](https://help.salesforce.com/s/articleView?id=000395130&type=1&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156808e67">Configuration Step</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156808e70">Documentation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d156808e67 ">
              <p>1. Assign permission sets.</p>
              <p style="margin-bottom:0;">If you haven’t done so already, assign the Shift
                Scheduling Planner or Workforce Engagement Planner permission set to users who
                approve time sheets and absences. Assign the Shift Scheduling Agent or Workforce
                Engagement Agent permission set to users who submit time sheets and
                absences.</p>
            </td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d156808e70 ">
              <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&amp;type=5&amp;language=en_US" target="_blank">Manage
                Permission Set Assignments</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d156808e67 ">
              <p>2. Create service resources. </p>
              <p style="margin-bottom:0;">If you haven’t done so already, create a
                service resource for each support rep who submits time sheets and absences.
              </p>
            </td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d156808e70 ">
              <a href="https://help.salesforce.com/s/articleView?id=service.omnichannel_skills_based_routing_create_service_resources.htm&amp;type=5&amp;language=en_US" target="_blank">Create
                Service Resources for Agents</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d156808e67 ">
              <p>3. Add related lists to objects. </p>
              <p style="margin-bottom:0;">Add the Absences and Time Sheets related
                lists to the Service Resources object. Add the Time Sheet Entry related list to
                the Time Sheets object.</p>
            </td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d156808e70 ">
              <a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_related_list.htm&amp;type=5&amp;language=en_US" target="_blank">Add a
                Related List to an Object</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d156808e67 ">
              <p>4. Let support reps access their own Service Resource records.</p>
              <p style="margin-bottom:0;">If you haven’t
                done so already, create an Apex trigger that allows each support rep to view their
                own Service Resource record. This action lets the support rep access the Time
                Sheets and Resource Absences related lists where they can submit a new time sheet
                or time-off request.</p>
            </td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d156808e70 ">
              <a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_apex_trigger_shifts.htm&amp;type=5&amp;language=en_US" target="_blank">Allow
                Agents to See Their Assigned Shifts with an Apex Trigger</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d156808e67 ">
              <p>5. (Optional) If you require manual approval, add the Status field to resource
                absences. </p>
              <p style="margin-bottom:0;">Some companies have unlimited PTO where absences are submitted to
                advise management. Other companies require managerial approval for an
                absence.</p>
            </td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d156808e70 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d156808e67 ">
              <p>6. (Optional) Set up a Salesforce approval process for resource absences and
                time sheets. </p>
              <p style="margin-bottom:0;">This approval process alerts a team lead when a new absence or time
                sheet has been submitted by a support rep.</p>
            </td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d156808e70 ">
              <a href="https://help.salesforce.com/s/articleView?id=platform.what_are_approvals.htm&amp;type=5&amp;language=en_US" target="_blank">Approval
                Processes</a>
            </td>

          </tr>
        </tbody>
      </table>