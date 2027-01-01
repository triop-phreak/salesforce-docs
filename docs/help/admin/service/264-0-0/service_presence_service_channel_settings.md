---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72299ade979e772a628dde08e59cd559532b80ed93c82c50995fd8645e88e1c4
title: Service Channel Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_presence_service_channel_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_presence_service_channel_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a87d2c7facd8f2874299d7474218badc1c163f98cc847e8614df0ea9376ebf9d
description: Customize your service channel settings to define how your organization receives work from sources such as chat, email, and social channels.
products:
  - Service Cloud
release: "264"
---
# Service Channel Settings

Customize your service channel settings to define how your organization receives work from sources such as chat, email, and social channels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50.495049504950494%">
          <col style="width:49.504950495049506%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182968e57">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182968e60">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Service Channel Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">
              <p>Names the service channel.</p>
              <p style="margin-bottom:0;">This service channel name, or a version of it,
                automatically becomes the <samp class="parmname">API Name</samp>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Developer Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">Sets the API name for the service channel.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Salesforce Object</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">The type of Salesforce standard or custom object that’s associated with this
              service channel. For example, if you have a service channel for Web cases set the
              <samp class="parmname">Related Object Type</samp> to <var>Case</var>. For a
              complete list of objects that service channels support, see <a href="https://help.salesforce.com/s/articleView?id=service.service_presence_supported_objects.htm&amp;release=264.0.0&amp;type=5" title="Omni-Channel turbocharges your service reps’ productivity by assigning records to them in real time. But which objects and records does Omni-Channel support?">Supported Objects for Omni-Channel</a>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Custom Console Footer Component</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">(Optional) Opens the specified custom console footer component when a service
              rep accepts a work item request. For example, open a marketing campaign widget when
              a service rep accepts a lead.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Minimize the Omni-Channel widget when work is accepted</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">Automatically minimize the Omni-Channel component when your service reps accept
              work. (Lightning Experience only)</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Automatically accept work requests</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">
              <p>Automatically assign work from this service channel to the service rep so that
                they’re not required to manually accept the incoming work item. </p>
              <p>You can enable
                this feature at the service channel level (for the entire channel) and presence
                configuration level (for a group of service reps). Enabling this feature at the
                service-channel level provides you with finer control. For example, you can enable
                Auto Accept for phone calls, but not chats.</p>
              <p style="margin-bottom:0;">When this setting is enabled,
                where the work appears depends on what tabs the service rep has open. For example,
                if no tabs are open, the work appears automatically in an in-focus tab. If the
                service rep has tabs open, the work opens in the background. If the service rep
                has a tab open for the work already, then that tab comes to the
                forefront.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 "><samp class="parmname">Is Interruptible</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">Allow in-progress work items from this channel to be interrupted so that agents
              can handle non-interruptible work items. For example, set the Email service channel
              to interruptible to let agents, including those who are at full capacity with
              assigned emails, handle more urgent work items like phone calls. You can override
              this setting at the routing configuration level.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Override agents’ audio settings</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">Select the sound that service reps hear when work from this service channel is
              routed to them in Omni-Channel. You can play a different sound for each service
              channel or group of service reps. For example, to differentiate the type of work,
              you can play a ringing sound for incoming calls and a ta-dah sound for incoming
              messages. Audio settings at the service-channel level override the settings for each
              service rep’s presence configuration.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Notification Sound</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">
              <p>To play the default sound, select <strong class="uicontrol">Default</strong>. To play a
                custom sound, select <strong class="uicontrol">Custom Sound</strong>, and then select the
                audio file that’s uploaded to <a href="https://help.salesforce.com/s/articleView?id=platform.pages_static_resources_create.htm&amp;language=en_US" target="_blank">Static Resources</a>. Valid file types are
                aac, flac, mp3, ogg, opus, and wav.</p>
              <p style="margin-bottom:0;">You can also set this option at the presence-configuration level. If you set it at both
                levels, the service channel setting overrides the presence configuration setting.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Sound Length (Seconds)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">
              <p>Select how long to play the notification sound. The maximum length is 30 seconds. The
                sound loops until the maximum length is reached.</p>
              <p>You can also set this option at the presence-configuration level. If you set it at both
                levels, the service channel setting overrides the presence configuration setting.</p>
              <p style="margin-bottom:0;">If the customer ends the session before the service rep joins the conversation,
                the service rep still hears the notification sound for the specified length of
                time.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Secondary Routing Priority Field</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">
              <p>Use field values to determine the routing priority of work items within and across
                queues when the queue routing configuration priority is the same. Select a priority field,
                then assign a priority for each field value. 0 is the highest priority.</p>
              <p style="margin-bottom:0;">This option
                appears when you enable secondary routing in the Omni-Channel settings under Setup. <span>When you enable secondary routing, existing work
                  isn't reevaluated. Secondary routing applies to new work opened after this feature is
                  enabled.</span></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 "><samp class="parmname">Routing Configuration</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">To enable service reps to <a href="https://help.salesforce.com/s/articleView?id=service.omni_set_up_reassign_work.htm&amp;language=en_US" target="_blank">reassign work items</a>, excluding messaging
              sessions and voice calls, to a skill or specific rep when the work doesn’t have a
              routing configuration, define a default routing configuration for the service
              channel. For example, work that wasn’t originally routed by Omni-Channel doesn’t
              have a routing configuration.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Capacity Model</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">
              <p>Choose either a tab-based capacity model or a status-based model. </p>
              <p>The
                tab-based capacity model releases a service rep’s capacity when a work tab is
                closed in the service console. Tab-based capacity models aren’t supported in apps
                with standard navigation.</p>
              <p>With the status-based capacity model, work remains
                assigned and applied to a service rep’s capacity until the work is completed or
                reassigned to a different service rep. Service Reps can also pause work to be
                completed later. See <a href="https://help.salesforce.com/s/articleView?id=service.service_presence_service_channel_settings.htm&amp;release=264.0.0&amp;type=5">Status-Based Capacity Model Fields</a> for information on the fields that appear when you choose the
                status-based model.</p>
              <p style="margin-bottom:0;">The <samp class="parmname">Capacity Model</samp> field appears
                when you enable the status-based capacity model in the Omni-Channel settings under
                Setup. To set the status-based capacity model, see <a href="https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&amp;language=en_US" target="_blank">Enable and Configure Omni-Channel</a>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Override After Conversation Work settings in presence
                configuration</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">Overrides the After Conversation Work (ACW) settings in the presence configuration
              with the service channel settings. </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Duration (seconds)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">Indicates how many seconds service reps have, from 30 to 3,600, to complete
              their closing work after a conversation. If <samp class="parmname">Give agents wrap-up time after
                conversations</samp> is selected, this field is required.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Let agent extend timer (seconds)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">Gives service reps the option to pause the After Work Conversation timer to
              prevent being put back into available status before completing after conversation
              work. </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Extension duration (seconds)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">Indicates how many seconds service reps have, from 15 to 3,600, to extend their
              closing work after a conversation. If <samp class="parmname">Let agent extend timer
                (seconds)</samp> is selected, this field is required.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e57 ">
              <samp class="parmname">Max Extensions</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e60 ">Indicates how many times, from 1 to 10, service reps can pause the After Work
              Conversation timer. If <samp class="parmname">Let agent extend timer (seconds)</samp> is
              selected, this field is required.</td>

          </tr>
        </tbody>
      </table>

