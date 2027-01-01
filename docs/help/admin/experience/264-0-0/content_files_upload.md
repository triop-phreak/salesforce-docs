---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37121d726423881501fab991a0882da0688ea5f5220672affb53172ac36526d4
title: Publish Files to Libraries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/content_files_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.content_files_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92f3b49cceb78552848676084cfa629d167fef747da078d9c4f355c0acafca16
description: To publish files to libraries you can upload them from your computer, contribute them from your private library to a shared library, or share them from Chatter.
products:
  - Experiences
release: "264"
---
# Publish Files to Libraries

To publish files to libraries you can upload them from your computer, contribute them from your private library to a shared library, or share them from Chatter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28904e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28904e80 ">To upload and publish files to a public library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28904e80 ">
              <p><samp class="parmname">Manage Libraries</samp> checked in your library permission
                definition</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><samp class="parmname">Add Content</samp> checked in your library
                permission definition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28904e80 ">To upload and save files to a private library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28904e80 ">None</td>

          </tr>
        </tbody>
      </table>

1. On the **Libraries** tab, do one of the following:
    
    - To upload a file, click **Contribute** and choose a file from your local drive.
    - To publish files from your private library, click the **My Private Files** tab, select one or multiple files, and click **Publish Selected**.
2. Enter a title for each file. Optionally, enter descriptions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
    
    Note If you download multiple content files, file names that include special characters change to that file's version ID in the .zip file.
3. If you add a file that you uploaded, choose either **Save in my private library** or **Publish to a shared library**. If you choose the second option, select a library. The selected library becomes the managing (home) library. You can share content in the managing library with another library but only if it is revised by a user with author permissions in the managing library.
4. Optionally, choose a language. If multi-language support is enabled, the Language dropdown list is displayed . If you do not choose a language, Salesforce associates your content with your personal language setting. If users restrict their content searches to a particular language, only content associated with that language is displayed in the search result set.
5. To publish the content on behalf of another author, choose that author from the dropdown list.
6. Tag your content. Your tagging permission depends on the tagging rule assigned to the library:
    
    - If the library does not have a tagging rule or if your administrator assigned the open tagging rule, you can enter tags in the Tags field. As you type a tag, Salesforce CRM Content autosuggests tags based on your My Recent Tags list and the Popular Tags section on the Libraries tab. The My Recent Tags list on the Contribute window shows the 20 tags that you used most recently. To add a tag, click it to automatically add it to the Tags field.
    - If your administrator assigned the guided tagging rule, you can choose from the list of suggested tags or enter a new tag. To add a suggested tag, click it to automatically add it to the Tags field.
    - If your administrator assigned the restricted tagging rule, you must choose from the list of suggested tags. When you select a tag, it turns green.
    - You can't change or delete tag names. You can remove tags from a document, but that doesn't delete the tag.
    - Tags are case insensitive. You can't have two tags with the same name even if they use different upper and lowercase letters. The case of the original tag is always used.
7. If multiple record types are available, choose one from the dropdown list. The record type determines which custom fields appear for you to categorize and define your content.
8. After completing the custom fields, click **Publish** or **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note

- Unique values in custom fields that are set for the first version of a file aren't included if you upload a new version. You can set the unique values in the new version as long as they aren't the same as a previous version.
- Files published to a shared library are added to your Files tab and available to other Chatter users in your organization. Files published to your private library are added to your Files tab, but are private and not shared with anyone.
- Contact Manager, Group, Professional, Enterprise, Unlimited, and Performance Edition customers can publish a maximum of 200,000 new versions per 24–hour period. Developer Edition and trial users can publish a maximum of 2,500 new versions per 24–hour period.