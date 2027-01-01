---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40b7235d117408e95c1ed8c39bafa223724c5442ffe66f1f27bba8d30add9a0f
title: Contribute Web Links to Salesforce CRM Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/content_links_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.content_links_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99c50166e9f649ebd84cd05e0d73d1f71d2b794af0b1d82310f1355c3636a7ff
description: Classify and publish a Web link in Salesforce CRM Content.
products:
  - Experiences
release: "264"
---
# Contribute Web Links to Salesforce CRM Content

Classify and publish a Web link in Salesforce CRM Content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44776e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44776e80 ">To publish Web links in Salesforce CRM Content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44776e80 ">
              <p><samp class="parmname">Manage Libraries</samp> checked in your library permission
                definition</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><samp class="parmname">Add Content</samp> checked in your library
                permission definition </p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click the **Libraries** tab.
2. To add a link, click **Contribute** | **Do you want to link to a website instead?**, then enter the URL, and click **Contribute**. To publish a link that is already in your private library, click the **My Private Files** tab, locate the link, and click **Publish**.
3. Assign a title and description to your Web link.
4. Choose a library. This library becomes the managing (home) library, meaning that the Web link can be shared with another library but its content details page can only be edited by a user with relevant permissions in the managing library. If you do not want the link to be visible to other users in your organization, choose **Save in my private library**.
5. Optionally, choose a language. If multi-language support is enabled, the Language dropdown list is displayed. If you do not choose a language, Salesforce associates your content with your personal language setting. If users restrict their content searches to a particular language, only content associated with that language is displayed in the search result set.
6. To publish the content on behalf of another author, choose that author from the dropdown list.
7. Tag your content. Your tagging permission depends on the tagging rule assigned to the library:
    
    - If the library does not have a tagging rule or if your administrator assigned the open tagging rule, you can enter tags in the Tags field. As you type a tag, Salesforce CRM Content autosuggests tags based on your My Recent Tags list and the Popular Tags section on the Libraries tab. The My Recent Tags list on the Contribute window shows the 20 tags that you used most recently. To add a tag, click it to automatically add it to the Tags field.
    - If your administrator assigned the guided tagging rule, you can choose from the list of suggested tags or enter a new tag. To add a suggested tag, click it to automatically add it to the Tags field.
    - If your administrator assigned the restricted tagging rule, you must choose from the list of suggested tags. When you select a tag, it turns green.
    - You can't change or delete tag names. You can remove tags from a document, but that doesn't delete the tag.
    - Tags are case insensitive. You can't have two tags with the same name even if they use different upper and lowercase letters. The case of the original tag is always used.
8. If multiple record types are available, choose one from the dropdown list. The record type determines which custom fields appear for you to categorize and define your content.
9. After completing the custom fields, click **Publish** or **Save**.