## Status-Based Capacity Model Fields

These fields appear if you enable the status-based capacity model. To enable status-based capacity, see [Enable Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&language=en_US). For all channels, except Messaging, map each work status value to an Omni-Channel status: In-Progress, Paused, and Completed. You don’t have to map the statuses for Messaging sessions because these statuses are predefined internally. To see how they’re mapped, view the service channel settings for the Messaging channel.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note The Paused state is only available when Enhanced Omni-Channel is enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182968e394">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182968e397">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e394 ">Status Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e397 ">A picklist field on the object, such as a case, that you want to use
              status-based capacity with. Only fields with a static set of values, like a
              picklist, can be used with status-based capacity. Specify which values you use to
              indicate in-progress, paused, and complete status. See <a href="https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&amp;language=en_US" target="_blank">Add or Update Picklist Values</a>. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e394 ">Values for In-Progress</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e397 ">This work must, and can, be completed right now.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e394 ">Values for Paused</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e397 ">
              <p>This work must, but can’t, be completed right now. For example, the service rep
                is waiting for a customer or partner team to act.</p>
              <p style="margin-bottom:0;">Paused is intended for when you
                want the current owner to complete the work item later. If you don’t care who
                later completes it, then you can mark it as completed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e394 ">Values for Completed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e397 ">No more work is anticipated by the current record owner for this item.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e394 ">Check agent capacity on reopened work items</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e397 ">When a work item is reopened, and the assigned service rep isn’t available,
              reroute using the most recent routing type. If deselected, assigns the work to the
              service rep even if unavailable. If a work item is in a paused state, it always goes
              back to the service rep.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e394 ">Check agent capacity on reassigned work items</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182968e397 ">When an open work item is reassigned to a service rep, and the service rep is
              unavailable, reroute using the most recent routing type. If deselected, assigns the
              work to the service rep even if unavailable. If a work item is in a paused state, it
              always goes back to the service rep.</td>

          </tr>
        </tbody>
      </table>

