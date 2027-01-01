---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a125f7398f6e935c723a9a7f19e4f0875b2cd10106485254a3da598a4d7481fc
title: Learn about the Feature Differences Between Salesforce for Outlook (Retiring) and the Next-Generation Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_sfo_move_compare_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_move_compare_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1763984d282e6ad759de2121fdc53034ae3c0d06d87e59dbc0827c2ee8c618ce
description: To help you decide whether the Outlook integration and Einstein Activity Capture are right for you, review how each compares to Salesforce for Outlook. Salesforce for Outlook is scheduled for full retirement in June 2024.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Learn about the Feature Differences Between Salesforce for Outlook (Retiring) and the Next-Generation Products

To help you decide whether the Outlook integration and Einstein Activity Capture are right for you, review how each compares to Salesforce for Outlook. Salesforce for Outlook is scheduled for full retirement in June 2024.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Outlook integration is available in Salesforce Classic and Lightning Experience in:
              <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            </p>
            <p>Einstein Activity
              Capture is available in Lightning Experience and all versions of the Salesforce mobile app
              in <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and
              <strong>Unlimited</strong> Editions
            </p>
            <p style="margin-bottom:0;">Salesforce for Outlook is available in Salesforce Classic
              and Lightning Experience in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d162320e156">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d162320e159">Salesforce for Outlook</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d162320e162">Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Get the latest product updates from Salesforce automatically.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">
            <p>Not available </p>
            <p style="margin-bottom:0;">IT professionals or sales reps have to manually upgrade to new
              versions of Salesforce for Outlook when they’re available.</p>
          </td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for both products. </p>
            <p>Sales reps and admins automatically get the
              latest product updates with each Salesforce release.</p>
            <p style="margin-bottom:0;">Although manual upgrades
              are sometimes required for Outlook integration, they’re infrequent and
              nontechnical—either sales reps or Exchange admins can manage upgrades.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Customize the Salesforce side panel experience in Outlook.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">
            <p>Available with limitations</p>
            <p style="margin-bottom:0;">Admins can overwrite side panel customizations made
              by users. To learn about the settings users can edit, see <a href="https://help.salesforce.com/articleView?id=outlookcrm_personal_configs.htm&amp;language=en_US" target="_blank">Manage Your Salesforce for
                Outlook Configuration</a>. We address sync-related user settings in the next
              row.</p>
          </td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for the Outlook integration. </p>
            <p>Admins can customize several features
              available to reps.</p>
            <ul>
              <li>Customize the kinds of records reps can create from Outlook.</li>
              <li>Admins who have enabled Lightning Experience can build customized Outlook
                integration panes for different groups of users. Admins can add Lightning
                components to the pane, including components available from <a href="https://appexchange.salesforce.com" target="_blank">AppExchange</a>.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Admins can opt to hide or override some of users’ preferred sync
            settings.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">
            <p>Available with limitations</p>
            <p>With Salesforce for Outlook, you can give users
              access to a version of their Outlook configurations that lets them adjust some sync
              settings. To learn about the settings users can access, see <a href="https://help.salesforce.com/articleView?id=outlookcrm_personal_configs.htm&amp;language=en_US" target="_blank">Manage Your Salesforce for
                Outlook Configuration</a> and <a href="https://help.salesforce.com/articleView?id=outlookcrm_sync_categories.htm&amp;language=en_US" target="_blank">Manage How Microsoft®
                Outlook® Items Sync with Salesforce</a>. Admins can choose to override all
              configuration changes made by users, or override a few specific ones.</p>
            <ul>
              <li>Set users’ default sync setting to <samp class="parmname">Sync All Outlook Items</samp>,
                so that users manually select only contacts, events, or tasks that they don’t want
                to sync. When admins set this default, users can still change to the
                <samp class="parmname">Sync Only the Outlook Items I Select</samp> setting later, which
                lets users manually select the items they do want to sync.
              </li>
              <li>Prevent users from switching their sync setting between <samp class="parmname">Sync All
                  Outlook Items</samp> and <samp class="parmname">Sync Only the Outlook Items I
                  Select</samp>.</li>
            </ul>
          </td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for Einstein Activity Capture. </p>
            <p style="margin-bottom:0;">With Einstein Activity Capture, only
              admins can decide which objects sync and in which direction. Users don’t have the
              options to adjust their sync settings, but they have a few options for preventing
              specific contacts and events from syncing. See <a href="https://help.salesforce.com/s/articleView?id=sales.aac_user_get_ready_events.htm&amp;release=264.0.0&amp;type=5" title="You can choose which events sync from your Microsoft® Outlook® calendar to Salesforce using Einstein Activity Capture.">Get Ready to Sync Events from Salesforce for Outlook (Retiring) Using Einstein Activity Capture</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Add Outlook emails or events to Salesforce records from the side panel.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">
            <p>Available with limitations</p>
            <p>Reps can manually add Outlook emails and their
              attachments to Salesforce records, but emails are added to Salesforce as tasks, not
              emails.</p>
            <p>Reps can also add Outlook events, repeating events, and their
              attachments to Salesforce records. Repeating events are added to Salesforce as
              recurring events (which can be viewed from Lightning Experience and the Salesforce
              app, but edited in Salesforce Classic only).</p>
            <p>When subsequent activity occurs
              for manually added emails and events in Outlook, corresponding updates aren’t made
              in Salesforce. Instead, reps must add subsequent emails from that thread or the
              updated event to Salesforce again.</p>
            <p style="margin-bottom:0;">If you turned on <a href="https://help.salesforce.com/s/articleView?id=sales.activities_enable_shared_activities.htm&amp;release=264.0.0&amp;type=5" title="With shared activities, users can relate up to 50 contacts (but only 1 lead) to an event or a task.">shared
                activities</a>, reps can manually add Outlook emails to multiple Salesforce
              records. Although this feature offers logging flexibility, it adds multiple versions
              of the same email in Salesforce, which can impact reporting. Shared activities also
              let reps manually add Outlook events to multiple contacts and to one other nonperson
              record, such as an opportunity or a case.</p>
          </td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for both products with limitations. </p>
            <p>With the Outlook integration,
              reps can manually add Outlook emails and their attachments to Salesforce records.
              This feature is called logging. If Enhanced Email is enabled, Outlook emails are
              logged as Salesforce emails and as tasks. When disabled, Outlook emails are logged
              as Salesforce tasks only. With Enhanced Email, reps can also add Outlook emails to
              multiple Salesforce contacts, leads, or person accounts, or to one other nonperson
              record, such as an opportunity or case.</p>
            <p>Reps can also manually log
              non-repeating events and their attachments to one Salesforce person record and one
              nonperson record. When subsequent activity occurs for manually added events in
              Outlook, corresponding updates aren’t made in Salesforce.</p>
            <p style="margin-bottom:0;">With Einstein
              Activity Capture, email and event capture automatically displays Outlook emails and
              events on the activity timeline of related Salesforce records. When subsequent
              activity occurs, the new activity is automatically displayed on the activity
              timeline. However, captured emails and events don’t generate new records in
              Salesforce.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Add emails and events to Salesforce from shared folders in Outlook.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">Not available</td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for the Outlook integration with limitations.</p>
            <p style="margin-bottom:0;">If reps are delegated
              access to another teammate’s email inbox or calendar, or a group has shared access
              to an email account, reps can log emails and events to Salesforce from those shared
              Outlook sources. See <a href="https://help.salesforce.com/s/articleView?id=sales.app_for_outlook_user_shared_mailbox.htm&amp;release=264.0.0&amp;type=5" title="Sales reps can log emails and events to Salesforce from Outlook shared folders. For example, someone delegates access to their inbox or calendar to a teammate, or a group uses a shared email address such as info@company.com. Review the considerations about how the Outlook integration features work in shared folders.">Considerations for Outlook Shared Folders in Outlook Integration</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Draft Outlook emails using Salesforce email templates.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">Not available</td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">Available for the Outlook integration.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">See customers’ email privacy settings directly from Outlook.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">Not available</td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for the Outlook integration. </p>
            <p style="margin-bottom:0;">Without leaving Outlook, reps can see a
              contact or lead’s email privacy preferences from Lightning Experience.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Track whether events are calls, meetings, or other event types when adding an
            Outlook event to Salesforce.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">Not available</td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for the Outlook integration. </p>
            <p style="margin-bottom:0;">To improve your business reporting and
              sales processes, reps can classify Salesforce event types directly from
              Outlook.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Sync contacts and events.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">Available</td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">Available for Einstein Activity Capture.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Select contact sync directions.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">
            <p>Available</p>
            <ul>
              <li>Salesforce to Outlook</li>
              <li>Both Ways</li>
            </ul>
          </td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for Einstein Activity Capture with limitations. </p>
            <ul>
              <li>Outlook to Salesforce</li>
              <li>Salesforce to Outlook</li>
              <li>Both Ways</li>
            </ul>
            <p style="margin-bottom:0;">Contact capture (which is used for email insights and recommended connections)
              isn’t available when the Salesforce to Outlook sync direction is
              selected.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Select event sync directions.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">
            <p>Available</p>
            <ul>
              <li>Outlook to Salesforce</li>
              <li>Salesforce to Outlook</li>
              <li>Both Ways</li>
            </ul>
          </td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for Einstein Activity Capture with limitations. </p>
            <ul>
              <li>Outlook to Salesforce</li>
              <li>Salesforce to Outlook</li>
              <li>Both Ways</li>
            </ul>
            <p style="margin-bottom:0;">Event capture isn’t available when the Salesforce to Outlook sync direction is
              selected.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Let reps choose which contacts and events sync.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">
            <p>Available</p>
            <p style="margin-bottom:0;">Reps select which items sync using Microsoft Outlook
              categories.</p>
          </td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available with limitations; both products required.</p>
            <p>With Einstein Activity
              Capture sync, reps select the contacts that sync by moving them to a specific folder
              in Outlook. Reps can prevent events from syncing by creating a secondary Outlook
              calendar and moving events to it. (Only the default Outlook calendar syncs with
              Salesforce). Or if the private event sync option is disabled, reps can mark events
              as private.</p>
            <p style="margin-bottom:0;">Or, with the Outlook integration, for behavior similar to manual
              event sync, reps can manually add Outlook events and their attachments to Salesforce
              records. This feature is called logging. However, unlike event sync, when subsequent
              activity occurs for manually added events, corresponding updates aren’t made in
              Salesforce.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Sync repeating events.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">
            <p>Available with limitations</p>
            <p style="margin-bottom:0;">Supports syncing recurring events only (repeating
              events created or edited in Salesforce Classic).</p>
          </td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for Einstein Activity Capture with limitations.</p>
            <p style="margin-bottom:0;">Supports syncing
              event series sync only (repeating events created or edited in Lightning Experience
              or the Salesforce mobile app).</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Work with tasks.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">
            <p>Available</p>
            <p style="margin-bottom:0;">Reps can sync tasks or relate Outlook tasks to Salesforce records
              from the side panel.</p>
          </td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for the Outlook integration with limitations.</p>
            <p style="margin-bottom:0;">Reps can see their
              Salesforce task list and create, edit, or mark Salesforce tasks as complete, all
              from the side panel. However, task sync isn’t available, and reps can’t relate
              Outlook tasks to Salesforce records from the side panel.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Set contact sync filters.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">
            <p>Available</p>
            <p>Admins can filter contact sync by: </p>
            <ul>
              <li>Object and field</li>
              <li>Contact owner</li>
              <li>Contacts related to opportunities</li>
              <li>Contacts related to accounts</li>
              <li>Sync contacts users follow in Chatter</li>
            </ul>
          </td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for Einstein Activity Capture with limitations.</p>
            <p>Admins can filter
              contact sync by: </p>
            <ul>
              <li>Field</li>
              <li>Contact owner</li>
              <li>Sync contacts users follow in Chatter</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Set event sync filters.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">
            <p>Available</p>
            <p style="margin-bottom:0;">Admins can filter event sync by event end date.</p>
          </td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for Einstein Activity Capture.</p>
            <p>Admins can filter event sync by: </p>
            <ul>
              <li>End date</li>
              <li>Not including private events</li>
              <li>Not including event series (repeating events created in Lightning Experience,
                the Salesforce mobile app, or Outlook).</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Sync custom fields.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">Available</td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">Not available.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Customize how standard fields are mapped.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">Available</td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">Available for Einstein Activity Capture.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Remove deleted contacts from the other application automatically.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">Available</td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Not available. </p>
            <p style="margin-bottom:0;">Deleted contacts can impact your sales data. We recommend that
              reps update the Contact Status field to indicate when a contact has left a company,
              is deceased, and so forth, rather than deleting the contact.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Sync event attendees.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">Not available</td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">Available for Einstein Activity Capture.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">When events syncs from Outlook to Salesforce, sync any event attachments into
            Salesforce as well.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">Outlook event attachments sync to Salesforce.</td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">Not available.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">See email engagement feedback and access meeting scheduling features.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">Not available</td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">Available for an extra cost when customers upgrade from the Outlook integration
            to Inbox. When they do, customers get these advanced features and more from the same
            add-in. See <a href="https://help.salesforce.com/articleView?id=email_int_features.htm&amp;language=en_US" target="_blank">Outlook and Gmail Integration
              and Inbox Features</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Access Einstein Email Insights.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">Not available</td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available for Einstein Activity Capture.</p>
            <p style="margin-bottom:0;">Reps get critical sales context on
              relevant emails. Standard insights show up when, for example, a competitor is
              mentioned, pricing is discussed, or a meeting is requested. Paid Einstein Activity
              Capture users can create custom insights. See <a href="https://help.salesforce.com/s/articleView?id=sales.aac_standard_differences.htm&amp;release=264.0.0&amp;type=5" title="Einstein Activity Capture Standard is available for users who don’t have Performance or Unlimited editions or a Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence license. Einstein Activity Capture has a few differences depending on which version you use.">Differences Between Einstein Activity Capture Editions</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e156 ">Access Activity Metrics.</td>

          <td data-label="Salesforce for Outlook" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e159 ">
            <p>Not available</p>
            <p style="margin-bottom:0;">Only standard Sales Cloud reporting tools are
              available.</p>
          </td>

          <td data-label="Outlook Integration + Einstein&nbsp;Activity&nbsp;Capture" class="slds-cell-wrap" style="vertical-align:top;" headers="d162320e162 ">
            <p>Available with the paid version of Einstein Activity Capture. </p>
            <p style="margin-bottom:0;">Reps see a
              summary of sales activity from list views, page layouts, and reports. Admins can
              also use Activity Metrics fields to automate processes using Process Builder and
              triggers. See <a href="https://help.salesforce.com/s/articleView?id=sales.aac_standard_differences.htm&amp;release=264.0.0&amp;type=5" title="Einstein Activity Capture Standard is available for users who don’t have Performance or Unlimited editions or a Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence license. Einstein Activity Capture has a few differences depending on which version you use.">Differences Between Einstein Activity Capture Editions</a></p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Learn about the Support Differences Between Salesforce for Outlook (Retiring) and the Next-Generation Products](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_move_compare_support.htm&release=264.0.0&type=5 "To prepare for your move from Salesforce for Outlook, review the Outlook integration and Einstein Activity Capture systems requirements and supported Salesforce licenses and editions.")
- [Considerations for Running Outlook Integration and Salesforce for Outlook (Retiring) Simultaneously](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_n_ec_limits.htm&release=264.0.0&type=5 "While you can enable both the Outlook integration and the Salesforce for Outlook Side Panel in the same organization, users can’t run both Microsoft® integration features at the same time.")
- [How Salesforce Manages Sync Conflicts Between Products](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_sfo_sync_conflict.htm&release=264.0.0&type=5 "Learn how Salesforce manages conflicts when users are assigned to configurations for multiple products such as Einstein Activity Capture, Lightning Sync, and Salesforce for Outlook.")