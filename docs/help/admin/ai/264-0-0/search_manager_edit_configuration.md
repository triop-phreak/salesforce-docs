---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c3b4f4e71459189e011c64d8a5bfb829758fd458243e65f5888430e71c4c83a
title: Edit a Search Configuration for a Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_manager_edit_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_manager_edit_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d1ec374a1ce0981b0dc3961dd9e86350586bb8da20987f6b5312cb13fda0e9b
description: After you create a configuration, you can edit some settings. What you can edit differs for each search channel.
products:
  - Cross Cloud
release: "264"
---
# Edit a Search Configuration for a Channel

After you create a configuration, you can edit some settings. What you can edit differs for each search channel. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Einstein Search in Lightning Experience</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note Changing the configuration name can potentially break existing integrations with the associated channel.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25893e59">Search channel</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25893e62">You can edit</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25893e65">You can’t edit</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25893e68">How to edit</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Search channel" class="slds-cell-wrap" style="vertical-align:top;" headers="d25893e59 ">Global Search</td>

          <td data-label="You can edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d25893e62 ">
            <ul>
              <li>Name</li>

              <li>User profiles</li>

              <li>Searchable objects</li>

              <li>Searchable fields</li>

              <li>Rules</li>

            </ul>
          </td>

          <td data-label="You can’t edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d25893e65 ">
            <ul>
              <li>Search channel</li>

            </ul>
          </td>

          <td data-label="How to edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d25893e68 ">
            <p>Click the configuration, or click <strong class="uicontrol">Edit</strong> from the row dropdown.
            </p>
            <p style="margin-bottom:0;">Click the X next to a user profile to remove it.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Search channel" class="slds-cell-wrap" style="vertical-align:top;" headers="d25893e59 ">LWR Experience Sites</td>

          <td data-label="You can edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d25893e62 ">
            <ul>
              <li>Name</li>

              <li>Searchable objects</li>

              <li>Searchable fields</li>

              <li>Rules</li>

            </ul>
          </td>

          <td data-label="You can’t edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d25893e65 ">
            <ul>
              <li>Search channel</li>

            </ul>
          </td>

          <td data-label="How to edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d25893e68 ">
            <p>Click the configuration, or click <strong class="uicontrol">Edit</strong> from the row
              dropdown.</p>
            <p style="margin-bottom:0;">To edit searchable objects, see <a href="https://help.salesforce.com/s/articleView?id=ai.search_manager_edit_lwr.htm&amp;release=264.0.0&amp;type=5" title="Keep up with changing user needs by updating which objects are searchable in a configuration for LWR Experience sites.">Edit Searchable Objects in an Experience Cloud Site Configuration</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Search channel" class="slds-cell-wrap" style="vertical-align:top;" headers="d25893e59 ">Lightning Knowledge Component</td>

          <td data-label="You can edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d25893e62 ">
            <ul>
              <li>Name</li>

              <li>Searchable fields</li>

              <li>Rules</li>

            </ul>
          </td>

          <td data-label="You can’t edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d25893e65 ">
            <ul>
              <li>Search channel</li>

              <li>Searchable objects</li>

            </ul>
          </td>

          <td data-label="How to edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d25893e68 ">Click the configuration, or click <strong class="uicontrol">Edit</strong> from the row
            dropdown.</td>

        </tr>
      </tbody>
    </table>

- **[Edit Searchable Objects in an Experience Cloud Site Configuration](https://help.salesforce.com/s/articleView?id=ai.search_manager_edit_lwr.htm&release=264.0.0&type=5)**  
    Keep up with changing user needs by updating which objects are searchable in a configuration for LWR Experience sites.