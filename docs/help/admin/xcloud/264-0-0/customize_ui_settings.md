---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db33d2fee4eb2ae458acc2d78fd539f36e4a5848b2f2501284f665583e474b81
title: User Interface Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customize_ui_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customize_ui_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb7c29445745a38ba0a4755c75de719a47d932bbdc210b841b28f459b8990569
description: Modify your org’s user interface by enabling or disabling these settings.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# User Interface Settings

Modify your org’s user interface by enabling or disabling these settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The user interface settings vary according to which Salesforce edition you have.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65161e61">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65161e61 ">To modify user interface settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65161e61 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

## User Interface Settings

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.69135802469136%">
          <col style="width:75.30864197530865%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d65161e98">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d65161e101">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable Collapsible Sections</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">
              <p>With collapsible sections, users can collapse or expand sections on their
                record detail pages by using the arrow icon next to the section heading. When
                enabling collapsible sections, verify that your section headings are displayed for
                each page layout. Sections remain expanded or collapsed until the user changes the
                settings for that tab. If your org has enabled record types, Salesforce remembers a
                different setting for each record type.</p>
              <p style="margin-bottom:0;">This setting doesn't apply to Lightning
                record pages when Dynamic Forms is enabled on the page. This setting applies only
                to record pages in Salesforce Classic and to Lightning record pages that use the
                Record Detail component. The Dynamic Forms expand and collapse functionality takes
                precedence over the Enable Collapsible Sections setting.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Show Quick Create</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">
              <p>The Quick Create area on a tab home page helps users create a record quickly
                with minimal information. It appears by default on the tab home pages for leads,
                accounts, contacts, and opportunities. You can control whether the Quick Create area
                is displayed on all relevant tab home pages. </p>
              <p style="margin-bottom:0;">The Show Quick Create setting also
                affects whether users can create records from within the lookup dialog. Creating
                records in the lookup dialog is available only if Quick Create is available for
                your chosen record type. In addition, users always need the appropriate “Create”
                permission to use Quick Create even though it appears for all users.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable Hover Details</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">
              <p>Hover detail displays an interactive overlay containing record details. Details
                appear when users hover over a link to that record in the Recent Items list on the
                sidebar or in a lookup field on a record detail page. Users can quickly view
                information about a record before clicking to view or edit the record. The record’s
                mini page layout determines which fields are included in the hover details. Users
                can’t customize which fields appear. This option is enabled by default.</p>
              <p style="margin-bottom:0;">To view
                hover details for a record, users need the appropriate sharing access and
                field-level security access for the fields in the mini page layout.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable Related List Hover Links</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">Related list hover links appear at the top of record detail pages and custom
              object detail pages in Setup. Users can hover over a related list link to display
              the list and its number of records in an interactive overlay. Users quickly view and
              manage the related list items from the overlay. Users can also click a related list
              hover link to jump to the related list without having to scroll down the page. This
              option is enabled by default.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable Separate Loading of Related Lists</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">When enabled, users see primary record details immediately. As the related list
              data loads, users see a progress indicator. Separate loading can improve performance
              on record detail pages for orgs with large numbers of related lists. This option
              applies only to Salesforce Classic and is disabled by default. The options for
              separately loading related lists don’t apply to Visualforce pages, the Self-Service
              portal, or other pages for which you can’t control the layout.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable Separate Loading of Related Lists of External Objects</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">When enabled, related lists of external objects are loaded separately from
              primary record details and related lists of standard and custom objects. External
              objects behave similarly to custom objects, except that they map to data that’s
              stored outside your Salesforce org. It can take a while to retrieve data from an
              external system, depending on the network latency and availability of the external
              system. This option applies only to Salesforce Classic and is enabled by default.
              The options for separately loading related lists don’t apply to Visualforce pages,
              the Self-Service portal, or other pages for which you can’t control the
              layout.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable Inline Editing</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">
              <p>With inline editing, users can quickly edit field values, right on a record’s
                detail page. This option is enabled by default and applies to all users in your
                org.</p>
              <p style="margin-bottom:0;">To enable enhanced lists for profiles in particular, select
                <strong class="uicontrol">Enhanced Profile List Views</strong> in User Management
                Settings.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable Enhanced Lists</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">
              <p>Enhanced lists give you the ability to quickly view, customize, and edit list
                data to speed up your daily productivity. When enabled with the Enable Inline
                Editing setting, users can also edit records directly from the list, without
                navigating away from the page. This option is enabled by default.</p>
              <p style="margin-bottom:0;">To enable
                enhanced lists for profiles in particular, turn on Enhanced Profile List Views
                available in User Management Settings.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable the Salesforce Classic 2010 User Interface Theme</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">
              <p>This option isn’t related to Lightning Experience. In this case, Salesforce
                Classic refers to the newer version of Salesforce Classic, which is the interface
                that immediately precedes Lightning Experience. Enabling this option turns on the
                updated Salesforce Classic look and feel. Disabling it turns on the Salesforce
                Classic 2005 user interface theme —the <dfn>classic, classic</dfn> Salesforce
                interface. </p>
              <p>Some features, like Chatter, require the Salesforce Classic 2010 user
                interface theme. Disabling this theme automatically disables Chatter in both
                Salesforce Classic and Lightning Experience.</p>
              <p>Only users with supported
                browsers see the Salesforce Classic.</p>
              <p style="margin-bottom:0;">Salesforce Classic isn’t supported in
                portals or on the Console tab.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Disable Navigation Bar Personalization in Lightning
                Experience</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">When selected, users can’t add or reorder the items included in the navigation
              bar for any app. However, Salesforce recommends disabling navigation personalization
              per app instead. From Setup in Lightning Experience, go to the App Manager. For the
              desired app, select <strong class="uicontrol">App Options</strong>. Select <strong class="uicontrol">Disable
                end user personalization of nav items in this app</strong>. This option applies
              only to Lightning Experience.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Clear Workspace Tabs for Each New Console Session</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">
              <p>When selected, previously open workspace tabs aren’t loaded in new console
                sessions. From Setup in Lightning Experience, go to the App Manager, select the
                console app that you want, and then select <strong class="uicontrol">App Options</strong>.
                Select <strong class="uicontrol">Clear workspace tabs for each new console session</strong>.
                This option applies only to Lightning Experience and is disabled by
                default.</p>
              <p>Workspace tabs are restored when the browser page is refreshed, even
                when this option is enabled. But in Safari pages, workspace tabs aren’t restored
                upon refresh.</p>
              <p style="margin-bottom:0;">When this option is enabled, opening a new console session
                clears pinned and unpinned tabs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable Tab Bar Organizer</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">
              <p>The Tab Bar Organizer arranges tabs in the main tab bar to prevent horizontal
                scrolling of the page. The Organizer dynamically determines how many tabs Salesforce
                can show based on the width of the browser. It puts tabs that extend beyond the
                browser’s viewable area into a dropdown list.</p>
              <ul>
                <li>The Tab Bar Organizer isn’t available with the partner portal or Customer
                  Portal.</li>

                <li>The Tab Bar Organizer is only available with the Salesforce Classic. Orgs
                  using the Salesforce Classic can enable the feature, but it isn’t available to
                  users until the newer theme is also enabled.</li>

                <li>The Tab Bar Organizer isn’t available on Internet Explorer 6.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable Printable List Views</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">Printable list views let users easily print list views. If it’s enabled, users
              click the <strong class="uicontrol">Printable View</strong> link from any list view to open a
              new browser window, displaying the list view in a print-ready format. The link is
              located next to the Help for this Page link in the colored title bar of the
              page.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable sort by multiple columns in List Views</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">When selected, users can sort list views by up to five columns at a
              time.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable sort by multiple columns in Related Lists</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">When selected, users can sort related lists by up to five columns at a
              time.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Shared List view editing</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">When selected, users with the Create and Customize List Views permission can
              edit list views shared with them. If unselected, users have view-only access on the
              list views shared with them.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Remove list view inline edit dependencies on page
                layout</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">When selected, users can inline edit any field in a list view that they have
              edit access to, whether or not the field is included in the page layout. This option
              applies only to Lightning Experience and is unselected by default.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Make inline edits in list views with multiple record
                types</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">When selected, users can inline edit records in a list view that contains more
              than one record type. This option applies only to list views rendered with Lightning
              Web Components (LWC) in Lightning Experience and is unselected by default.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable Spell Checker on Tasks and Events</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">Available in all editions. Enables the Check Spelling button when users create
              or edit tasks or events. The spell checker analyzes the Description field on events
              and the Comments field on tasks.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable Customization of Chatter User Profile Pages</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">Enables administrators to customize the tabs on the Chatter user profile page,
              including adding custom tabs or removing default tabs. If disabled, users see the
              Feed and Overview tabs only.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Change Default Display Density Setting in Lightning
                Experience</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">This option isn’t related to Salesforce Classic, Experience Builder sites, or
              the Salesforce mobile apps. The display density controls field label alignment and
              the amount of space between page elements. Decide what the default is for your org
              on the Density Settings setup page. Users can choose their own display density at
              any time. You can’t override a user’s display density setting. Depending on which
              edition of Salesforce you have, your org’s default display setting varies. Two
              settings are available. The Comfy setting places the labels on the top of fields and
              has more space between page elements. Compact is a denser view with labels to the
              left of fields and less space between page elements. Display density setting impact
              varies if Salesforce Lightning Design System 2 (SLDS 2) is enabled.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Disable Lightning Experience Transition Admin Reminders</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">Salesforce displays a reminder every 45 days to admins (users with Modify All
              Data and Customize Application user permissions) working in Salesforce Classic with
              the countdown to the auto-activation of the Turn on Lightning Experience critical
              update. The reminder continues repeating until the admin turns on Lightning
              Experience or the update auto-activates. Salesforce also displays a series of
              suggested actions to admins in orgs where Lightning Experience isn’t turned on to
              help prepare orgs for when the Turn on Lightning Experience Critical Update is
              activated. When this setting is selected, the countdown reminder and the series of
              recommended actions don’t appear for any of the org’s admins.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Enable ICU formats for en_CA locale</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">After enabling ICU language and locale formats through a critical update, this
              setting also enables them for the English (Canada) locale.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e98 ">
              <strong class="uicontrol">Disable Google Chrome Storage Partitioning for Salesforce
                Domains</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e101 ">
              <p>When selected, Salesforce domains use unpartitioned storage in third-party
                contexts for users on Chrome 111 through 126 until September 3, 2024. After this
                date, Google’s storage partitioning is enabled regardless of the setting. See
                <a href="https://developers.google.com/privacy-sandbox/3pcd/storage-partitioning" target="_blank">Storage Partitioning</a> on Google’s Privacy
                Sandbox site.
              </p>
              <p><strong>Important</strong>: If you use this setting to opt out of Google
                Chrome storage partitioning, avoid upgrading to Chrome 127. Google’s deprecation
                trial ended for users on Chrome 127 on July 23, 2024. Storage partitioning is now
                enabled for these users regardless of the setting.</p>
              <p>When unselected, Google Chrome
                storage partitioning is enabled for Salesforce domains starting in Summer
                ’24.</p>
              <p style="margin-bottom:0;">This option is unselected by default for new and existing
                orgs.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Sidebar Settings

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.752475247524753%">
          <col style="width:75.24752475247524%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d65161e480">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d65161e483">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e480 ">
              <strong class="uicontrol">Enable Collapsible Sidebar</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e483 ">
              <p>The collapsible sidebar enables users to show or hide the sidebar on every page
                that normally includes it. When enabled, the collapsible sidebar is available to all
                users in your org, but each user can choose how to display the sidebar. Users can
                leave the sidebar visible, or they can collapse it and show it only when needed by
                clicking the edge of the collapsed sidebar. </p>
              <p>Call center users don’t see incoming
                calls if they collapse the sidebar.</p>
              <p style="margin-bottom:0;">If your org uses divisions, we recommend
                that you keep the sidebar pinned and visible so you always have access to the
                Divisions dropdown list.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e480 ">
              <strong class="uicontrol">Show Custom Sidebar Components on All
                Pages</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e483 ">
              <p>If you have custom home page layouts that include components in the sidebar,
                this option makes the sidebar components available on all pages for all org users.
                If you only want certain users to view sidebar components on all pages, grant those
                users the “Show Custom Sidebar On All Pages” permission.</p>
              <p style="margin-bottom:0;">If the Show Custom Sidebar Components on All Pages user
                interface setting is selected, the Show Custom Sidebar On All Pages permission
                isn’t available.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Calendar Settings

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d65161e541">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d65161e544">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e541 ">
              <strong class="uicontrol">Enable Home Page Hover Links for
                Events</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e544 ">
              <p>This option affects only Salesforce Classic. Enables hover
                links in the calendar section of the Home tab. On the Home tab,
                users can hover the mouse over the subject of an event to see
                the details of the event in an interactive overlay. This option
                is enabled by default. This checkbox only controls the Home tab;
                hover links are always available on other calendar views. </p>
              <p>The
                fields available in the event detail and edit overlays are
                defined in a mini page layout.</p>
              <p style="margin-bottom:0;">If you create all-day
                events, we recommend adding the All Day Event field to the
                events mini page layout.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e541 ">
              <strong class="uicontrol">Enable Drag-and-Drop Editing on Calendar
                Views</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e544 ">
              <p>This option affects only Salesforce Classic. You can’t
                disable drag-and-drop in Lightning Experience. Enables dragging
                of events on single-user, daily and weekly calendar views.
                Dragging allows users to reschedule events without leaving the
                page. This option is enabled by default. </p>
              <p style="margin-bottom:0;">Calendar views can
                load less quickly when this checkbox is enabled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e541 ">
              <strong class="uicontrol">Enable Click-and-Create Events on Calendar
                Views</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e544 ">
              <p>This option affects only Salesforce Classic. Lets users
                create events on day and weekly calendar views by
                double-clicking a specific time slot and entering event details
                in an interactive overlay. The fields available in the event
                detail and edit overlays are defined in a mini page layout.
              </p>
              <p style="margin-bottom:0;">Recurring events and multi-person events aren’t supported
                for click-and-create events on calendar views.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e541 ">
              <strong class="uicontrol">Enable Drag-and-Drop Scheduling on List
                Views</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e544 ">This option affects only Salesforce Classic. Lets users
              create events associated with records by dragging records from
              list views to weekly calendar views and entering event details
              in an interactive overlay. This option is disabled by default.
              The fields available in the event detail and edit overlays are
              defined in a mini page layout.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e541 ">
              <strong class="uicontrol">Enable Hover Links for My Tasks
                List</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e544 ">
              <p>This option affects only Salesforce Classic. Enables hover
                links for tasks in the My Tasks section of the Home tab and on
                the calendar day view. This option is enabled by default. Users
                can hover the mouse over the subject of a task to see the
                details of that task in an interactive overlay. </p>
              <p style="margin-bottom:0;">Your
                administrator can configure the information presented on these
                overlays.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e541 ">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.enable_japanese_imperial_calendar.htm&amp;release=264.0.0&amp;type=5" title="Display the imperial calendar for users with the Japanese (Japan) locale.">Enable
                Japanese Imperial Calendar for the Japanese
                Locale</a>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e544 ">This option affects Lightning Experience and the Salesforce
              mobile app. Enables the Japanese imperial calendar for users who
              use the Japanese locale.</td>

          </tr>
        </tbody>
      </table>

