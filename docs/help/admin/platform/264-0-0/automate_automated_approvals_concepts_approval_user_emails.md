---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4771d7727587af70e1f5b5b671601f660abfa7263d919e125bedd902779701fa
title: Flow Approval Process Notification Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_concepts_approval_user_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_approval_user_emails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3a21a41ea987f9b17a43f35260eef211c8615888ebeb1e4997bd7cae5e99edd
description: By default, a flow approval process sends email notifications to approval submitters, assigned approvers, and approvers’ delegates.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Approval Process Notification Emails

By default, a flow approval process sends email notifications to approval submitters, assigned approvers, and approvers’ delegates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

To send email from Salesforce, Flow Approval Processes requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&type=5&language=en_US) .

## Submitter Emails

When a flow approval process is run, it can email the person who submitted the approval, notifying them of their submission’s status.

Notifications Sent to Users Who Submit an Approval   
| Approval Submitter | event | Notification |
| --- | --- | --- |
| Internal user | When approval submission is received | Personalized email with a link to the internal related record page |
| Credentialed Experience Cloud site visitor | When approval submission is received | Personalized email notification with a link to the related record page of the oldest live Experience Cloud site that they're a member of |
| Internal user | When approval submission is approved, canceled, recalled, or rejected | Personalized email with a link to the related record and the final status of the submission |
| Credentialed Experience Cloud site visitor | When approval submission is approved, canceled, recalled, or rejected | Personalized email with a link to the related record and the final status of the submission |

You can’t customize emails to approval submitters.

To stop sending all emails to approval submitters, see [Manage Approval Email Notifications](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_email_notifications.htm&release=264.0.0&type=5 "By default, a flow approval process sends email notifications to assigned approvers, their delegates, and approval submitters. Use approval email settings to manage emails sent to these groups."). People who have submitted approvals can always view their approval submissions in the Approvals app or in the Approval Submissions list view.

## Approver and Delegate Emails

When an approval based on a flow approval process is submitted, its associated orchestration run can email assigned approvers and their delegates, notifying them that they have an approval work item to review. Approvers and their delegates are emailed when an approval work item is created. They’re also emailed when an approval work item is reassigned.

You can customize the emails that are sent when an approval work item is created. The custom email is sent to both the approver and to their delegates.

You can’t customize emails that are sent when an approval work item is reassigned. When an approval work item is reassigned, approvers and their delegates receive the appropriate default email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

You can't reassign approval work items from approval steps that require unanimous approval. With unanimous approval, each group member assigned to the approval step receives a personalized notification. For unanimous approval notification behavior, see [Approval Work Items and Orchestration Work Items](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_work_items.htm&release=264.0.0&type=5 "Approval steps create work items assigned to users, groups, or queues. Approval steps also automatically send email notifications to approvers. Approvers complete approval work items through the Orchestration Work Guide component, email responses, or the Approval Work Items list view. Each approval work item is linked to an orchestration work item.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Default Notifications Sent When Approval Work Item Is Created">
        <caption>Default Notifications Sent When Approval Work Item Is Created</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239982e209">Notification Recipient</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239982e212">DEFAULT Notification</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Assigned internal user</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">Personalized email notification with a link to the internal record page of the
              record to be reviewed</td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Assigned credentialed Experience Cloud site visitor</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">Personalized email notification with a link to the record page of the record to
              be reviewed of the oldest live Experience Cloud site that they're a member of
            </td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Assigned group or queue of internal users (without unanimous approval)</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">General email notification with a link to the internal record page of the
              record to be reviewed</td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Assigned group of internal users (with unanimous approval)</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">Personalized email notification with a link to the internal record page of the
              record to be reviewed</td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Assigned group or queue of credentialed Aura or LWR site visitors who are all
              members of the same live site (without unanimous approval)</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">General email notification with a link to the record page of the record to be
              reviewed of the live Experience Cloud site that they're all members of</td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Assigned group or queue of credentialed Aura or LWR site visitors who are all
              members of the same live site (with unanimous approval)</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">Personalized email notification with a link to the record page of the record to
              be reviewed of the live Experience Cloud site that they're all members of </td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Assigned group or queue of credentialed Aura or LWR site visitors who are all
              members of one or more common, live sites (without unanimous approval)</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">General email notification with a link to the record page of the record to be
              reviewed of the oldest live Experience Cloud site that they're all members
              of</td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Assigned group of credentialed Aura or LWR site visitors who are all members of
              one or more common, live sites (with unanimous approval)</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">Personalized email notification with a link to the record page of the record to
              be reviewed of the oldest live Experience Cloud site that they're all members
              of</td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Assigned group or queue of credentialed Aura or LWR site visitors who have no
              live site in common (without unanimous approval)</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">
              <p>General email notification with a link to the internal record page of the
                record to be reviewed</p>
              <p style="margin-bottom:0;">The link is invalid for Experience Cloud site visitors,
                because they don't have access to internal pages. They can use the Approval Work
                Item Object List page to view and access their assigned work items from an
                Experience Cloud site that they're a member of.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Assigned group of credentialed Aura or LWR site visitors who have no live site
              in common (with unanimous approval)</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">
              <p>Personalized email notification with a link to the internal record page of the
                record to be reviewed</p>
              <p style="margin-bottom:0;">The link is invalid for Experience Cloud site visitors,
                because they don't have access to internal pages. They can use the Approval Work
                Item Object List page to view and access their assigned work items from an
                Experience Cloud site that they're a member of.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Assigned group or queue of internal users and credentialed Aura or LWR site
              visitors (without unanimous approval)</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">
              <p>General email notification with a link to the internal record page of the
                record to be reviewed</p>
              <p style="margin-bottom:0;">The link is invalid for Experience Cloud site visitors,
                because they don't have access to internal pages. They can use the Approval Work
                Item Object List page to view and access their assigned work items from an
                Experience Cloud site that they're a member of.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Assigned group of internal users and credentialed Aura or LWR site visitors
              (with unanimous approval)</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">
              <p>Personalized email notification with a link to the internal record page of the
                record to be reviewed</p>
              <p style="margin-bottom:0;">The link is invalid for Experience Cloud site visitors,
                because they don't have access to internal pages. They can use the Approval Work
                Item Object List page to view and access their assigned work items from an
                Experience Cloud site that they're a member of.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e209 ">Delegated internal user</td>

            <td data-label="DEFAULT Notification" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e212 ">Personalized email notification with a link to the internal record page of the
              record to be reviewed and a link to the approval work item </td>

          </tr>
        </tbody>
      </table>

