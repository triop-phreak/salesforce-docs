---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a433ff869ccd5fdc2a05e49fbf70a18b5180561a7635f4e9e96c0d7ec1447ced
title: Considerations for Working with Einstein Activity Capture for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_interaction_review_considerations_for_einstein_activity_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_review_considerations_for_einstein_activity_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9714d8411500eba561e85c3f7dae358128e450a59b26b023fc07ebacf13fdc9d
description: Keep in mind these considerations when using Einstein Activity Capture for Financial Services Cloud.
products:
  - Financial Services
release: "264"
---
# Considerations for Working with Einstein Activity Capture for Financial Services Cloud

Keep in mind these considerations when using Einstein Activity Capture for Financial Services Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Financial Services Cloud enabled.</td></tr></tbody></table>

## Setting Up Einstein Activity Capture for Financial Services Cloud

- If you’re already syncing events using Einstein Activity Capture, then before enabling Einstein Activity Capture for Financial Services Cloud in your Salesforce org, you must either:
    - Reset your Einstein Activity Capture configuration, enable Einstein Activity Capture for Financial Services Cloud, and then set up a new Einstein Activity Capture configuration for syncing interactions.
    - Turn off the Event setting in each active Einstein Activity Capture configuration, enable Einstein Activity Capture for Financial Services Cloud, and then turn on the Interaction setting for the configurations.
- To enable Einstein Activity Capture for Financial Services Cloud, from the Einstein Activity Capture settings page, turn off **Activity Metrics** and **Activity Dashboard**.

## Syncing Events as Interactions and Interaction Attendee

- Interactions are synced and records are created in Salesforce only when users have access to both Einstein Activity Capture and Financial Services Cloud licenses and permissions.
- Events organized by both internal Salesforce users and users external to Salesforce are synced as interactions.
- Interaction, Interaction Attendee, Interaction Participant, and Interaction Related Account records are created depending on the event organizer with the these similarities and differences:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34517e116">Record/Owner </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34517e118">Event Organizer is an Internal Salesforce User</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34517e120">Event Organizer is a User External to Salesforce</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Record/Owner" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e116 ">Interaction record</td>
                <td data-label="Event Organizer is an Internal Salesforce User" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e118 ">An Interaction record is created during an Interaction
                  sync.</td>
                <td data-label="Event Organizer is a User External to Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e120 ">An Interaction record is created during an Interaction
                  sync.</td>
              </tr>
              <tr class="">
                <td data-label="Record/Owner" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e116 ">Interaction owner</td>
                <td data-label="Event Organizer is an Internal Salesforce User" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e118 ">Salesforce user who set up the meeting</td>
                <td data-label="Event Organizer is a User External to Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e120 ">
                  <ul>
                    <li>The system promotes any one of the event attendees
                      who is a Salesforce user and has an associated
                      Einstein Activity Capture configuration as the owner
                      of the Interaction record. </li>
                    <li>The newly assigned owner’s connected calendar
                      applications are used to sync the event details into
                      Salesforce.</li>
                  </ul>
                  <p>What happens when the event attendee who was promoted as
                    the Interaction owner is removed from the meeting
                    invite?</p>
                  <ul>
                    <li>An event sync is reinitiated </li>
                    <li>A new Interaction record is created, and the system
                      promotes any of the other event attendees who is a
                      Salesforce user and has an associated Einstein
                      Activity Capture configuration as the owner of the
                      Interaction record.</li>
                    <li>The newly assigned owner’s connected calendar
                      applications are used to sync the event details into
                      Salesforce.</li>
                    <li>The old Interaction record is deleted.</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Record/Owner" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e116 ">Interaction Attendee records</td>
                <td data-label="Event Organizer is an Internal Salesforce User" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e118 ">Interaction Attendee records are created for all event
                  attendees who are internal Salesforce users.</td>
                <td data-label="Event Organizer is a User External to Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e120 ">Interaction Attendee records are created for all event
                  attendees who are internal Salesforce users.</td>
              </tr>
              <tr class="">
                <td data-label="Record/Owner" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e116 ">Interaction Participant records</td>
                <td data-label="Event Organizer is an Internal Salesforce User" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e118 ">If Create Interaction Participants Automatically is
                  enabled, Interaction Participant records are created
                  asynchronously for all the event attendees who are internal
                  Salesforce users except the owner user.</td>
                <td data-label="Event Organizer is a User External to Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e120 ">If Create Interaction Participants Automatically is
                  enabled, Interaction Participant records are created
                  asynchronously for all the event attendees who are internal
                  Salesforce users except the owner user.</td>
              </tr>
              <tr class="">
                <td data-label="Record/Owner" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e116 ">Interaction Related Account records</td>
                <td data-label="Event Organizer is an Internal Salesforce User" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e118 ">If Einstein Activity Capture for <span>Financial Services Cloud</span>
                  is enabled, Interaction Related Account records are created
                  asynchronously for all the invited Salesforce
                  contacts.</td>
                <td data-label="Event Organizer is a User External to Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d34517e120 ">If Einstein Activity Capture for <span>Financial Services Cloud</span>
                  is enabled, Interaction Related Account records are created
                  asynchronously for all the invited Salesforce
                  contacts.</td>
              </tr>
            </tbody>
          </table>
