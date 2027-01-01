---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8962e0753f33a73b9d23c66cf3ca4c704ec854af808af72359c90cc8654a5028
title: Data Model Management in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5da4ddac256429490e79a685b30a3ead6fdb878bcc6c3e7605f95bba0f4d3ff9
description: Use Agentforce to create custom objects, fields, and relationships in your org.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Data Model Management in Setup with Agentforce

Use Agentforce to create custom objects, fields, and relationships in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78215e76">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e76 ">To use Setup with Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e76 ">
            <p>The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</p>
            <p>AND</p>
            <p style="margin-bottom:0;">The required permissions for the task listed in the
              table.</p>
          </td>

        </tr>
      </tbody>
    </table>

You can start the conversation with a specific request for a supported task, such as one of the utterances in the following table. The agent tries to reuse any existing supported objects, fields, and relationships to fulfill the initial request. The agent shows the proposed data model, and you can make changes or proceed to create it.

Agentforce can help you with these tasks and requests related to creating custom objects, fields, and relationships.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:50%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78215e128">Supported Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78215e131">Example Requests</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78215e134">Additional Required User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e128 ">Get information on supported tasks for data model management</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e131 ">
              <ul>
                <li>“What can you do related to data model management?”</li>

                <li>“How can you help me manage the data model?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e134 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e128 ">Create a custom object</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e131 ">
              <ul>
                <li>“Can you help me create a custom object?”</li>

                <li>“I need an object for Vendors.”</li>

                <li>“Create a new custom object to track and manage book reviews.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e134 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e128 ">Create a custom object and fields</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e131 ">
              <ul>
                <li>“Create a Project object with fields for Start Date, End Date, and Description.”</li>

                <li>“Set up an Internal Asset object with fields for Serial Number (text, unique), Purchase
                  Date (date), and Status (picklist).”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e134 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e128 ">Create a custom field</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e131 ">
              <ul>
                <li>“Can you help me create a new custom field?”</li>

                <li>“Can you add a new field named Internal Referral to the Contact object? The field
                  should be of data type checkbox.”</li>

                <li>“Can you add a date field to Contact to track the contract expiration date?”</li>

                <li>Add a picklist on Contact called Customer Status with values New, Active,
                  Inactive.</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e134 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e128 ">Create multiple custom objects with relationships</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e131 ">
              <ul>
                <li>“Create a Project object with fields for Name, Start Date, and Budget, and a related
                  Task object with fields for Name, Due Date, and Status. Make Task a child of
                  Project.”</li>

                <li>“Add a Course object and a Student object. Relate them by using a junction object
                  called Enrollment, with fields for Enrollment Date and Status.”</li>

                <li>“Set up a Department object with fields for Department Name and Location, and a related
                  Employee object with fields for First Name, Last Name, and Job Title.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e134 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e128 ">Create multiple fields in a single request</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e131 ">
              <ul>
                <li>“On Contact, add fields for Alternate Email (email), Work Phone (phone), and LinkedIn
                  Profile (URL).”</li>

                <li>“I need fields on Account for Region (text), Sales Rep Notes (long text area), and
                  Renewal Date (date).”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e134 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

## Data Model Management Considerations

- These data types are supported for custom fields.
    - Checkbox
    - Currency
    - Date
    - Date/Time
    - Time
    - Email
    - Long Text Area
    - Lookup Relationship
    - Number
    - Percent
    - Phone
    - Picklist (limited scope)
    - Rich Text Area (HTML)
    - Text
    - Text Area
    - URL
- All existing custom objects are supported for reuse and custom field configuration.
- Only these standard objects are supported for reuse and custom field configuration.
    - Account
    - Asset
    - Campaign
    - Case
    - Contact
    - Contract
    - Lead
    - Opportunity
    - Order
    - Product2
    - Quotes
