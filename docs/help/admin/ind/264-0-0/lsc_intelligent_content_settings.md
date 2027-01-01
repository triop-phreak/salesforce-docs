---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf9df3a377cac65fb69f7d00a800f2b51f4fa18f10c299cd7f5a1918da6857a0
title: Configure Presentation Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f21c822b4aa29e6b7faabe8d914250d2cf862415cef145f15937d96cbac23175
description: Presentation settings help to manage how your field users can find, share, and work with presentations in the content library and the presentation player. Manage data tracking, feedback capture, search settings, sharing settings, and so on. For granular control, apply settings for the entire org, for certain profiles, or for specific users.
products:
  - Life Sciences
release: "264"
---
# Configure Presentation Settings

Presentation settings help to manage how your field users can find, share, and work with presentations in the content library and the presentation player. Manage data tracking, feedback capture, search settings, sharing settings, and so on. For granular control, apply settings for the entire org, for certain profiles, or for specific users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132319e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e66 ">To adjust presentation settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Intelligent Content**, and then select **Presentation Settings**.
3. Select how to apply settings.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
    
    Tip Start by applying settings at the org level. Then, customize settings for specific profiles or roles, such as Field Sales Representatives or Medical Science Liaisons. Apply settings at the user level only when it's necessary.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d132319e120-option" id="d132319e124">Org Default</th><td style="vertical-align:top;" headers="d132319e120-desc d132319e124">Applies settings for all users unless you make more specific assignments.</td></tr><tr class=""><th style="vertical-align:top;" headers="d132319e120-option" id="d132319e133">Profile</th><td style="vertical-align:top;" headers="d132319e120-desc d132319e133">Applies settings only for the profiles that you select and overrides the org default.</td></tr><tr class=""><th style="vertical-align:top;" headers="d132319e120-option" id="d132319e142">User</th><td style="vertical-align:top;" headers="d132319e120-desc d132319e142">Applies settings only for the user that you select and overrides all other assignments.</td></tr></tbody></table>
4. Under Search Settings, configure these settings to determine how users can search in the content library.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e170">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e173">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e170 ">Use advanced search for accounts</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e173 ">Show Advanced Search filters and search options in the content library to help users
                  find accounts based on presentation details. See <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_set_account_search.htm&amp;release=264.0.0&amp;type=5" title="Customize how users find and manage accounts by configuring various settings in the Admin Console. You can define search criteria and results and adjust the appearance and behavior of search options. You can manage this setup at both the org and profile levels, and further refine it by record type.">Account Search</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e170 ">Presentation Search Field</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e173 ">
                  <p>Select the standard field, custom text field, or formula field on the Presentation
                    object that's used for keyword searches in the content library.</p>
                  <p style="margin-bottom:0;">With formula fields,
                    users can use multiple criteria in a single search. For example, create a formula field
                    that combines multiple values such as name and language into a single searchable
                    string.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e170 ">Presentation Page Product Search Field</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e173 ">
                  <p>To extend keyword search capabilities, select which field on the Presentation Page
                    Product object is searchable.</p>
                  <p style="margin-bottom:0;">You can use a record-triggered flow to update a custom
                    field with values such as page properties, linked products, or key messages. See <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_expand_search.htm&amp;release=264.0.0&amp;type=5" title="Extend search results to make it easier for users to find presentations in the content library. Set up a custom text field to store searchable values, and use a record-triggered flow to populate it. In the content library, users can search by page properties, linked products, and key messages.">Expand Presentation Search Capabilities</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e170 ">Use Data Cloud to search presentation content</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e173 ">Use a Data 360 search index so that users can find relevant presentations by using
                  phrases and related concepts to search presentation content. See <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_search_file_content.htm&amp;release=264.0.0&amp;type=5" title="Expand your search beyond just presentation names and metadata properties. Use Data 360 to create an index of searchable strings from your presentation content. In the content library, your field users can find presentations by searching within presentation content and see why presentations match their search terms.">Smart Content Search</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e170 ">Search Index API Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e173 ">Enter the API name of the Data 360 search index that you created for searching
                  presentation content. See <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_smart_content_search.htm&amp;release=264.0.0&amp;type=5" title="Use Data 360 to create a vector search index of searchable strings from your presentation content.">Set Up Smart Content Search</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e170 ">File Types to Index</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e173 ">Select the file types to index for searching presentation content with Data 360.
                  PDFs are indexed automatically, and each additional type consumes extra storage. To
                  maximize search potential, we recommend indexing HTML files.</td>

              </tr>
            </tbody>
          </table>
