---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87c7975cc159d5525c5de835a452e60213ee0f30fd7dd4b4abdca80a77263c78
title: Considerations for Changing a Record’s Owner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/account_owner_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.account_owner_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d52e95fb36952e8675f28558aad2c72adf052ef73475779b2cfaa385ba0f0846
description: When you change a record’s owner, some items that are related to the record transfer to the new owner.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Considerations for Changing a Record’s Owner

When you change a record’s owner, some items that are related to the record transfer to the new owner.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong> <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Automatic triggers that change record ownership can affect which object details users see. Sometimes, a user can enter information that is then immediately hidden from them when an automatic trigger changes the object's owner.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_important.png)

Important Workflow rules that update owners _don’t_ also transfer associated items. To ensure transfer, click **Change** next to the owner’s name in a record and make your transfer selections.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30.76923076923077%">
          <col style="width:69.23076923076923%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44218e98">Record </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44218e101">Transferred Items</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e98 ">Account</td>

            <td data-label="Transferred Items" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e101 ">
              <ul>
                <li>Contacts owned by the previous account owner and are related to the account
                  transfer to the new owner automatically.</li>

                <li>The account owner’s open opportunities transfer automatically. To transfer
                  open opportunities owned by others, select <strong class="uicontrol">Transfer open
                    opportunities owned by others</strong>. When you select this option,
                  ownership of those opportunities transfers regardless of your access to them.
                  The opportunity owner change doesn’t invoke any automations, such as flows or
                  Apex triggers, because it cascades from an account owner change.</li>

                <li>To transfer the account owner’s closed opportunities to the new account owner,
                  select <strong class="uicontrol">Transfer account owner’s closed opportunities</strong>.
                  Closed opportunities owned by others don’t transfer. The opportunity owner
                  change doesn’t invoke any automations, such as flows or Apex triggers, because
                  it cascades from an account owner change.</li>

                <li>Contracts with a status of Draft or In Approval transfer automatically. The
                  new owner has read-only access to contracts with a status of Activated.</li>

                <li>Orders with a status of Draft, with or without a transferring contract,
                  transfer automatically. The new owner has read-only access to orders with a
                  status of Activated.</li>

                <li>To transfer the owner’s open cases, select <strong class="uicontrol">Transfer account owner’s
                    open cases</strong>. To transfer all of the owner’s cases, select
                  <strong class="uicontrol">Transfer all of this account owner’s cases</strong>.
                </li>

                <li>Attachments and notes in Salesforce Classic transfer.</li>

                <li>The owner’s open activities transfer automatically. Closed activities don’t
                  transfer.</li>

                <li>To keep account team members with an account when the owner changes, select
                  <strong class="uicontrol">Keep account team</strong>. To delete the team, deselect this
                  option. This action only applies to team members added by a Salesforce admin,
                  the account owner, or someone higher in the role hierarchy. Team members added
                  by users with group-based access are removed even if <strong class="uicontrol">Keep account
                    team</strong> is selected.
                </li>

                <li>To keep opportunity team members with an opportunity when the account owner
                  changes, select <strong class="uicontrol">Keep opportunity teams with transferred
                    opportunities</strong>. To delete the team, deselect this option.</li>

                <li>To transfer the account owner’s closed cases to the new account owner when the
                  account owner changes, select <strong class="uicontrol">Transfer account owner’s closed
                    cases</strong>.</li>

                <li>In Salesforce Classic only, divisions transfer to the new account owner’s
                  division when you select <strong class="uicontrol">Change division</strong>.</li>

                <li>When changing the owners of multiple accounts via SOAP API, all accounts must
                  have the same old owner and the same new owner. To change ownership of accounts
                  with different owners, use separate API requests.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e98 ">Campaign</td>

            <td data-label="Transferred Items" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e101 ">
              <ul>
                <li>Attachments and notes in Salesforce Classic</li>

                <li>Open activities owned by the original record owner</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e98 ">Case</td>

            <td data-label="Transferred Items" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e101 ">
              <ul>
                <li>Attachments and notes in Salesforce Classic</li>

                <li>Open activities that are owned by the original record owner. Closed activities
                  don’t transfer.</li>

                <li>To transfer ownership of a case, the new owner must already have at least Read
                  access to its associated parent account via sharing features. Or, the user who
                  is transferring the record must be able to share the associated parent account.
                  The account owner, Salesforce admins, users who are above the account owner in
                  the role hierarchy, and users with the Modify All Records permission on accounts
                  have this ability. Otherwise, the ownership transfer can’t be completed.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e98 ">Contact</td>

            <td data-label="Transferred Items" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e101 ">
              <ul>
                <li>Attachments and notes in Salesforce Classic</li>

                <li>Open activities that are owned by the original contact owner. Closed
                  activities don’t transfer.</li>

                <li>To transfer ownership of a contact, the new owner must already have at least
                  Read access to its associated parent account via sharing features. Or, the user
                  who is transferring the record must be able to share the associated parent
                  account. The account owner, admins, users who are above the account owner in the
                  role hierarchy, and users with the Modify All Records permission on accounts
                  have this ability. Otherwise, the ownership transfer can’t be completed.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e98 ">Contract</td>

            <td data-label="Transferred Items" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e101 ">
              <ul>
                <li>Attachments and notes in Salesforce Classic </li>

                <li>Open activities that are owned by the original record owner</li>

                <li>Orders with Draft status</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e98 ">Custom object</td>

            <td data-label="Transferred Items" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e101 ">
              <ul>
                <li>Open activities that are owned by the original record owner (Salesforce
                  Classic only)</li>

                <li>Attachments and notes in Salesforce Classic</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e98 ">Knowledge</td>

            <td data-label="Transferred Items" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e101 ">
              <ul>
                <li>Changing an article's ownership is available in Lightning Experience
                  only.</li>

                <li>To change ownership, select <strong class="uicontrol">Change Owner</strong> either from a
                  Knowledge list view of draft articles or a draft article’s Knowledge home
                  record.</li>

                <li>When you change the ownership of a draft article from a Knowledge home record,
                  you can also change the ownership of its archived and published versions at the
                  same time. </li>

                <li>You can change the ownership of multiple draft articles at once from a
                  Knowledge list view. </li>

                <li>You can change ownership to a queue and to a user. </li>

                <li>Anyone in a queue can act as the article's owner. </li>

                <li>A user can only change an article's ownership if their profile permissions
                  allow it.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e98 ">Lead</td>

            <td data-label="Transferred Items" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e101 ">
              <ul>
                <li>Attachments and notes in Salesforce Classic transfer. Files in Lightning
                  don’t.</li>

                <li>Open activities that are owned by the original record owner (except when you
                  change lead ownership using the <strong class="uicontrol">Assign using active assignment
                    rule</strong> checkbox)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e98 ">Opportunity</td>

            <td data-label="Transferred Items" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e101 ">
              <ul>
                <li>Open activities that are owned by the current opportunity owner transfer.
                  Closed activities don’t transfer.</li>

                <li>When you transfer ownership of a related account, you have the option to
                  transfer open opportunities owned by others. This option transfers ownership of
                  all of those opportunities, regardless of your access to them. This opportunity
                  owner change doesn’t invoke any automations, such as flows or Apex triggers,
                  because it cascades from an account owner change.</li>

                <li>Opportunity team members only when the <strong class="uicontrol">Keep Opportunity
                    Team</strong> option is selected. When opportunity teams transfer,
                  opportunity splits, opportunity product splits, custom field values, and any
                  notes on splits are preserved and split percentages are assigned to the new
                  owner.</li>

                <li>Attachments and notes in Salesforce Classic transfer. Files in Lightning
                  don’t.</li>

                <li>To transfer ownership of an opportunity, the new owner must already have at
                  least Read access to its associated parent account via sharing features. Or, the
                  user who is transferring the record must be able to share the associated parent
                  account. The account owner, admins, users who are above the account owner in the
                  role hierarchy, and users with the Modify All Records permission on accounts
                  have this ability. Otherwise, the ownership transfer can’t be completed.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e98 ">Order</td>

            <td data-label="Transferred Items" class="slds-cell-wrap" style="vertical-align:top;" headers="d44218e101 ">
              <ul>
                <li>Open tasks</li>

                <li>Future events</li>

                <li>Items don’t transfer if either the original or new owner is a member of a
                  queue.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note You can't transfer events you’re invited to and don't own.

#### See Also

- [Change a Record’s Owner](https://help.salesforce.com/s/articleView?id=xcloud.account_owner.htm&release=264.0.0&type=5 "You can give ownership of a record to another user as long as that user has at least Read permission for the type of record being transferred.")