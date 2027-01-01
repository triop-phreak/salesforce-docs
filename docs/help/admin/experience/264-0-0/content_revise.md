---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29ffdc3b2ed7cab28b0fdc4da74d9f1bd094bd0f0e1c5b8045c9425ecb03a359
title: Update Content Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/content_revise.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.content_revise.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa73a48760ed386ace7bc30de3a9e3a69cd21748f55e09eba244ff2190e70b89
description: Clicking a file name on any Salesforce CRM Content tab opens the content details page.
products:
  - Experiences
release: "264"
---
# Update Content Versions

Clicking a file name on any Salesforce CRM Content tab opens the content details page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34118e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34118e80 ">To add a version:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34118e80 "><samp class="parmname">Add Content</samp> checked in your library permission definition</td>

          </tr>
        </tbody>
      </table>

To publish a new version of the file and update its properties:

1. Click **Edit** | **Upload New Version**. This option does not appear for Web links or Google docs.
2. Click **Browse** to find and select the updated file.
3. As needed, update the **Title** and **Description** fields.
4. Fill out the Reason for change field. This text is included on the email notifications sent to subscribers and the version list on the content details page.
5. To publish the content on behalf of another author, choose that author from the dropdown list.
6. Tag your content. Your tagging permission depends on the tagging rule assigned to the library:
    - If the library does not have a tagging rule or if your administrator assigned the open tagging rule, you can enter tags in the Tags field. As you type a tag, Salesforce CRM Content autosuggests tags based on your My Recent Tags list and the Popular Tags section on the Libraries tab. The My Recent Tags list on the Contribute window shows the 20 tags that you used most recently. To add a tag, click it to automatically add it to the Tags field.
    - If your administrator assigned the guided tagging rule, you can choose from the list of suggested tags or enter a new tag. To add a suggested tag, click it to automatically add it to the Tags field.
    - If your administrator assigned the restricted tagging rule, you must choose from the list of suggested tags. When you select a tag, it turns green.
    - You can't change or delete tag names. You can remove tags from a document, but that doesn't delete the tag.
    - Tags are case insensitive. You can't have two tags with the same name even if they use different upper and lowercase letters. The case of the original tag is always used.
7. Update any custom fields as needed.
8. Click **Publish**.

Consider this information when creating or modifying a new version.

- You can't edit a file within Salesforce CRM Content. To edit a file, download it from Salesforce CRM Content to your computer, make your changes, then upload the updated version using the **Upload New Version** button.
- The Versions subtab on the content details page lists all content versions. The Recent Activity list on the Libraries tab also notifies users of new content versions.
- Contact Manager, Group, Professional, Enterprise, Unlimited, and Performance Edition customers can publish a maximum of 200,000 new versions per 24–hour period. Developer Edition and trial users can publish a maximum of 2,500 new versions per 24–hour period.