5. Under Targeted Presentation Settings, configure these settings as needed.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e291">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e294">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e291 ">Show Next Best Message</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e294 ">Show suggested presentations in the content library based on the Next Best Messages
                  suggested for an account. Users see other presentations that have the same assigned
                  product messages. See <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_message.htm&amp;release=264.0.0&amp;type=5" title="Next Best Message provides tailored and relevant messages for each product associated with an account. These recommendations are dynamically generated based on real-time data, allowing field sales teams to provide this information during visits with their customers.">Next Best Message</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e291 ">Targeting Context</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e294 ">
                  <p>Select the behavior for targeted presentations.</p>
                  <ul>
                    <li><strong class="uicontrol">Warn</strong> shows users which presentations are targeted while
                      providing access to other presentations.</li>

                    <li><strong class="uicontrol">Restrict</strong> shows users only targeted presentations.</li>

                  </ul>
                  <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_presentation_targeting.htm&amp;release=264.0.0&amp;type=5" title="To help field users see the right materials and show content to the right audiences, target presentations to specific accounts and territories. Guide users to the most appropriate presentations for their context, or show users only presentations that are specifically targeted. Show warnings if sales reps add accounts that aren’t targeted to a presentation, or prevent reps from adding accounts that aren’t targeted.">Set Up Presentation Targeting</a>.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Under Presentation Player Settings, select or deselect the options to determine how sales reps can see and interact with content in the presentation player.
    
    To make sure that sales reps can easily access the presentation player menu, we recommend enabling these settings at the org level.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e375">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e378">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e375 ">Show page name in presentation player</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e378 ">To improve navigation and clarity, show the page title instead of the page
                  number.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e375 ">Use drawing tools in presentation player</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e378 ">Users can annotate or draw to circle or highlight content during
                  interactions.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e375 ">Use laser pointer in presentation player</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e378 ">Users can point to content by using a virtual laser pointer.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e375 ">Show icon to open player menu</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e378 ">
                  <p>Show an icon to open the presentation player. </p>
                  <p style="margin-bottom:0;">When you don't show an icon, users
                    swipe or tap to open the menu. In each presentation's details, use the Player
                    Gesture and Side field to select the side of the page and the motion that opens the
                    menu.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Under Content Library Settings, configure these settings as needed to determine how sales reps can work with presentations in the content library.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e447">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e450">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e447 ">Create custom presentations</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e450 ">
                  <p>Users can create custom presentations in the content library by using approved pages
                    from HTML presentations.</p>
                  <p style="margin-bottom:0;">To create custom presentations, users require create and edit
                    access on the Presentation and Presentation Linked Page objects.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e447 ">Collapse content categories</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e450 ">To improve navigation, organize the content library into collapsible categories
                  based on the topics that you define.</td>

              </tr>
            </tbody>
          </table>
8. Under Tracking Settings, configure these settings as needed.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e501">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e504">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e501 ">Use geolocation tracking</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e504 ">Capture the GPS location where the field user delivered the presentation.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e501 ">Pause tracking when player launches</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e504 ">
                  <p>Pause tracking automatically when a presentation starts so that you don't capture
                    metrics during training sessions. Field users can select the play icon in the presentation
                    player to start tracking metrics again.</p>
                  <p style="margin-bottom:0;">Field users can also preview presentations in
                    the content library to review content without tracking metrics.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e501 ">Turn off participant tracking</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e504 ">
                  <p>Don't capture metrics when participants view content on an Experience Cloud site,
                    including the content viewed, the time spent on each page, and the products or messages
                    presented, and in-content interaction data.</p>
                  <p style="margin-bottom:0;">This setting is useful for organizations
                    with privacy or compliance requirements or for use cases where there aren't specific
                    participants.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e501 ">Turn off presenter tracking</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e504 ">
                  <p>Don't capture metrics when a logged-in Salesforce user presents content, including
                    the content presented, the time spent on each page, and the pages shown, and in-content
                    interaction data.</p>
                  <p style="margin-bottom:0;">This setting is useful for organizations with relevant privacy
                    requirements or for training or internal use cases.</p>
                </td>

              </tr>
            </tbody>
          </table>
