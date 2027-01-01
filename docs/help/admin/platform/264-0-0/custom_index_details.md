---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7ef383dc7c659f7c073b6123cb52fd4407ed4cae926eb49c6d641a844485b02
title: Big Object Definition Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custom_index_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custom_index_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4215f49c79485742cd81f3c6b7ea057a6a3c54219a4e69cd5fa70d6e0ba3066f
description: When you create a custom big object, several required fields define how you can access the big object.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Big Object Definition Details

When you create a custom big object, several required fields define how you can access the big object.

The big object definition details page displays information about the big object’s fields and index.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.49002849002849%">
          <col style="width:71.5099715099715%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27132e41">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27132e44">Description</th>
          </tr>
        </thead>
        <tbody id="custom_index_details__viewing_custom_indexes">
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e41 ">Label</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e44 ">This name is used to refer to the object in a user interface page.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e41 ">Plural Label</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e44 ">The plural name of the object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e41 ">Starts with a vowel sound</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e44 ">If it’s appropriate for your organization’s default language, indicate
              whether “an” or “a” precedes the label.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e41 ">Object Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e44 ">
              <p>A unique name used to refer to the object when using the API. In managed
                packages, this name prevents naming conflicts with package installations. Use
                only alphanumeric characters and underscores. The name must begin with a letter
                and have no spaces. It cannot end with an underscore nor have two consecutive
                underscores.</p>
              <p style="margin-bottom:0;">In the API, the names of custom big objects have a suffix of
                two underscores immediately followed by a lowercase “b” (__b). For example,
                a big object named “HistoricalInventoryLevels” is seen as
                HistoricalInventoryLevels__b in that organization's WSDL.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e41 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e44 ">An optional description of the object. <span>A
                meaningful description helps you remember the differences between objects
                when you are viewing them in a list.</span></td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e41 ">Context-Sensitive Help Setting</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e44 ">
              <p>Defines the URL that displays when a user clicks <strong class="uicontrol">Help for this
                  Page</strong> from the object record’s home (overview), edit, and detail
                pages, list views, and related lists. This setting doesn’t affect the Help link
                at the top of a page. That link always opens the Help window.</p>
              <ul>
                <li>To display the standard Salesforce Help available for any custom object
                  record, select <strong class="uicontrol">Open the standard Salesforce Help &amp;
                    Training window</strong>.</li>
                <li>To display custom object-level help for your custom object, select
                  <strong class="uicontrol">Open a window using a Visualforce page</strong> and then
                  select the Visualforce page to use as the target of the context-sensitive
                  help link from that custom object’s pages.
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e41 ">Deployment Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27132e44 ">When you create a big object, the status is set to In Development. You
              can't deploy a big object until it includes an index that contains at least one
              custom field. Only required custom fields are allowed in an index. After you
              create an index, you see a second status of Deployed. Once you’re ready to
              grant users access, change the status to Deployed.</td>

          </tr>
        </tbody>
      </table>