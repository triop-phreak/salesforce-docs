---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1bb715ec5ac6ef6711682a542dcde1d7eba290dd891c6794c6150cc3a10816e
title: Add or Edit a Custom Metadata Type Declaratively
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_ui_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_ui_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e94623bba6587f105c3a2b11fa5c8d4b84cc9be288d6b065aed4288def98b00
description: You can declaratively create and update custom metadata types.
products:
  - Salesforce Platform
release: "264"
---
# Add or Edit a Custom Metadata Type Declaratively

You can declaratively create and update custom metadata types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">You can
                create, edit, and delete custom metadata type records from
                installed packages in: <strong>Group</strong> and <strong>Professional</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24098e80">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e80 ">To create or edit custom metadata types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Custom metadata types and records have names and labels. Type names must be unique within their namespace. Record names must be unique within their custom metadata type and namespace.

1. From Setup, in the Quick Find box, enter Custom Metadata Types and then select **Custom Metadata Types**.
2. On the All Custom Metadata Types page, click **New Custom Metadata Type**, or click the Label name to modify an existing custom metadata type.
3. Complete these fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:22.573363431151243%">
              <col style="width:77.42663656884878%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24098e145">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24098e148">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e145 ">Label</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e148 ">Refers to the type in a user interface page.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e145 ">Plural Label</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e148 ">The plural name of the type. If you create a tab for this
                  type, Plural Label is used.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e145 ">Starts with a vowel sound</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e148 ">Indicates whether “an” precedes the label rather than “a”
                  (only when applicable for your org’s default
                  language).</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e145 ">Object Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e148 ">A unique name to refer to the object when using the API.
                  In managed packages, this name prevents naming conflicts
                  with package installations. Use only alphanumeric characters
                  and underscores. The name must begin with a letter and have
                  no spaces. It can’t end with an underscore or contain two
                  consecutive underscores.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e145 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e148 ">An optional description of the object. <span>A meaningful
                    description helps you understand the differences between
                    your custom objects when you view them in a
                    list.</span></td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e145 ">Visibility</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24098e148 ">
                  <p>Who can see the type.</p>
                  <ul>
                    <li>(Public) Regardless of the type of package (managed
                      or unmanaged), these have access:<ul>
                        <li>Apex</li>
                        <li>Formulas</li>
                        <li>Flows</li>
                        <li>API for users with Customize Application
                          permission or permissions granted through profiles
                          or permission sets. The custom metadata type,
                          fields, and unprotected records are visible in
                          Setup.</li>
                      </ul>
                    </li>
                    <li>(Protected) Only Apex code in the same namespace can
                      see the type. The name of the type and the record
                      are visible if they’re referenced in a formula.</li>
                    <li>(PackageProtected) When in a second-generation
                      managed package, only Apex code in the same managed
                      package can see the type. The name of the type and
                      the record are visible if they’re referenced in a
                      formula.</li>
                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Save**.
5. Under Custom Fields, click **New** to start adding fields to the custom metadata type. Specify the type of information that the field contains, such as a picklist or [metadata relationship](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_relationships.htm&release=264.0.0&type=5 "Create relationships between custom metadata types, entity definitions, field definitions, or entity particles. Use relationships rather than text fields to directly reference objects, simplify your Apex code, and enforce referential integrity, for example, when packaging custom metadata types."). For each field, choose a Field Manageability value to determine who can change the field later.
    
    - If FieldType is `MetadataRelationship` and the manageability of the entity definition field is subscriber-controlled, the Field Definition field must be subscriber-controlled.
    - If the manageability of the entity definition field is `upgradeable`, the Field Definition field must be either upgradeable or subscriber-controlled.
    
    ![The UI for creating custom metadata types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/custom_metadata_add_custom_field_updated.png)

Custom metadata types created before the Winter ’15 release don’t automatically get layouts. Before adding, updating, or viewing records of this custom metadata type using the UI, you must add a layout that contains all the fields that you want to make editable. In the All Custom Metadata Types page, click the custom metadata type. Then click **New** under Page Layouts.

#### See Also

- [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_overview.htm&release=264.0.0&type=5 "You can create your own declarative developer frameworks for internal teams, partners, and customers. Rather than building apps from data, you can build apps that are defined and driven by their own types of metadata. Metadata is the information that describes the configuration of each customer’s organization.")