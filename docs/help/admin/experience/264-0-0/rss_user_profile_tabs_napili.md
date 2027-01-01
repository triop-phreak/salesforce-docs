---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0b3008da83983a48e0252002e7311623d1d2d22aa58d27bf5d53ea68449ba8c
title: User Profile Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_user_profile_tabs_napili.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_user_profile_tabs_napili.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68ff5e2a306627ab79577e582620286e65885b64921a71e24f9db6a8f08edfb6
description: The User Profile Tabs component lets users see their feed and cases on their profile. They can also post to their feed directly from their profile. When viewing another user’s profile, they see the user’s activity but not their cases.
products:
  - Experiences
release: "264"
---
# User Profile Tabs

The User Profile Tabs component lets users see their feed and cases on their profile. They can also post to their feed directly from their profile. When viewing another user’s profile, they see the user’s activity but not their cases.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

On desktops and tablets, users see a list view of up to 25 of their most recent cases. They can sort columns in the list and click the case number to view the details of that case. Navigation arrows let them click through the list of cases when there are multiple pages. On mobile devices, the view is optimized and users scroll through a list of cases and select a case to see its details.

1. Select the **User Profile Tabs** component in the page you're configuring.
2. In the property editor, configure the properties for the component:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12070e73">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12070e76">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e73 ">
                  <samp class="parmname">User ID</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e76 ">The system supplies this value. Don’t update this
                  field.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e73 ">
                  <samp class="parmname">Feed Tab Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e76 ">
                  <span id="rss_user_profile_tabs_napili__feed_tab_label_desc"><a name="rss_user_profile_tabs_napili__feed_tab_label_desc"><!-- --></a>Enter the text you want to
                    display on the tab that users select to view a user’s
                    Chatter feed. The default text is
                    <kbd>Feed</kbd>.</span>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e73 ">
                  <samp class="parmname">Cases Tab Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e76 ">
                  <span id="rss_user_profile_tabs_napili__cases_tab_label_desc"><a name="rss_user_profile_tabs_napili__cases_tab_label_desc"><!-- --></a>Enter the text you want to
                    display on the tab that users select to view their
                    cases. This only displays for users on their own
                    profile. The default text is
                    <kbd>Cases</kbd>.</span>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e73 ">
                  <samp class="parmname">Case Filter Name or ID</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e76 ">
                  <p>Enter the name of the list view that displays cases.
                  </p>
                  <p style="margin-bottom:0;">By default, the template uses the AllOpenCases view,
                    which lets users view any open cases that they have
                    permission to see. Configure sharing to ensure that
                    users see only cases that belong to them. Alternatively,
                    you can use another pre-defined list view or create a
                    custom list view.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e73 ">
                  <samp class="parmname">Header Title</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e76 ">Enter the text for the label that appears at the top of
                  the list of cases. The default for this field is
                  <samp class="parmname">My Cases</samp>.
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e73 ">
                  <samp class="parmname">Create Case Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e76 ">Enter the text you want to display on the button that
                  users can click to create a case. The default text is
                  <samp class="parmname">Create Case</samp>.
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e73 ">
                  <samp class="parmname">Show All Updates as the Default Feeds
                    Filter</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12070e76 ">
                  <span id="rss_user_profile_tabs_napili__show_record_activity_desc"><a name="rss_user_profile_tabs_napili__show_record_activity_desc"><!-- --></a>When this box is
                    selected, the feed automatically defaults to the All
                    Feeds filter. If it isn't selected, the feed defaults to
                    the Posts Created by this User filter.</span>
                </td>

              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample User Profile Tabs component:

![Cases in User Profile Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/napili_user_profile_tabs.png)

Case list viewed on a mobile device:

![Case list for mobile device](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/mobile_view_cases.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")