In-Progress, Paused, and Completed are Omni-Channel states. They’re independent of the statuses that an admin creates for an object. As an example, an admin creates statuses on a case called On Hold, Escalated, and New. The admin can assign On Hold as a Paused value, Escalated as In-Progress, and New as Completed. For more information on creating picklist values for an object, see [Add or Update Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US).

Work item size indicates the amount of a service rep’s overall capacity that’s consumed when the service rep is assigned the work item. To set the sizes for in-progress and paused work items, see [Routing Configuration Settings](https://help.salesforce.com/s/articleView?id=service.service_presence_routing_configuration_settings.htm&release=264.0.0&type=5 "Customize your routing configuration settings to define how work items are pushed to service reps.").

#### See Also

- [Set Up Secondary Routing Priority](https://help.salesforce.com/s/articleView?id=service.omnichannel_secondary_routing_priority.htm&release=264.0.0&type=5 "Let your support reps tackle the right cases first with secondary routing priority.")
- [Understand Capacity Models](https://help.salesforce.com/s/articleView?id=service.service_presence_capacity_model.htm&release=264.0.0&type=5 "Omni-Channel determines service rep capacity in one of two ways: Tab-Based or Status-Based.")
- [Set Up a Status-Based Capacity Model](https://help.salesforce.com/s/articleView?id=service.omnichannel_status_based_capacity.htm&release=264.0.0&type=5 "Measure service rep capacity more accurately with the status-based capacity model. With this model, Omni-Channel determines service rep capacity based on the status of accepted work rather than the open tabs and sessions. If service reps are unavailable or close their work tabs, their work remains assigned and applied to their capacity until the work is completed or reassigned. Service reps can also pause work to be completed later. In contrast, the tab-based capacity model releases a service rep's capacity when a work tab is closed in the service console.")
- [Configure Work Items as Primary or Interruptible](https://help.salesforce.com/s/articleView?id=service.omnichannel_configure_work_items_as_primary_or_interruptible.htm&release=264.0.0&type=5 "Make sure that uninterruptible work like a chat goes only to service reps with the capacity to handle it. Define uninterruptible work as primary, and long-standing or less-urgent work, like cases or leads, as interruptible.")
- [Configure After Conversation Work Time](https://help.salesforce.com/s/articleView?id=service.omnichannel_configure_after_conversation_work_time.htm&release=264.0.0&type=5 "Give service reps a set amount of time after a customer conversation to wrap up their work before they start a new conversation. Service reps can use this After Conversation Work (ACW) time to send follow-up emails, update a case, or finalize their conversation notes. Supervisors can use Command Center for Service and reports to track the amount of time service reps spend on wrap-up work.")
- [Supported Objects for Omni-Channel](https://help.salesforce.com/s/articleView?id=service.service_presence_supported_objects.htm&release=264.0.0&type=5 "Omni-Channel turbocharges your service reps’ productivity by assigning records to them in real time. But which objects and records does Omni-Channel support?")
- [Enable and Configure Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&release=264.0.0&type=5 "Enable Omni-Channel to let service reps manage their work in different service channels from the same app. Then turn on Omni-Channel features based on your business needs.")
- [Routing Configuration Settings](https://help.salesforce.com/s/articleView?id=service.service_presence_routing_configuration_settings.htm&release=264.0.0&type=5 "Customize your routing configuration settings to define how work items are pushed to service reps.")
- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US)