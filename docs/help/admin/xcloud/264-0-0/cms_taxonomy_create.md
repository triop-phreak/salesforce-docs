---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e982217fa53496c929a9443e90aa05e4364e4abb907f4afde0021fca97b48a8
title: Create a Content Taxonomy and Manage Terms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_taxonomy_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_taxonomy_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38b924a8ce6982d26e3802ec20ca40ce2700edd994a191af5275658a23f5d5c1
description: Each org can have one, overarching content taxonomy. Create a new taxonomy, or use Data Loader to import an existing taxonomy. Then, add, edit, delete, and view terms in a content taxonomy.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Create a Content Taxonomy and Manage Terms

Each org can have one, overarching content taxonomy. Create a new taxonomy, or use Data Loader to import an existing taxonomy. Then, add, edit, delete, and view terms in a content taxonomy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8769e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8769e61 ">To create, edit, and delete content taxonomy in the Digital Experiences
              App:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8769e61 ">
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Content Taxonomy</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8769e61 ">To view content taxonomy in a CMS workspace:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8769e61 ">
              <p>View Content Taxonomy</p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>
          </tr>
        </tbody>
      </table>

## Create and Edit a Content Taxonomy

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)

Note Before you import a dynamic collection, first use data loader to import taxonomy terms. To import a dynamic collection, the taxonomy terms must be available in the target org. To import a content taxonomy and terms, go to Salesforce Developers to learn how to [use Data Loader to import a content taxonomy](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/data_loader.htm?_ga=2.180389477.37445879.1706207903-1407825859.1706207903).

You can create one content taxonomy for each org.

1. In Lightning Experience, from the App Launcher, open the Digital Experiences app.
2. Open the Content Taxonomy tab. From the Digital Experiences Home tab, click ![down arrow image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_down_arrow.png), and then select **Content Taxonomy**.
3. Click **Create Content Taxonomy**.
4. Enter a name and description, and then click **Create**.
5. To edit a content taxonomy name or description, open the Content Taxonomy tab. Select the top-level, root term from the content taxonomy tree, and then click then click **Edit**. Save your changes.

## Manage Terms in a Content Taxonomy

Add terms to a taxonomy, and designate their parent and child relationship to one another.

Before you delete a term that’s included in a dynamic collection, [edit the conditions of the dynamic collection](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_collections_dynamic_create.htm&release=264.0.0&type=5 "A dynamic collection continuously updates based on the conditions and available content in your channels. Tag your enhanced CMS content with taxonomy tags, and then define conditions that automatically add content items to the collection.") and remove or replace the Value tag.

1. Open the Content Taxonomy tab. From the Digital Experiences Home tab, click ![down arrow image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_down_arrow.png), and then select **Content Taxonomy**.
2. To expand the content taxonomy tree, click the carats beside parent terms.
3. Add, edit, or delete a term.
    - To add a term, select the term that you want to be the parent, or select the taxonomy itself to make a root term, and then click **Add Child Term**. Add your changes.
    - To edit a term, select the term from the content taxonomy tree, and then click **Edit**. Save your changes.
    - To delete a term, select the term from the content taxonomy tree, and then click **Delete**. If a term has child terms, you can delete the parent term and its children, or you can delete the term and reassign its children to another term.