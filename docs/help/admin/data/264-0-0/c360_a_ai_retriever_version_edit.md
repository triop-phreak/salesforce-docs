---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df07255a0e2bfafe655910e0f986444389e40d904520611e493a595c149ca428
title: Edit or Delete a Retriever Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_retriever_version_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 877014cb897158f32f9645a82de96db94e2fee71f1d140e4fdf313554a7c8d1d
description: Edit retriever versions in AI Models (formerly Einstein Studio) to create versions for testing different configurations and responses within a prompt. You can edit only custom individual retrievers. If no prompt templates depend on a retriever, you can delete it.
products:
  - Data 360
release: "264"
---
# Edit or Delete a Retriever Version

Edit retriever versions in AI Models (formerly Einstein Studio) to create versions for testing different configurations and responses within a prompt. You can edit only custom individual retrievers. If no prompt templates depend on a retriever, you can delete it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d226919e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d226919e61 ">To manage retrievers or versions in AI Models (create, edit, and
              delete)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226919e61 ">Allow users to manage models in AI Models</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226919e61 ">
              <p>OR </p>
              <p>Permission set: </p><a name="c360_a_ai_retriever_version_edit__ul_rgj_bx4_gfc"><!-- --></a>
              <ul id="c360_a_ai_retriever_version_edit__ul_rgj_bx4_gfc">
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In AI Models, go to the retriever’s details page.
    
    Alternatively, you can edit an active retriever version from the Retrievers list page. If no version is active, the most recently modified version is selected.
2. Select the version that you want to edit or delete.
3. To edit a retriever version, click **Edit Version**.
4. To change filter or results settings, click the associated Edit icon and make changes.
5. Save your changes.
6. (Optional) Update the retriever name and description. Save the changes as a new version of the retriever.
7. To delete a retriever version, click **Delete Version**.
    
    Alternatively, you can delete a retriever and all its versions from the Retrievers list page if it has no dependencies from prompt templates. You can’t recover a deleted retriever.