- If you try to reuse fields or add fields to an unsupported standard object, the agent will propose creating a custom object.
- Only standard and custom picklist fields are supported. Multi-select or global picklist fields aren’t currently supported, so the agent won’t create or reuse these field types.
- A proposed picklist field can have a maximum of 10 picklist values.
- The data model output can have a maximum of 15 objects, including new custom objects, existing custom objects, and the supported standard objects. There's a maximum of 15 fields per object, including new custom fields and existing standard and custom fields on that object.
- While data model discovery queries aren’t currently supported, you can use Object Manager to explore your org’s objects, fields, and relationships. For example, for queries like “Show me all the fields on the Contact object,” use Object Manager or a SOQL (Salesforce Object Query Language) query.
- If your org contains more than 125,000 fields across custom objects and supported standard objects, the reuse of existing objects and field capabilities isn’t supported.
- You can’t update or delete objects, fields, or relationships. Instead, use Object Manager to perform these operations.
- Responses contain AI-generated object descriptions and field descriptions for existing objects and fields instead of showing the stored description. Existing object and field descriptions aren’t overwritten.

## Custom Object Defaults

A new custom object has these defaults.

- An AI-generated value for the Description field.
- A Record Name field that has a Data Type of “Auto Number” and these attributes.
    - Record Name: <Object> ID
    - Display Format: “A-{0000}”, where A is the first character of the object
- These optional features are enabled.
    - Allow Reports
    - Allow Activities
    - Allow in Chatter Groups

## Custom Field Defaults

A new custom field has these defaults.

- AI-generated values for the Help Text and Description fields.
- An AI-generated field name and API name based on the field label. The name contains no special characters, and can have a number appended to it for uniqueness.
- These defaults apply based on the custom field data type.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78215e486">FIELD DATA TYPE</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78215e489">DEFAULT</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="FIELD DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e486 ">Checkbox</td>

                <td data-label="DEFAULT" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e489 ">Defaults to False.</td>

              </tr>
              <tr class="">
                <td data-label="FIELD DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e486 ">Currency</td>

                <td data-label="DEFAULT" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e489 ">
                  <ul>
                    <li>Length defaults to 16.</li>

                    <li>Decimal places defaults to 2.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="FIELD DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e486 ">Number</td>

                <td data-label="DEFAULT" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e489 ">
                  <ul>
                    <li>Precision defaults to 12.</li>

                    <li>Scale defaults to 5.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="FIELD DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e486 ">Percent</td>

                <td data-label="DEFAULT" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e489 ">
                  <ul>
                    <li>Length defaults to 18.</li>

                    <li>Decimal places defaults to 0.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="FIELD DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e486 ">Text</td>

                <td data-label="DEFAULT" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e489 ">Length defaults to 255.</td>

              </tr>
              <tr class="">
                <td data-label="FIELD DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e486 ">Text Area (Long)</td>

                <td data-label="DEFAULT" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e489 ">
                  <ul>
                    <li>Length defaults to 255.</li>

                    <li>Number of visible lines defaults to 3.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="FIELD DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e486 ">Text Area (Rich)</td>

                <td data-label="DEFAULT" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e489 ">
                  <ul>
                    <li>Length defaults to 32,768.</li>

                    <li>Number of visible lines defaults to 25.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="FIELD DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e486 ">Lookup Relationship</td>

                <td data-label="DEFAULT" class="slds-cell-wrap" style="vertical-align:top;" headers="d78215e489 ">
                  <ul>
                    <li>The Related List Label defaults to the object’s plural label. For example, if you
                      have a custom object with a label of Parking Lot, the lookup field’s Related List Label
                      defaults to Parking Lots.</li>

                    <li>The Child Relationship Name defaults to the custom object’s plural label, but is
                      formatted like the API Name. The name contains no special characters, and can have a
                      number appended to it for uniqueness. For example, if you have a custom object with a
                      label of Parking Lot, the lookup field’s Child Relationship Name defaults to
                      Parking_Lots.</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

#### See Also

- [Salesforce Help: _Manage Custom Objects_](https://help.salesforce.com/s/articleView?id=platform.dev_objectedit.htm&language=en_US)
- [Salesforce Help: _Find Object Management Settings in Lightning Experience_](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_lex.htm&language=en_US)