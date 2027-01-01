---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71daeef922d1eb7d4471a64a0ad36165cd85230aebbdf2c20502ae91e8711887
title: Create Filters that Use Special Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/custom_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.custom_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9888f619a9ae6cccd4e92faef324c7872833d654a5242ede4c6fe39303673655
description: Use special picklist values for your search criteria. These special picklists have values of either True or False.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create Filters that Use Special Picklist Values

Use special picklist values for your search criteria. These special picklists have values of either True or False.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available fields vary according to which Salesforce Edition you have.</td></tr></tbody></table>

For example, to show all opportunities you have won, enter Won equals True as your search criteria. To show all closed/lost opportunities, enter Closed equals True and Won equals False.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note If you are creating filter criteria for a report or list view, the lookup icon automatically displays when you choose to filter on one of the special picklists. Click the lookup icon to choose the value True or False. Alternatively, you can manually enter True or False in the filter criteria.

These are the available fields and their values:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.222591362126245%">
          <col style="width:18.272425249169437%">
          <col style="width:48.50498338870432%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20864e93">Special Picklist Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20864e96">Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20864e99">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Accounts and contacts: <samp class="parmname">Is Person Account</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The account is a person account. Your administrator could have customized the name of
              this field. This field displays as the person account icon (<span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/perAccounts16.png" alt="Person account"></span>).</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The account is a business account.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Accounts, leads, and opportunities: <samp class="parmname">Partner
                Account</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The account is a partner account, or the lead or opportunity owner is a partner user.
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The account is not a partner account or the lead or opportunity owner is not a partner
              user.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Activities: <samp class="parmname">All-day</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Applies only to events, not tasks. The event is marked as an all day event.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The event has a specific time.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Activities: <samp class="parmname">Closed</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Applies only to tasks, not events. The task has been closed, that is, the task
              <samp class="parmname">Status</samp> field has a “Closed” value.
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Task is still open.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">
              <p>Activities: <samp class="parmname">Event Invitation</samp></p>
              <p style="margin-bottom:0;">(Only for
                reports)</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Applies only to events, not tasks. The event is the meeting invite sent to another
              user for a multi-person event.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The event is the original multi-person event assigned to the event host.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e93 ">&nbsp;</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Activity does not have a green sheet.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Activities: <samp class="parmname">Task</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Activity is a task, not an event.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Activity is an event.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Campaigns: <samp class="parmname">Active</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Campaign is active and can be chosen from various campaign picklists.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Campaign is inactive.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Cases: <samp class="parmname">Closed</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The case is closed, that is, the case <samp class="parmname">Status</samp> field has a
              “Closed” value.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Case is still open.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Cases: <samp class="parmname">Escalated</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Case has been automatically escalated via your org’s escalation rule.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Case has not been escalated.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Cases: <samp class="parmname">New Self-Service Comment</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Case has a new comment added by a Self-Service user.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Case does not have a new Self-Service comment.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">
              <p>Cases: <samp class="parmname">Open</samp></p>
              <p style="margin-bottom:0;">(Only for reports)</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The case is open, that is, the case <samp class="parmname">Status</samp> has a value that is
              not equivalent to “Closed.”</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Case has been closed.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Cases: <samp class="parmname">Self-Service Commented</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Case has a comment added by a Self-Service user.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Case does not have a Self-Service comment.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Contacts: <samp class="parmname">Do Not Call</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The contact cannot be included in a call recipient list.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The contact can receive calls.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Contacts: <samp class="parmname">Email Opt Out</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The contact cannot be included in a mass email recipient list.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The contact can receive mass email.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Contacts: <samp class="parmname">Fax Opt Out</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The contact cannot be included in a fax recipient list.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The contact can receive faxes.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">
              <p>Contacts: <samp class="parmname">Self-Service Active </samp></p>
              <p style="margin-bottom:0;">(Only for
                reports)</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The contact is enabled to log in to your Self-Service portal.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The contact is not enabled for Self-Service.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">
              <p>Leads: <samp class="parmname">Converted</samp></p>
              <p style="margin-bottom:0;">(Only for reports)</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The lead has been converted.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The lead has not been converted.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Leads: <samp class="parmname">Do Not Call</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The lead cannot be included in a call recipient list.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The lead can receive calls.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Leads: <samp class="parmname">Email Opt Out</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The lead cannot be included in a mass email recipient list.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The lead can receive mass email.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Leads: <samp class="parmname">Fax Opt Out</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The lead cannot be included in a mass fax recipient list.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The lead can receive faxes.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Leads: <samp class="parmname">Unread</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The lead has not yet been viewed or edited by the owner since it was assigned to that
              user.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The lead has been viewed or edited at least once by the owner since it was
              assigned.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Opportunities: <samp class="parmname">Closed</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The opportunity is closed, that is, the <samp class="parmname">Stage</samp> field has a value
              of the type Closed/Won or Closed/Lost.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The opportunity is still open.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Opportunities: <samp class="parmname">Has Products</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Products have been added to the opportunity.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Products have not been added to the opportunity.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Opportunities: <samp class="parmname">Is Split</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The opportunity has revenue or overlay splits.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The opportunity does not have revenue or overlay splits.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">
              <p>Opportunities: <samp class="parmname">Primary</samp></p>
              <p style="margin-bottom:0;">(Only for Partner
                Opportunities report)</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The partner for the opportunity has been marked as the primary partner.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The partner for the opportunity has not been marked as the primary partner.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Opportunities: <samp class="parmname">Private</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The opportunity owner has checked the <samp class="parmname">Private</samp> box on the
              opportunity edit page.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The <samp class="parmname">Private</samp> box on the opportunity is not checked.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Opportunities: <samp class="parmname">Won</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The opportunity is closed and won, that is, the <samp class="parmname">Stage</samp> field has a
              value of the type Closed/Won.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The opportunity has not been won. The <samp class="parmname">Stage</samp> field may have a
              value of the type Open or Closed/Lost.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Products: <samp class="parmname">Active</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Product is active and can be added to opportunities in Enterprise, Unlimited, and
              Performance Edition orgs.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Product is inactive and cannot be added to opportunities.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Product: <samp class="parmname">Has Quantity Schedule</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Product has a default quantity schedule.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Product does not have a default quantity schedule.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Product: <samp class="parmname">Has Revenue Schedule</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Product has a default revenue schedule.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Product does not have a default revenue schedule.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Solutions: <samp class="parmname">Visible in Self-Service Portal</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The solution has been marked <samp class="parmname">Visible in Self-Service Portal</samp> and
              is visible to Self-Service portal users.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Solution is not marked <samp class="parmname">Visible in Self-Service Portal</samp> and is not
              visible to Self-Service portal users.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Solutions: <samp class="parmname">Reviewed</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The solution has been reviewed, that is, the solution <samp class="parmname">Status</samp>
              field has a “Reviewed” value.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">Solution is not reviewed.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Solutions <samp class="parmname">Out of Date</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The translated solution has not been updated to match the master solution with which
              it is associated.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">The translated solution has been updated to match the master solution with which it is
              associated.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Users: <samp class="parmname">Active</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">User is active and can log in.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">User is inactive and cannot log in.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Users: <samp class="parmname">Offline User</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">User has access to use Connect Offline.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">User is not enabled for Connect Offline use.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">Users: <samp class="parmname">Marketing User</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">User can manage campaigns.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">User is not enabled to manage campaigns.</td>

          </tr>
          <tr class="">
            <td data-label="Special Picklist Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d20864e93 ">User: <samp class="parmname">Is Partner</samp></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">True</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">User is a partner user.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e96 ">
              <samp class="parmname">False</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e99 ">User is not a partner user.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note The special picklists you can view are only those that are visible in your page layout and field-level security settings.

## Filter Operator Reference

Operators specify how filter criteria relate to each other. Refer to this list of filter operators when setting filters on list views, reports, dashboards, and some custom fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.42857142857143%">
          <col style="width:82.57142857142857%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20864e1279">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20864e1282">Uses</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">equals</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">Use for an exact match. For example, “Created equals today.”</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">less than</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">Use for results that are less than the value you enter. For example, “Quota less than
              20000” returns records where the quota field ranges from 0 to 19,999.99.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">greater than</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">Use when you want results that exceed the value you enter. For example, “Quota greater
              than 20000” returns records where the quota amount begins at 20,000.01.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">less or equal</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">Use for results that match or are less than the value that you enter.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">greater or equal</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">Use for results that match or exceed the value that you enter.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">not equal to</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">
              <p>Shows results that don’t have the value that you enter. This operator is useful for
                eliminating empty fields. For example, “Email not equal to &lt;blank&gt;.”</p>
              <p style="margin-bottom:0;">If evaluating more
                than one value, none of the specified values can exist on the record. For example, if you
                specify <samp class="parmname">not equal to</samp> A &amp; C, only records where the value is
                neither A nor C are returned.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">contains</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">Use for fields that include your search string, but sometimes also include other
              information. For example, “Account contains California” finds California Travel, California
              Pro Shop, and Surf California. Keep in mind that if you enter a short search string, it can
              match a longer word. For example, “Account contains pro” finds California Pro Shop and
              Promotions Corporation. This operator isn’t case-sensitive except when it's used in roll-up
              summary (RSF) field filters. For example, you have this filter criteria for an RSF field:
              Opportunity name contains widgets. The query that creates the RSF field value only returns
              records with a name value that contains widgets. Records with name values that contain
              Widgets or WIDGETS aren’t included.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">does not contain</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">
              <p>Eliminates records that don’t contain the value you enter. For example, “Mailing
                Address Line 2 does not contain P. O. Box.” </p>
              <p>When specifying filter criteria on roll-up
                summary fields, <samp class="parmname">does not contain</samp> uses “or” logic on comma-separated
                values. On list views, reports, and dashboards, <samp class="parmname">does not contain</samp> uses
                “and” logic.</p>
              <p style="margin-bottom:0;"> This operator isn’t case-sensitive except when it's used in roll-up
                summary (RSF) field filters.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">starts with</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">Use when you know what your value starts with, but not the exact text. This operator
              is a narrower search term than “contains.” For example, if you enter “Account starts with
              California,” you find California Travel and California Pro Shop, but not Surf
              California.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">includes</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">
              <p>Available when you choose a multi-select picklist as the selected field. Use this
                operator to find records that include one or more of the values that you enter.</p>
              <p style="margin-bottom:0;">For
                example, if you enter “Interests includes hockey, football, baseball,” you find records
                that have only hockey selected, and records that have two or three of the values entered.
                Results don’t include partial matches of values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">excludes</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">
              <p>Available when you choose a multi-select picklist as the selected field. Use this
                operator to find records that don’t contain any values that match the ones entered.</p>
              <p>For
                example, if you enter “Interests exclude wine, golf,” your report lists records that
                contain any other values from that picklist, including values that are blank. Results don’t
                include partial matches of values.</p>
              <p style="margin-bottom:0;">Enter values on separate lines.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">between</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">
              <p>Available for dashboard filters only. Use to filter on ranges of values. For each
                range, the filter returns results that are greater than or equal to the minimum value and
                less than the maximum value.</p>
              <p style="margin-bottom:0;">For example, if you enter
                “Number of Employees from 100 through 500,” your results include accounts with 100
                employees up to those with 499 employees. Accounts with 500 employees aren’t included in
                the results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1279 ">within</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d20864e1282 ">Available when you create list views based on a geolocation custom field. Shows
              results that are within the specified radius from a fixed latitude and longitude. For
              example, if you enter “Warehouse location within 50 miles 37.775°
              –122.418°,” your list view includes all warehouses within a 50–mile radius of
              San Francisco, California.</td>

          </tr>
        </tbody>
      </table>