The Enable email response Process Automation setting controls the email notifications that members of an assigned group or queue receive. This setting doesn't affect notifications sent to group members for an approval step with unanimous approval.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239982e368">Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239982e371">Email Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239982e374">Assignment Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239982e377">Notification Received</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Configuration" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d239982e368 ">
              <ul>
                <li>Enable email approval response is selected.</li>

                <li>Approval step has no custom email notification configured.</li>

              </ul>
            </td>

            <td data-label="Email Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d239982e371 ">To</td>

            <td data-label="Assignment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e374 ">Assigned</td>

            <td data-label="Notification Received" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e377 ">Each member receives their own version of the default approver email
              notification.</td>

          </tr>
          <tr class="">
            <td data-label="Assignment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e374 ">Reassigned</td>

            <td data-label="Notification Received" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e377 ">Each member receives their own version of the default approver email
              notification.</td>

          </tr>
          <tr class="">
            <td data-label="Configuration" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d239982e368 ">
              <ul>
                <li>Enable email approval response is selected.</li>

                <li>Approval step has a custom email notification configured.</li>

              </ul>
            </td>

            <td data-label="Email Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d239982e371 ">To</td>

            <td data-label="Assignment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e374 ">Assigned</td>

            <td data-label="Notification Received" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e377 ">Each member receives their own version of the approval step's approver email
              notification.</td>

          </tr>
          <tr class="">
            <td data-label="Assignment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e374 ">Reassigned</td>

            <td data-label="Notification Received" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e377 ">Each member receives their own version of the default approver email
              notification.</td>

          </tr>
          <tr class="">
            <td data-label="Configuration" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d239982e368 ">
              <ul>
                <li>Enable email approval response is deselected.</li>

                <li>Approval step has no custom email notification configured.</li>

              </ul>
            </td>

            <td data-label="Email Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d239982e371 ">BCC</td>

            <td data-label="Assignment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e374 ">Assigned</td>

            <td data-label="Notification Received" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e377 ">Each member receives a copy of the default approver email notification.
            </td>

          </tr>
          <tr class="">
            <td data-label="Assignment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e374 ">Reassigned</td>

            <td data-label="Notification Received" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e377 ">Each member receives a copy of the default approver email notification.
            </td>

          </tr>
          <tr class="">
            <td data-label="Configuration" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d239982e368 ">
              <ul>
                <li>Enable email approval response is deselected.</li>

                <li>Approval step has a custom email notification configured.</li>

              </ul>
            </td>

            <td data-label="Email Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d239982e371 ">BCC</td>

            <td data-label="Assignment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e374 ">Assigned</td>

            <td data-label="Notification Received" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e377 ">Each member receives a copy of the approval step's custom email
              notification.</td>

          </tr>
          <tr class="">
            <td data-label="Assignment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e374 ">Reassigned</td>

            <td data-label="Notification Received" class="slds-cell-wrap" style="vertical-align:top;" headers="d239982e377 ">Each member receives a copy of the default approver email notification.
            </td>

          </tr>
        </tbody>
      </table>

To stop sending all emails to approvers and their delegates, see [Manage Approval Email Notifications](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_email_notifications.htm&release=264.0.0&type=5 "By default, a flow approval process sends email notifications to assigned approvers, their delegates, and approval submitters. Use approval email settings to manage emails sent to these groups."). Approvers and their delegates can always see their assigned approval work items in the Approvals app or in the Approval Work Items list view.