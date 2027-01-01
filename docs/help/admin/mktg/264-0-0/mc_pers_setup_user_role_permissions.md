---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 311b87aff17d0a35e71885d01daa329b24b14f67d6db60fa85563bcff2829d70
title: User Role Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_setup_user_role_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_setup_user_role_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3795d50c4131400e6c0771c917f400956a87f13ab249483d7d40ce36d193d5f3
description: You can create roles by combining dataset-specific permissions.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# User Role Permissions

You can create roles by combining dataset-specific permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.506410256410255%">
          <col style="width:17.94871794871795%">
          <col style="width:33.17307692307692%">
          <col style="width:32.371794871794876%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43643e42">
              <p style="margin-bottom:0;">
                <strong>Functional Area</strong>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43643e51">
              <p style="margin-bottom:0;">
                <strong>Permission Name</strong>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43643e60">
              <p style="margin-bottom:0;">
                <strong>User Can...</strong>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43643e69">
              <p style="margin-bottom:0;">
                <strong>User Can’t...</strong>
              </p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d43643e42 ">
              <p style="margin-bottom:0;">Campaigns</p>
            </td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">View</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <p style="margin-bottom:0;">View campaigns</p>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <p style="margin-bottom:0;">Create, edit, publish, or delete campaigns</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Create/Edit</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>
                  <p>View, create, and edit campaigns</p>
                </li>

                <li>
                  <p>View, create, edit, rename, and organize folders for campaigns</p>
                </li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <p style="margin-bottom:0;">Publish or delete campaigns</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Publish/Delete</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>
                  <p>View, publish, and delete campaigns</p>
                </li>

                <li>
                  <p>Create, rename, delete, and organize folders for web campaigns, triggered
                    messages, and surveys</p>
                </li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <p style="margin-bottom:0;">Create or edit campaigns</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Administer Channel</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>Set up action mapping</li>

                <li>Add site-wide JavaScript and site-wide CSS</li>

                <li>Configure mobile app and email domain setup</li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e69 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43643e42 ">
              <p style="margin-bottom:0;">Templates</p>
            </td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">View</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>View web campaign templates</li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>Create, edit, publish, or delete web campaign templates</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Create/Edit</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>View, create, and edit web campaign templates</li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>Publish or delete web campaign templates</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Publish/Delete</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>View, publish, and delete web campaign templates</li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>Create or edit campaign templates</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43643e42 ">
              <p style="margin-bottom:0;">Item Templates</p>
            </td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">View</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>View item templates </li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>Create, edit, publish, or delete item templates</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Create/Edit</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>View, create, and edit item templates</li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>Publish or delete item templates</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Publish/Delete</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>View, publish, and delete item templates</li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>Create or edit item templates</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43643e42 ">
              <p style="margin-bottom:0;">Segments</p>
            </td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">View</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <p style="margin-bottom:0;">View segments</p>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>Create, edit, publish, or delete segments.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Create/Edit</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>View, create, and edit </li>

                <li>Create, rename, delete, and organize folders for user segments, account
                  segments, and segment lists</li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>Publish or delete segments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Publish/Delete</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <p style="margin-bottom:0;">View, publish, delete, and
                organize segments and folders.</p>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>Create or edit segments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d43643e42 ">
              <p style="margin-bottom:0;">User/Account Profile</p>
            </td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">View</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <p style="margin-bottom:0;">View profile details and attributes</p>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>View sensitive information</li>

                <li>Create, edit, or delete user profiles, account profiles, or attributes</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">View Sensitive</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>View all profile details, including sensitive information</li>

                <li>View attributes </li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>Create, edit, or delete user or account profiles</li>

                <li>Create, edit, or delete attributes</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Create/Edit</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>View, create, and edit profile details and attributes</li>

                <li>Delete attribute values</li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>View sensitive information</li>

                <li>Delete profiles and attributes</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Delete</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>View and delete profile details and attributes</li>

                <li>Delete user profiles</li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>View sensitive information</li>

                <li>Create and edit profiles and attributes</li>

                <li>Delete attributes from a dataset configuration</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e42 ">
              <p style="margin-bottom:0;">Bulk Event Data</p>
            </td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Export</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>Export data from segments</li>

                <li>Export all user data</li>

                <li>Export catalog items</li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <p style="margin-bottom:0;">Export event data displayed in the Event Stream</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e42 ">
              <p style="margin-bottom:0;">Raw Event Data</p>
            </td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Export</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <p style="margin-bottom:0;">Export event data displayed in the Event Stream</p>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>Export data from segments</li>

                <li>Export all user data</li>

                <li>Export catalog items</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43643e42 ">
              <p style="margin-bottom:0;">Recipes</p>
            </td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">View</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <p style="margin-bottom:0;">View recipes</p>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <p style="margin-bottom:0;">Create, edit, publish, and delete recipes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Create/Edit</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <p style="margin-bottom:0;">View, create, and edit recipes</p>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <p style="margin-bottom:0;">Publish and delete recipes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Publish/Delete</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <p style="margin-bottom:0;">View, publish, and delete recipes</p>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <p style="margin-bottom:0;">Create and edit recipes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43643e42 ">
              <p style="margin-bottom:0;">Contextual Bandit</p>
            </td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">View</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>View Feature Subsets</li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <ul>
                <li>Create or edit Feature Subsets</li>

                <li>Edit Feature Engineering</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Create/Edit</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>View, create, and edit Feature Subsets</li>

                <li>Edit Feature Engineering</li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e69 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e42 ">Einstein Reports</td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">View</td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">View Einstein Reports</td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43643e42 ">
              <p style="margin-bottom:0;">Catalog</p>
            </td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">View</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <p style="margin-bottom:0;">View catalog objects</p>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <p style="margin-bottom:0;">Create, edit, publish, and delete catalog objects</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Create/Edit</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <p style="margin-bottom:0;">View, create, edit, or
                publish catalog objects</p>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e69 ">
              <p style="margin-bottom:0;">Publish or delete catalog
                objects</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Delete</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <p style="margin-bottom:0;">View, publish, or delete
                catalog objects</p>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <p style="margin-bottom:0;">Create or edit catalog objects</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43643e42 ">Feeds</td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">View</td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">View feeds</td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e69 ">Create, enable, disable, or run feeds</td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">Create/Edit</td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">View, create, enable, disable, and run feeds</td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e69 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e42 ">
              <p style="margin-bottom:0;">Dataset Settings</p>
            </td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Configure Dataset</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <ul>
                <li>Configure dataset options in the Settings UI</li>

                <li>Create, edit, and delete user and account attributes for a
                  dataset</li>

                <li>Create and manage folders to group and organize campaigns and
                  segments</li>

                <li>Move items between folders for campaigns and segments </li>

              </ul>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e69 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Functional Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e42 ">
              <p style="margin-bottom:0;">Catalog and Profile Objects Settings</p>
            </td>

            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43643e51 ">
              <p style="margin-bottom:0;">Configure</p>
            </td>

            <td data-label="User Can..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e60 ">
              <p style="margin-bottom:0;">Configure catalog and profile object definitions</p>
            </td>

            <td data-label="User Can’t..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d43643e69 ">
              <p style="margin-bottom:0;">View, create, edit, publish, or delete catalog or profile objects</p>
            </td>

          </tr>
        </tbody>
      </table>