---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6648e6526e739a2b92b56afa2448cd2591174f3806e71cfe67aa7a76de692d7c
title: Distributed Marketing Activity Log Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_dm_activity_log_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_dm_activity_log_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed7c7a600b8a8b8d6b2ef5a00c647acdd73e05976cf99b461a6c5a5eaacbcfd2
description: Distributed Marketing for Marketing Cloud Engagement uses these tracking objects.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Distributed Marketing Activity Log Objects

Distributed Marketing for Marketing Cloud Engagement uses these tracking objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34892e38">Field or Object Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34892e41">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Activity Send Type </strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">The type of activity for this send, either Email or SMS.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Approver</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">The user that approved the Distributed Marketing send.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Bulk Send Job</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the Bulk Send job if this activity was triggered by a bulk send job.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Bulk Send Job ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the bulk send job, saved in the event the Bulk Send Job lookup is
              deleted.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Campaign</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the campaign if the activity is related to a campaign sending flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Campaign ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the campaign, saved in the event the campaign lookup is deleted.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Campaign Linked Journey</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the linked journey if this activity is related to a campaign-linked
              journey.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Campaign Linked Journey ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the campaign linked journey Journey ID, saved in the event the Campaign Linked
              Journey ID lookup is deleted.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Campaign Member ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the campaign member if sent via a campaign sending flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Case</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the case object if this activity is related to a quick send from
              Case.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Case ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the Case record saved in the event the Case lookup is deleted.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>DM Activity Log</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Contains metadata for sends through DM for selected sending flows. A single record is
              created for each email and member on any injection into a Marketing Cloud Engagement
              journey. You can report on this object and create visualizations in the form of dashboards
              and reports. The metadata included provides information about the send type, recipient,
              sender, and activity (email). See individual field descriptions or Distributed Marketing
              Salesforce Help for more information.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>DM Action ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Unique ID that is the same for an entire DM sending action. Can be used in reports to
              group DM sends by a sending action.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>DM Auto Send</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the DM auto send if this activity is related to a DM auto send.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>DM Auto Send ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the DM auto send, saved in the event the DM Auto Send lookup is deleted.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <p>
                <strong>DM Error</strong>
              </p>
              <p style="margin-bottom:0;">For future use.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Stores DM-specific error messages that occurred during or after injection.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>DM Scheduled Send</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the DM scheduled send if this activity is related to a scheduled sending
              flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>DM Scheduled Send ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the DM scheduled send, saved in the event the DM Scheduled Send, lookup is
              deleted.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>DM Submission</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the DM submission object if this activity is related to an approval sending
              flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>DM Submission ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the DM submission record saved in the event the DM submission lookup is
              deleted.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>DM Tracking ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Unique ID for this DM injection that is stored in the DM Entry Source DE. It can be
              used to tie back Marketing Cloud Engagement data to the DM Activity Logs.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Email ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the Marketing Cloud Engagement email activity.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Email Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Name of the Marketing Cloud Engagement email activity.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Email Subject Line</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">The email’s main subject line is stored here.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Has Injection Error</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity had errors while injecting into a journey. </td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <p>
                <strong>Has P13n Field Mappings</strong>
              </p>
              <p style="margin-bottom:0;">For future use.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity has DM P13n Field Mappings applied to it via Extending the Entry Source
              DE.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <p>
                <strong>Has Personalizations</strong>
              </p>
              <p style="margin-bottom:0;">For future use.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity has DM personalizations applied.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>IER Linking ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">For future use to link engagement data with IER records in the Marketing Cloud
              Engagement Connect package. </td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Initial Sender</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the user that initiated the DM Send for this activity (possibly doesn’t
              match with Send From User). </td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Injected Contact</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the contact that was injected into the journey. </td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Injected Lead</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the lead that was injected into the journey. </td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Is Approval</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity was sent through an Approvals flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Is Auto Send</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity was sent through an Auto Send flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Is Bulk Send</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity was sent through a Bulk Send flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Is Campaign Send</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity was sent through a Campaign sending flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Is Contact</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity was sent to a contact.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Is Lead</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity was sent to a lead.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Is List View Send</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity was sent through a List View Mass Action flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Is Person Account</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity was sent to a person account.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Is Quick Send</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity was sent through a Quick Send flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Is Scheduled</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity was scheduled. </td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Is Segmented Send</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">This activity was sent through a Segmented Send flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>MCDM Send Type</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">The type of Distributed Marketing send.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>MC Journey ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the Marketing Cloud Engagement journey.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>MC Journey Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Name of the Marketing Cloud Engagement journey.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>MC Journey Version</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Version number of the Marketing Cloud journey.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>MC Triggered Send ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the Marketing Cloud Engagement triggered send ID associated with this activity. </td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Member Email</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Email of the member that was injected into the journey.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Member Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Name of the member that was injected into the journey. </td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Member Phone</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Phone number of the member that was injected into the journey.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Member Phone Field Used</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">API Name of the phone number field used in this activity.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Opportunity</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the Opportunity object if this activity was related to a quick send from
              Opportunity.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Opportunity ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the Opportunity record saved in the event the Opportunity lookup is
              deleted.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Quick Send Message</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the Quick Send Message object if this activity was related to a quick send
              flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Quick Send Message ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the Quick Send Message record saved in the event the Quick Send Message lookup
              is deleted.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Send From Email</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Email of the Send From User (Running User or Record Owner).</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Send From Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Name of the Send From User (Running User or Record Owner).</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>Send From User</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Lookup to the user determined by the DM Send From User settings. This object can be
              the Running User or the Record Owner.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>SMS ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">ID of the Marketing Cloud Engagement SMS activity.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e38 ">
              <strong>SMS Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34892e41 ">Name of the Marketing Cloud Engagement SMS activity.</td>

          </tr>
        </tbody>
      </table>