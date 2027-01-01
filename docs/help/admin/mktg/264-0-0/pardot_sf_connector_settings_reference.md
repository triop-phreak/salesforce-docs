---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2c0d24a7663ab28b42c7d62f5dccdefcfcf809ffa99527cae8dd4075d86b4a0
title: Salesforce Connector Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_settings_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_settings_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42baff1fe346c46d41a015f46e1166f4fa37a802534a10bc1c9bbce0e455d7ab
description: These settings are available when adding or editing the Salesforce connector.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Salesforce Connector Settings

These settings are available when adding or editing the Salesforce connector.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Not all settings are available in accounts that allow multiple prospects with the same email address.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35429e44">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35429e47">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Automatically create prospects in Pardot if they’re created as a Lead or Contact in
              Salesforce</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">
              <p>A prospect is created each time a lead or contact with an email address is
                created, as long as the record includes an email address that isn't already
                associated with a prospect. An email address is required on the lead or contact
                record to sync.</p>
              <p style="margin-bottom:0;">In orgs that don't use Marketing Data Sharing, this setting isn’t
                retroactive and creates prospects only for those leads and contacts created after
                you turn the setting on. If your org uses Marketing Data Sharing, this setting
                retroactively creates a new prospect record in Account Engagement when an existing
                lead or contact record is updated in Salesforce.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Automatically change email addresses in Pardot to reflect changes in
              Salesforce</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">When a lead or contact’s email address is updated in Salesforce, the prospects records
              are updated. If this setting is disabled and an email address is changed in Salesforce, the
              associated prospect stops syncing. The next time the prospect syncs to Salesforce, it
              creates a record based on your connector preference for creating leads or contacts. The new
              lead or contact syncs with the prospect until the email address changes again. This setting
              isn’t available in business units that <span>allow multiple prospects with the
                same email address</span>.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Automatically match Salesforce users to users</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">Automates matching CRM users to <span>Account Engagement</span> users for the Send from Custom CRM
              User feature. If a Salesforce user has the same email address as an <span>Account Engagement</span> user,
              the records are matched.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Automatically delete or merge prospects if the corresponding records in Salesforce are
              deleted or merged</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">If a lead or contact is deleted or merged in Salesforce, the corresponding prospect is
              deleted or merged. This option isn’t retroactive, so only those prospects who are deleted or
              merged after the option is enabled are affected. <strong class="uicontrol">Automatically change email
                addresses in Pardot to reflect changes in Salesforce</strong> must be enabled to use
              this setting. This setting isn’t available in business units that <span>allow multiple prospects with the
                same email address</span>.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Exclude Salesforce Partner and Customer Portal users from Prospect assignment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">Doesn’t list Salesforce Partner and Customer Portal users in the CRM Username dropdown
              in <span>Account Engagement</span> user records.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">If records don’t have a CRM ID to match when syncing, use email address to
              match</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">
              <p>Lets the connector use email address as a secondary prospect match criteria. The
                connector attempts to match records by CRM ID first, but uses an email address when no CRM
                ID is available.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-error"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_warning.png" alt="Warning"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Warning</span> If you use Shield Platform Encryption in Salesforce,
                    and the standard lead or contact email field is encrypted, enabling this setting causes
                    sync to stop working.</div>
                </div>
              </div>
              <p style="margin-bottom:0;"> This setting is available only in business units that <span>allow multiple prospects with the
                  same email address</span>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Allow editing of Prospect lists within the CRM</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">Allows CRM users to add or remove prospects from <span>Account Engagement</span> lists from within
              the CRM. To use this feature, add the Prospect List Membership Visualforce page to your page
              layouts. This setting isn’t available in business units that <span>allow multiple prospects with the
                same email address</span>.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Connect to a Salesforce sandbox account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">Connect to a Salesforce sandbox instead of a production org.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Sync emails with the CRM</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">Logs a Salesforce task for every email sent to a prospect. This setting isn’t
              retroactive, and you can’t selectively sync emails. Email syncing uses Salesforce storage
              space. All emails are synced, which can quickly fill up activity views. Emails are truncated
              at 32,000 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Sync Engage emails with the CRM</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">Logs a Salesforce task for every email sent to a prospect using Salesforce Engage.
              This setting isn’t retroactive, and you can’t selectively sync emails. Email syncing uses
              Salesforce storage space. All emails are synced, which can quickly fill up activity views.
              Emails are truncated at 32,000 characters. Available for business units with Salesforce
              Engage.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Sync plugin emails with the CRM</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">Logs a Salesforce task for every email sent to a prospect via an <span>Account Engagement</span>
              email plug-in. The email activity recorded in Salesforce is attributed to the connector
              user, not the user who sent the email. This setting isn’t retroactive, and you can’t
              selectively sync emails. Email syncing uses Salesforce storage space. All emails are synced,
              which can quickly fill up activity views. Emails are truncated at 32,000 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Enable Salesforce emails for task creation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">Lets Salesforce send a notification email to your user when a task is created.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Enable Salesforce emails for active assignment rules</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">Lets Salesforce send a notification email to your user when active assignment rules
              run. These emails are sent from Salesforce. If you don’t specify an email template during
              assignment rule setup in Salesforce, the emails aren’t sent.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Send Pardot notification emails when a merge is synced down from Salesforce</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">Sends a notification email to your connector user when a lead or contact record is
              merged in Salesforce and syncs to <span>Account Engagement</span>. Your connector user must be an <span>Account Engagement</span> user to receive these notifications. When a user manually merges prospects, the
              initiating user receives a merge notification email.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e44 ">Stop syncing Pardot package fields</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35429e47 ">
              <p>Prevents <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_package_fields_reference.htm&amp;language=en_US" target="_blank">AppExchange package fields</a> such as grade and
                score from syncing to Salesforce, and also prevents use of <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_account_add_send_email.htm&amp;language=en_US" target="_blank">Send Account Engagement Email</a> and <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_account_send_to_pardot.htm&amp;language=en_US" target="_blank">Send to Account Engagement</a> buttons in Salesforce.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This connector setting only displays for <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_pbus_parent.htm&amp;language=en_US" target="_blank">Account Engagement orgs with multiple business
                        units</a>, and prevents data conflicts when connecting a lead or contact to
                      prospects records in multiple business units.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>