9. Under Access Control Settings, configure these settings as needed.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e577">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e580">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e577 ">Lock presentation</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e580 ">Prevent other admins from editing or deactivating presentations and their pages
                  after the presentation is finalized.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e577 ">Lock player on mobile</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e580 ">
                  <p>Automatically lock the presentation player on mobile devices during face-to-face
                    visits. Healthcare professionals (HCPs) can handle field users' devices and navigate the
                    presentation without accessing other parts of the app. </p>
                  <p style="margin-bottom:0;">To unlock the presentation
                    player, field users enter their PIN code.</p>
                </td>

              </tr>
            </tbody>
          </table>
10. Under Share Settings, configure these settings to determine how field users can share presentations with HCPs.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e631">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e634">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e631 ">Send presentations as email attachments</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e634 ">
                  <p>Users can share presentations as email attachments and select the specific pages to
                    include. To review the presentation content, HCPs download email attachments.</p>
                  <p>In each
                    presentation's details, select <strong class="uicontrol">Send presentation by email</strong>. The
                    presentation files must also include a PDF version of the presentation.</p>
                  <p style="margin-bottom:0;">Sending
                    presentations as attachments is supported only in the Life Sciences Cloud mobile
                    app.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e631 ">Send presentations as email links</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e634 ">Users can share presentations as unique links in email content. HCPs can see the
                  latest version of the presentation content in the Digital Experience site that you specify
                  without downloading email attachments. See <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_send_as_link.htm&amp;release=264.0.0&amp;type=5" title="Help your users improve engagement with healthcare professionals (HCPs) by sending presentations as secure links. Field users can select multiple presentations and embed links automatically into approved email templates, and HCPs can review presentations in a dedicated portal without downloading email attachments. Links reflect the latest version of the presentation and expire after a defined amount of time, so HCPs know they’re seeing the most up-to-date content. Rich engagement data—including pages viewed, time spent per page, and the HCP’s navigation path—helps you to optimize presentations for future interactions.">Send Presentations as Links</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e631 ">Days Until Link Expires</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e634 ">
                  <p>When field users send presentations as email links, presentation links are valid
                    only for the number of days that you specify.</p>
                  <p style="margin-bottom:0;">Access to presentations is also controlled
                    by the presentation’s activation and expiration date, status, and any other visibility
                    rules.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e631 ">Digital Experience Site URL</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e634 ">When field users send presentations as email links, HCPs view presentations in this
                  Digital Experience site. See <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_experience_cloud_site.htm&amp;release=264.0.0&amp;type=5" title="Provide healthcare professionals (HCPs) with secure, token based access to a dedicated portal for reviewing presentations. When field users share presentations as email links, HCPs can view content in the presentation player without logging in or downloading attachments. In your Experience Cloud site, HCPs always see the latest version of the presentation content, and Life Sciences Cloud for Customer Engagement tracks presentation metrics and engagement data.">Create an Experience Cloud Site for Presentations</a></td>

              </tr>
            </tbody>
          </table>
11. Under Feedback Settings, select or deselect these options to configure how field users can capture HCP feedback and complete surveys during or after presentations.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e723">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132319e726">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e723 ">Capture feedback in player menu</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e726 ">Users can capture the HCP's feedback for a page by using thumbs up and thumbs down
                  icons in the presentation player menu.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e723 ">Capture feedback on presentation screen</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e726 ">
                  <p>Users can capture the HCP's feedback by tapping or clicking the page in the
                    presentation player. A flash indicates captured feedback without interrupting the
                    presentation flow.</p>
                  <p style="margin-bottom:0;">In each presentation's details, use the Content Feedback Side field
                    to select the side of the page where users can capture feedback.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e723 ">Retake survey</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e726 ">Users can open a survey that was completed previously and collect a new, independent
                  set of responses for each interaction. Previous responses are stored for historical
                  context.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e723 ">Retake survey and copy last response</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132319e726 ">Users can open a survey that was completed previously with the most recent responses
                  prepopulated to reduce data entry. Then, users update or confirm the data before
                  submitting the new response. Previous responses are stored for historical context.</td>

              </tr>
            </tbody>
          </table>
12. Save your changes.