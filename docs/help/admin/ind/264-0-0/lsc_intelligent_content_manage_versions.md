---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0a34c6f7d66022070f76bcd1ea3e7e5f31cb43b60f6d8d4747a29dd5998fe51
title: Update and Manage Presentation Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_manage_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_manage_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0360ecadda4e5d384c8598df411deca42db4b2125e3b61e2516b3dda434264f7
description: Create new versions of existing presentations. Upload new presentation files, remove old content, or reorder the pages.
products:
  - Life Sciences
release: "264"
---
# Update and Manage Presentation Versions

Create new versions of existing presentations. Upload new presentation files, remove old content, or reorder the pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193980e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193980e66 ">To upload new pages and manage presentation versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193980e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note When you update presentation content from the Admin Console, you must upload the entire presentation file again. To update individual pages, use the Content Management REST API.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Intelligent Content**, and then select **Presentations**.
3. Sort or filter the list to find the presentation that you want to update, and then click **Upload**.
4. Select the new presentation ZIP files or PDF to upload.
5. After Salesforce validates your selected files, click **Next**.
6. Under Presentation Pages, in the Page to Update column, select the existing presentation page to map the new file to.
    
    If the page names match, the new file is mapped to the existing presentation page automatically.
7. If needed, apply products and messages, reorder the pages, update page names, and update which pages are mandatory.
8. Click **Next**.
9. Adjust the presentation settings, if necessary.
10. Save your changes.
    
    Uploading new presentation files increases the number of presentation and page versions automatically and deactivates the previous versions.

#### See Also

- [_Life Sciences Cloud Developer Guide_: Content Management](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/life_sciences_content_management_intro.htm)