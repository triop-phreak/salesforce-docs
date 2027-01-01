---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c55cbfd6c0a352dbdcd74fc472faa8d96a82b6b16fef3542f130579c2f87cc9f
title: Create Quick Text Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/quick_text_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.quick_text_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e3a43d248eddbd9aa6f16deaf0924f9fdc44b1bc9ebc3bf7a6ded4093cb6a33
description: Create custom predefined messages to insert into emails, chats, tasks, events, and more. Quick text can include merge fields, line breaks, and special characters.
products:
  - Service Cloud
release: "264"
---
# Create Quick Text Messages

Create custom predefined messages to insert into emails, chats, tasks, events, and more. Quick text can include merge fields, line breaks, and special characters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d190195e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e61 ">To create quick text messages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e61 ">Create on quick text</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e61 ">To create a quick text folder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e61 ">Create on quick text</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e61 ">To share a quick text folder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e61 ">Owner of the folder OR Manage access on the folder</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e61 ">To manage and share all quick text folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e61 ">View Setup and Configurations AND Modify All Records on quick text</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select **Quick Text** to open the quick text tab.
    
    ![App Launcher with "quick text" entered into the search field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/quick_text/qt_app_launcher.png)
2. Optionally, create shareable folders to organize your quick text messages and create unique sets of messages for different business units or groups of users, like service and sales. You can create up to four levels of folders: one root folder and up to three subfolders.
    1. Click **New Folder**.
        
        ![New folder window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/quick_text/qt_new_folder.png)
    2. Name your folder and save it.
    3. Repeat these steps until you have all the folders you need. You can also create more later, or designate users to create them.
3. Click **New Quick Text** to create your first quick text message. If prompted, select a record type for the new message to customize access to it. Then click **Continue**.
    
    ![Quick Text tab with New Quick Text button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/quick_text/qt_create.png)
4. Add information about the quick text message.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:75%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190195e207">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190195e210">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e207 ">Quick Text Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e210 ">Enter a name that helps users understand when to use the message.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e207 ">Message</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e210 ">
                  <p>Enter the message that you want users to be able to insert into their
                    communications. You can include line breaks, lists, special characters, merge
                    fields, and up to 4,000 characters.</p>
                  <p style="margin-bottom:0;">Merge fields, like a contact name, help
                    you personalize your communications with customers. Quick text supports the
                    Salesforce Merge Language (SML) used in Salesforce Classic email templates,
                    not the Handlebars Merge Language (HML) used in Lightning Experience email
                    templates.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e207 ">Folder</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e210 ">
                  <p>Optionally, select a folder. This field is visible if:</p>
                  <ul>
                    <li><strong class="uicontrol">Share and organize quick text in folders</strong> is
                      enabled</li>
                    <li>The Folder field is added to the Quick Text record page layout</li>
                  </ul>
                  <p style="margin-bottom:0;">Users need access to the folder you select in order to view its quick
                    text messages. You can group quick text messages into folders—for
                    example, designating them as service or sales—and assign access
                    accordingly.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e207 ">Category</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e210 ">
                  <p>Select a category that indicates the message’s purpose. Categories can be
                    customized from the Quick Text object settings in the Object Manager in Setup.
                  </p>
                  <p style="margin-bottom:0;">In orgs created before Spring ’18 that enabled quick text in Salesforce
                    Classic, this field is required and a default Category is provided. In orgs
                    created after Spring ’18, this field is optional.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e207 ">Channel</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e210 ">
                  <p>Select the channels in which you want the message to be available. If you
                    don’t specify a channel, the message can’t be used. Depending on which features
                    are enabled in your org, these channels might be available.</p><a name="quick_text_create__quick_text_channels_list"><!-- --></a>
                  <ul id="quick_text_create__quick_text_channels_list">
                    <li>Email—for Email actions<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Quick text saved in the Email channel
                            for your use is available as a text shortcut in the Outlook and Gmail
                            integrations with Inbox. Shared quick text isn’t available in the
                            integrations.</div>
                        </div>
                      </div>
                    </li>
                    <li>Event—for Event actions</li>
                    <li>Internal—works with internal fields, like on the Change Status
                      action. This channel isn’t supported in Lightning Experience, though it
                      appears in the list.</li>
                    <li>Knowledge—for Knowledge articles in Lightning Experience</li>
                    <li>Chat—works with Chat in the Service Console</li>
                    <li>Messaging—works with Messaging in the Service Console</li>
                    <li>Phone—for the Log a Call action<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> In Salesforce Classic apps,
                            quick text is supported with Case Feed Log a Call actions in console
                            apps.</div>
                        </div>
                      </div>
                    </li>
                    <li>Portal—works in an Experience Cloud site or a customer portal. This
                      channel isn’t supported in Lightning Experience, though it appears in the
                      list.</li>
                    <li>Social—for social posts</li>
                    <li>Task—for Task actions</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e207 ">Include in reply recommendations</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e210 ">Visible only if Einstein Reply Recommendations is turned on. Select this
                  option to let Einstein recommend the message to support reps in the Einstein
                  Replies console component.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e207 ">Include in selected channels</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190195e210 ">Leave this option selected. It makes the message available in the channels
                  you selected. </td>

              </tr>
            </tbody>
          </table>
5. If you use merge fields, click **Preview** to review the message with data from records that you choose.
6. Click **Save**.

#### See Also

- [Insert and Use Quick Text](https://help.salesforce.com/s/articleView?id=service.quick_text_insert.htm&release=264.0.0&type=5 "Stop retyping the same message over and over, and save time. Use quick text to insert predefined messages on any standard or custom objects in Knowledge articles, Chats, Log a Call actions, emails, events, tasks, and social posts. After inserting a quick text message into a message field, you have the chance to tailor the text to your situation before sending it.")
- [Share Quick Text](https://help.salesforce.com/s/articleView?id=service.quick_text_share.htm&release=264.0.0&type=5 "You can share quick text with users, public groups, and more. The way you share quick text in Salesforce Classic and Lightning Experience is different. In Salesforce Classic, you can share individual quick text messages. In Lightning Experience, you share quick text using folders.")