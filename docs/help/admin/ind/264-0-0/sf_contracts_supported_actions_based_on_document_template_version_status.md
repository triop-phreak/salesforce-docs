---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edb3085ae88ee76b70e86c1aa3fcf61531b6f50702b9b301922b8073251de362
title: Supported Actions Based on Document Template Version Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_supported_actions_based_on_document_template_version_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_supported_actions_based_on_document_template_version_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ab6195a0c1f12169f7e6764363c5460450a7fbee966263eba893bb0db9aa80f
description: The status of the template document version is restricted to active, draft, or archived. Each status corresponds to a specific set of actions.
products:
  - Salesforce Document Generation
release: "264"
---
# Supported Actions Based on Document Template Version Status

The status of the template document version is restricted to active, draft, or archived. Each status corresponds to a specific set of actions.

To change the status of the document template version, use the dropdown option in the template version.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8207e40">Template Version Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8207e43">Supported Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Template Version Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d8207e40 ">Active</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8207e43 ">
              <ul>
                <li>Clone</li>

                <li>
                  <p>Create New Version</p>
                </li>

                <li>
                  <p>Deactivate</p>
                </li>

                <li>
                  <p>Delete</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Template Version Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d8207e40 ">Draft</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8207e43 ">
              <ul>
                <li>Activate</li>

                <li>
                  <p>Delete</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Template Version Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d8207e40 ">Archived</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8207e43 ">
              <ul>
                <li>Create New Version</li>

                <li>
                  <p>Delete</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Description for the Supported Actions

- Clone: Creates a template version that you can name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)
    
    Note You can’t update the name after you clone the template.
- Create New Version: Creates a draft version of the document template. Associates the document template file from the previous version. The name, template type, and token mapping are duplicated. The new version of the Omnistudio Data Mappers is generated with the suffix "Copy{automatically generated unique number}". For example, "{DataMapperName}Copy169958895690}".
- Deactivate: Moves the status of the document template version to draft.
- Delete: Deletes the version of the document template.
- Activate: Prevents edits to the fields on the document template version after the version is activated.