- Interaction participant and interaction related account records are created asynchronously post the Interaction sync. Therefore, after the Interaction sync, there may be a time lag before the interaction participant and interaction related account records are created.
- If the interaction participant and interaction related account records can’t be created, the interaction owner receives a notification. The interaction owner can click the notification to open the corresponding interaction record details page.
- Events synced with Einstein Activity Capture as interaction and interaction attendee records aren’t supported on the activity timeline.
- You can create an Einstein Activity Capture configuration to sync events or interactions but not both.
- Syncing recurring events as interactions isn’t supported. Event attachments don’t sync between Microsoft Exchange or Google and Salesforce.
- The Activity Metrics and Activity dashboards aren’t supported when syncing events as interactions in Salesforce.
- Syncing interactions is unidirectional. You can sync events only from connected email and calendar applications to Salesforce but not in the other direction.
- Because syncing is unidirectional, changes to synced records in Salesforce are overwritten the next time you sync those records with Einstein Activity Capture.

## General Considerations

- Before activating a configuration with interactions enabled, we recommend preparing interactions that you don’t want to sync to Salesforce. See [Preparing to Sync Interactions](https://help.salesforce.com/s/articleView?id=ind.fsc_eac_preparing_to_sync_interactions_with_einstein_activity_capture.htm&release=264.0.0&type=5 "If your Salesforce admin configured Einstein Activity Capture to sync interactions to Salesforce, make sure that it works the way you want.").
- By default, interactions are synced starting from the date that the user’s account is connected to Salesforce. To change this date, you can adjust the Filter by End Date when creating the configuration or later on the configuration’s Advanced Settings tab. When editing the value on an existing configuration, the new value doesn’t apply to users who already have an account connected.
- If interactions aren’t syncing for a specific user, try removing the user from the configuration and then adding the user again. If you’re using Microsoft Office 365 with an org-level or service account authentication method, you can test and reset the user.
- Synced interactions are available for Salesforce Reports.
- If there’s no contact mapping for an attendee record, only the attendee’s email is synced and displayed on the interaction record.
- To view the synced interaction attendee details, add the Interaction Attendee component to an Interaction record page layout.
- To view all accounts participating in the synced interactions on the related list, add the Interaction Related Account related list to an Interaction record page layout. When you remove an attendee from an interaction, the account details related to that attendee are also removed from the Interaction Related Account object.
- You can search synced interaction and interaction attendee records.
- The ownership of synced records is based on Compliant Data Sharing rules.
- When users manually create interaction records or sync interactions with Einstein Activity Capture, they can create duplicate records for the Interaction Related Account object with identical AccountId and InteractionId fields. To avoid duplicate records, see [Prevent Duplicate Interaction Related Account Records](https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summary_explore_accounts_associated_with_an_interactions.htm&type=5&language=en_US).

#### See Also

- [_Sales Productivity_: Einstein Activity Capture Considerations (can be outdated or unavailable during releae preview)](https://help.salesforce.com/s/articleView?id=sales.aac_setup_things_to_know.htm&type=5&language=en_US)
- [_Sales Productivity_: Enable and Configure Interaction Summaries](https://help.salesforce.com/s/articleView?id=sales.aac_setup_create_configuration.htm&type=5&language=en_US)
- [_Sales Productivity_:](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_config_interaction_summaries.htm&language=en_US)