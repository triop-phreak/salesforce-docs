---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edc870d3ba8d38f660b13cd507e6e1a200935e8cabd99e4d0164fca6580c93ea
title: Activity Type Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_activity_type_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_activity_type_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b690df3fe3e61116634d0f924206515738b5479166b9a3b44689e4a219094058
description: This table identifies and explains Activity Type messages displayed on the Contacts page in Journey Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Activity Type Reference

This table identifies and explains Activity Type messages displayed on the Contacts page in Journey Builder.

Use Activity Type with the value shown in the Status column to understand exactly where a contact is at a given moment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note The Join activity isn’t shown as an Activity Type. Instead, when a Join activity sends a contact from one path to another, the next activity in that path is shown. Check the journey to see a contact's path after a Join activity and confirm the contact's route.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15887e44">Activity Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15887e47">Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e44 ">EMAIL</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e47 ">
              <p>The contact reached an Email activity.</p>
              <p style="margin-bottom:0;">The contact receives an email unless goal criteria was met at this step.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e44 ">WaitActivity</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e47 ">
              <p>The contact is in or has left a wait period.</p>
              <p>The value shown in the Status column indicates whether the contact is in a wait period,
                or has recently left a wait period.</p>
              <ul>
                <li>When the Status value is Waiting, the contact is in a wait period.</li>

                <li>When the Status value is Complete, the wait period expired. The contact continued to
                  the next activity.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e44 ">CONTACTDECISION</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e47 ">
              <p>The contact reaches a decision split and is sent down one of two or more paths depending
                on the activity's settings.</p>
              <p style="margin-bottom:0;">Look for the next activity this contact reaches to find out which path the contact took.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e44 ">StartInteractionActivity</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e47 ">The journey detected the event and started. </td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e44 ">Trigger</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e47 ">The journey is evaluating contacts to see whether they meet filter criteria. </td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e44 ">undefined</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e47 ">
              <p>This type isn’t an activity. This message shows when the contact isn’t in the journey
                yet.</p>
              <p style="margin-bottom:0;">The value shown in the Status column shows the state of the journey.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e44 ">StopInteractionActivity</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e47 ">The contact exited the journey. Check the status column to see if this contact met
              goal criteria before reaching the exit. </td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e44 ">RANDOMSPLIT</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e47 ">The contact was sent down one of two or more paths at random based on this activity's
              specific configuration. </td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e44 ">REST</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e47 ">This type is an activity that was built via REST API. The person who created this
              activity added the Activity Name. </td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e44 ">Other</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e47 ">
              <p style="margin-bottom:0;">This type is for behind the scenes validation or compliance activities-such as contact
                status checks, contact exit checks, and entry mode settings. These activities determine if
                the contact continues through the journey.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e44 ">DATAEXTENSIONUPDATE</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e47 ">
              <p>The contact reached an Update Contact activity.</p>
              <p style="margin-bottom:0;">Check the activity's specific configuration to determine how this contact's data was
                modified.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e44 ">GoalCriteriaActivity</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d15887e47 ">
              <p>The journey is evaluating the contact against the journey's goal criteria. Journey
                Builder checks goal criteria for every contact before sending them to the subsequent
                activity.</p>
              <p style="margin-bottom:0;">When a contact meets goal criteria, and goal criteria has been set as exit criteria, the
                contact exits the journey. Check the Status column for specific information.</p>
            </td>

          </tr>
        </tbody>
      </table>