## Setup Settings

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.985507246376812%">
          <col style="width:71.01449275362319%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d65161e659">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d65161e662">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e659 ">
              <strong class="uicontrol">Enable Enhanced Page Layout
                Editor</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e662 ">When enabled, the enhanced page layout editor replaces the
              current interface for editing page layouts with a feature-rich
              WYSIWYG editor that includes several improvements.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e659 ">
              <strong class="uicontrol">Enable Streaming API</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e662 ">Enables Streaming API, which lets you receive notifications
              for changes to data that match a SOQL query that you define in a
              secure and scalable way. This field is selected by default. If
              your Salesforce edition has API access and you don’t see this
              checkbox, contact Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e659 ">
              <strong class="uicontrol">Enable Dynamic Streaming Channel
                Creation</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e662 ">Enables dynamic channel creation when using the generic
              streaming feature of Streaming API. When enabled, generic
              streaming channels get dynamically created when clients
              subscribe, if the channel hasn’t already been created. This
              field is selected by default. If your Salesforce edition has API
              access and you don’t see the checkbox, contact
              Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e659 ">
              <strong class="uicontrol">Enable “Delete from Field History” and “Delete
                from Field History Archive” User
                Permissions</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e662 ">Enables the user permissions that allow you to delete field
              history and field history archive records. This field isn’t
              selected by default.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e659 ">
              <strong class="uicontrol">Enable Custom Object
                Truncate</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e662 ">Enables truncating custom objects, which permanently
              removes all the records from a custom object while keeping the
              object and its metadata intact for future use.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e659 ">
              <strong class="uicontrol">Enable Improved Setup User
                Interface</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e662 ">When disabled, users with Salesforce Classic access their
              personal settings from the Setup menu. When enabled, users with
              Salesforce Classic access their personal settings from the My
              Settings menu, accessible from the username menu. The Setup link
              is also moved from the username menu to the App Menu. If you
              change this setting, be sure to notify all users in your
              org.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e659 "><strong class="uicontrol">Enable Advanced Setup Search</strong>
              (Beta)</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e662 ">
              <p>When enabled, users can search for Setup pages, custom
                profiles, permission sets, public groups, roles, and users from
                the sidebar in Setup. When disabled, users can search for Setup
                pages only.</p>
              <ul>
                <li>Advanced Setup Search is in beta; it’s production quality
                  but has known limitations.</li>
                <li>Some searchable items (such as permission sets) aren’t
                  available in some editions. Users can’t search for items
                  that aren’t included in their edition.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e659 ">
              <strong class="uicontrol">Use custom address fields</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e662 ">
              <p>When enabled, the Address custom field type is available in
                Object Manager. For more information, see <a href="https://help.salesforce.com/s/articleView?id=platform.fields_caf.htm&amp;type=5&amp;language=en_US" target="_blank">Custom Address Fields</a> in
                Salesforce Help. </p>
              <p>Before you enable custom address fields,
                review these important considerations.</p>
              <ul>
                <li>This feature can’t be disabled.</li>
                <li>This feature has limitations. For details, see <a href="https://help.salesforce.com/s/articleView?id=platform.fields_caf_requirements.htm&amp;type=5&amp;language=en_US" target="_blank">Custom Address Fields
                    Requirements and Limitations</a> in Salesforce
                  Help.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Advanced Settings

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d65161e807">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d65161e810">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e807 ">
              <strong class="uicontrol">Activate Extended Mail Merge</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e810 ">
              <p>Enables Extended Mail Merge for your org. When selected, the Mass Mail Merge
                link is available in the Tools area on the home pages for accounts, contacts, and
                leads. Also, single mail merges requested from the Activity History related list on
                a record are performed using Extended Mail Merge functionality.</p>
              <p style="margin-bottom:0;">Before users
                create mail merge documents using Extended Mail Merge, admins must set up the
                feature. First, from Setup, in the Quick Find box, enter <kbd>User
                  Interface</kbd>, and then select <strong class="uicontrol">User Interface</strong>.
                Under the Advanced section, select Enable Extended Mail Merge. Admins can indicate
                whether they want all users’ mail merge documents to be saved to Salesforce
                Documents, or only documents over 3 MB. After the feature is enabled, admins must
                create mail merge templates in Microsoft® Word, and upload mail merge templates to
                Salesforce.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e807 ">
              <strong class="uicontrol">Always save Extended Mail Merge documents to the
                Documents tab</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e810 ">Mail merge documents generated using Extended Mail Merge are added to the
              user’s documents folder on the Documents tab, rather than delivered as email
              attachments. Users are sent confirmation emails when their mail merge requests have
              been completed. Those emails include links for retrieving generated documents from
              the Documents tab. These documents count against your org’s storage limits.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e807 "><strong class="uicontrol">Use Error Console for error reporting in Lightning
                Experience</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e810 ">
              <p>Enables the Error Console for Lightning Experience in your org.</p>
              <p style="margin-bottom:0;">When this
                feature is enabled, recent warnings and non-fatal errors are listed in the Error
                Console panel, instead of interrupting users with an error dialog. Fatal errors
                still trigger error dialogs. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_errors_error_console.htm&amp;release=264.0.0&amp;type=5" title="When enabled, the Error Console captures and shows component and page errors without interrupting your work in Salesforce. The console collects non-fatal errors so you can see them when it’s convenient for you, and they don’t require interaction. Fatal errors still show in error windows that you must dismiss before continuing. The Error Console also collects fatal errors for later inspection.">View Errors in the Error Console</a> for details.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Visualforce Settings

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d65161e889">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d65161e892">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e889 ">
              <strong class="uicontrol">Use SLDS 2 for pages that include &lt;apex:slds&gt; when an SLDS 2 theme is
                active</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e892 ">
              <p>When selected, Visualforce pages that include
                <code>&lt;apex:slds&gt;</code> use the SLDS 2 stylesheet when the org activates
                an SLDS 2 theme.
              </p>
              <p style="margin-bottom:0;">For Visualforce pages to use SLDS 2, you must select this setting <em>and</em> enable an SLDS 2
                theme in your org, as described in <a href="https://help.salesforce.com/s/articleView?id=xcloud.brand_activate_theme.htm&amp;type=5&amp;language=en_US" target="_blank">Activate a Theme</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.brand_create_custom_theme.htm&amp;type=5&amp;language=en_US" target="_blank">Create a Custom Theme</a>. Then use the
                <code>&lt;apex:slds&gt;</code> tag in your Visualforce page, as described in
                <a href="https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_styling_slds.htm" target="_blank">Using the Lightning Design System</a> in the
                <cite>Visualforce Developer Guide</cite>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e889 ">
              <strong class="uicontrol">Set the default value of the escape attribute in
                &lt;apex:sectionHeader&gt; components to
                false</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d65161e892 ">
              <p>When selected, the default value of the <code>escape</code> attribute in
                <code>&lt;apex:sectionHeader&gt;</code> components is set
                to <code>false</code>. If <code>escape</code> is set to <code>false</code>, sensitive
                HTML and XML characters aren’t escaped in the output that <code>&lt;apex:sectionHeader&gt;</code> generates for the <code>description</code> attribute. These markup characters are
                evaluated.
              </p>
              <p>The setting is unselected by default. When unselected, the <code>escape</code> attribute in <code>&lt;apex:sectionHeader&gt;</code> components isn’t set to a value. In this case,
                the <code>description</code> attribute allows commonly
                used, secure HTML elements. Uncommon HTML elements, insecure attributes, and
                JavaScript are removed.</p>
              <p>To override the default
                behavior on an individual <code>&lt;apex:sectionHeader&gt;</code> component, explicitly set
                the <code>escape</code> attribute on
                that component.</p>
              <p style="margin-bottom:0;"><strong>Caution</strong>: Selecting this setting makes pages containing
                <code>&lt;apex:sectionHeader&gt;</code>
                vulnerable to cross-site scripting (XSS) attacks. We recommend
                that you keep this setting unselected.
              </p>
            </td>

          </tr>
        </tbody>
      </table>