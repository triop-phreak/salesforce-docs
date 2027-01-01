---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f59a6ec785b638dcc501b9262cd8b5c582e5b9e6b5f6e47a12d96635979302f
title: Configure Remote Engagement Settings for Microsoft Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_microsoft_teams_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_microsoft_teams_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 407fbad4f294c52963a4ef13561a97dc34ff75ed2ae73aeaee86ce6a1159942b
description: To enable field users to conduct remote engagement sessions with Microsoft Teams, configure settings in the Admin Console. Remote visit settings define how users schedule sessions. Invitation settings control how healthcare professionals (HCPs) receive meeting invitations and calendar events.
products:
  - Life Sciences
release: "264"
---
# Configure Remote Engagement Settings for Microsoft Teams

To enable field users to conduct remote engagement sessions with Microsoft Teams, configure settings in the Admin Console. Remote visit settings define how users schedule sessions. Invitation settings control how healthcare professionals (HCPs) receive meeting invitations and calendar events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98316e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98316e66 ">To manage remote engagement settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98316e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you configure remote engagement settings, create a remote visit channel value for Microsoft Teams. See [Get Your Org Ready for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_get_ready.htm&release=264.0.0&type=5 "Before you get started with remote engagement, complete a few tasks to prepare your org.").

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Remote Engagement**.
3. Select **Microsoft Teams Settings**.
4. Select how to apply remote engagement settings.
    
    Start by applying settings at the org level. Then, customize settings for specific profiles or roles, such as Field Sales Representatives or Medical Science Liaisons. Apply settings at the user level only when necessary.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Org Default</td><td class="slds-cell-wrap" style="vertical-align:top;">Apply settings for all users unless you make more specific assignments.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Profile</td><td class="slds-cell-wrap" style="vertical-align:top;">Apply settings only for the profiles that you select. This setting overrides the org default.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">User</td><td class="slds-cell-wrap" style="vertical-align:top;">Apply settings only for the user that you select. This setting overrides all other assignments.</td></tr></tbody></table>
5. In the **Remote Visit Channel** field, select the channel value that you created for Microsoft Teams.
6. Select the invitation delivery method for remote sessions.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98316e207">Method</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98316e210">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d98316e207 ">Microsoft Teams</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98316e210 ">
                  <p>Send Microsoft Teams meeting invitations and calendar events.</p>
                  <p style="margin-bottom:0;">This method sends
                    emails that are consistent with your IT policies and includes meeting events in the
                    Microsoft Teams calendar.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d98316e207 ">Life Sciences Customer Engagement</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98316e210 ">
                  <p>Send meeting invitations by using Life Sciences email templates. Attendees receive
                    iCalendar events. Sales reps receive Microsoft Teams calendar events that include a list
                    of attendees in the body of the event for their reference.</p>
                  <p>This method enables you to
                    send branded emails and customize the subject, body, logo, header, sender name, and
                    language. To control access, distribute email templates by territory. When sales reps
                    schedule remote visits, Microsoft Teams meetings links are inserted into the email
                    templates.</p>
                  <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_set_up_invitation_emails.htm&amp;release=264.0.0&amp;type=5" title="Set up email templates to send invitation emails to attendees automatically when field users create planned visits. Send follow-up emails notifying attendees of any changes to the visit.">Set Up Invitation Emails for Remote Engagement</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d98316e207 ">Both</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98316e210 ">
                  <p>Send meeting invitations from both Microsoft Teams and Life Sciences Customer
                    Engagement.</p>
                  <p style="margin-bottom:0;">This method enables you to send customized invitation emails while also
                    sending Microsoft Teams calendar events to attendees. When you select this method,
                    recipients receive duplicate emails.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Select whether to send invitations for visits scheduled in the past.
    
    Visits are past when the current time is at least one minute after the scheduled end time, or if no end time exists, after its scheduled start time. The current time is when Salesforce processes the visit and prepares invitations, not when field users create visits in the Life Sciences Cloud mobile app. Salesforce prepares invitations after the visit is saved. Visits created in the mobile app sync to Salesforce first.
8. Save your changes.

#### See Also

- [Meeting Invitations for Remote Engagement with Microsoft Teams](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_microsoft_teams_emails.htm&release=264.0.0&type=5 "When you use Microsoft Teams as the service provider for remote engagement sessions, healthcare professionals (HCPs) receive meeting invitations and calendar events based on the visit lifecycle and the invitation delivery method. Review how different scenarios can impact email delivery and calendar events to make sure that HCPs have the correct meeting information.")