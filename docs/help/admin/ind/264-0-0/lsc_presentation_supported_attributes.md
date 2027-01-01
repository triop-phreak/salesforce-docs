---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b60195ef10355eddbd06494ce7945be3d8915fc312bf358f2bb03c809aa2a35
title: Supported Attributes in Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_supported_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_supported_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b580f8086b4f4b0acbe945a620fb6fb23715f097d260439400aff5b13a20d14
description: Using Mustache variables, you can access Life Sciences Customer Engagement attributes dynamically from presentation ZIP files.
products:
  - Life Sciences
release: "264"
---
# Supported Attributes in Presentations

Using Mustache variables, you can access Life Sciences Customer Engagement attributes dynamically from presentation ZIP files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Keep these considerations in mind when you reference Salesforce objects and fields as variables in presentation ZIP files.

- Formula and lookup fields aren’t supported.
- When you reference a standard Salesforce field, don’t use a prefix or suffix.
- When you reference a custom field in your Salesforce org, use the custom suffix `__c`.
- Format mustache variables in lowercase, for example, `accounttype`.
- Users must have access to the Salesforce objects and fields that the presentation template references.

## Account Objects and Fields

In the JSON structure, account fields appear in the `customers` node.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70385e107">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70385e110">Fields</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70385e113">Additional Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e107 ">Account</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e110 ">All standard and custom Account object fields.</td>

            <td data-label="Additional Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e113 ">
              <ul>
                <li>accountType returns HCP for Person Accounts and HCO for Business Accounts.</li>

                <li>recordType returns the name and ID of the account’s record type.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e107 ">ContactPointAddress</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e110 ">An array of the account’s associated ContactPointAddress records and fields. Only
              active records are returned.</td>

            <td data-label="Additional Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e113 ">
              <p>Addresses are used in this order. </p>
              <ul>
                <li>If the preferred address is set on the related provider account territory info, that
                  address is used.</li>

                <li>If the preferred address isn’t set but a related contact point address record is set to
                  primary, that address is used.</li>

                <li>If the account has more than one primary address, the primary address that was created
                  most recently is used.</li>

                <li>If there’s no recent primary address, the address that was created most recently is
                  used.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e107 ">HealthcareProviderSpecialties</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e110 ">An array of the account’s associated HealthcareProviderSpecialties.</td>

            <td data-label="Additional Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e113 ">
              <p>To access the first specialty in the array, use this code.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{{#customers}}
Customer Name: {{name}}
Specialty: {{healthcareProviderSpecialties.0.name}}
{{/customers}}</code></pre>
              <p style="margin-bottom:0;">Returns only active records that are set to primary, ordered by
                most recently modified.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e107 ">ContactPointEmail</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e110 ">An array of the account’s associated ContactPointAddress records and fields.</td>

            <td data-label="Additional Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e113 ">Returns only records that are set to primary, ordered by preference rank.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e107 ">ContactPointPhone</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e110 ">An array of the account’s associated ContactPointPhone records and fields.</td>

            <td data-label="Additional Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e113 ">Returns only records that are set to primary, ordered by preference rank.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e107 ">ContactPointSocials</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e110 ">An array of the account’s associated ContactPointSocial records and fields.</td>

            <td data-label="Additional Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e113 ">Returned records are ordered by the social platform provider.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e107 ">HealthCareProvider</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e110 ">All fields on the account’s related HealthcareProviderRecord.</td>

            <td data-label="Additional Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e113 ">None</td>

          </tr>
        </tbody>
      </table>

## Presentation Fields

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70385e253">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70385e256">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e253 ">id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e256 ">The presentation ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e253 ">name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e256 ">The presentation name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e253 ">sourceSystemIdentifier</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e256 ">A user-provided unique, external identifier for the presentation.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e253 ">Pages</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e256 ">
              <p>A predefined list of page fields. </p>
              <ul>
                <li>id</li>

                <li>sourceSystemIdentifier</li>

                <li>contentDocumentId</li>

                <li>name</li>

                <li>slides:<ul>
                    <li>name</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e253 ">isCustom</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70385e256 ">
              <p>Identifies whether the presentation is a custom presentation created by a field user
                (<code>true</code>) or not (<code>false</code>). Depending on the variable’s value
                in the variable, you can apply custom logic.</p>
              <p>See this HTML code
                example.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;dl&gt;
    {{#presentations}}
      &lt;dt&gt;Name:  {{name}}&lt;/dt&gt;
      &lt;dt&gt;Is Custom:  {{#isCustom}}
          This is a custom presentation.
      {{/isCustom}}
      {{^isCustom}}
          This is a standard presentation.
      {{/isCustom}}
     &lt;/dt&gt;
  &lt;br&gt;
  {{/presentations}}
&lt;/dl&gt;</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## User Objects and Fields

  
| Object | Fields | Additional Details |
| --- | --- | --- |
| User | All standard and custom fields. | None |
| UserAdditionalInfo | All standard and custom fields on the associated UserAdditionalInfo record. | None |
| LifeScienceMobileApp | On the associated LifeScienceMobileApp record, all fields that contain data about the user’s device, such as location and last download sync date. | Available only for the Life Sciences Cloud Mobile app. |

## Visit Fields

 
| Field | Description |
| --- | --- |
| id | The visit ID. |
| accountId | The account ID. |
| isParent | Returns `true` when the Parent Visit field is blank. |
| sourceSystemIdentifier | A user-provided unique, external identifier for the visit. |

## Top-Level JSON Fields

These fields are at the top level of the JSON hierarchy, before Life Sciences Customer Engagement data.

 
| Field | Description |
| --- | --- |
| currentMode | The current mode of the presentation player. |
| currentTerritoryId | The current territory ID. |
| currentTerritoryName | The current territory name. |
| emailTemplateId | The ID of the email template associated with the current presentation page. |
| state | The saved state of the presentation on the Life Sciences Cloud Mobile app. |
| presentationIndex | The presentation index in the presentations array. |
| pageIndex | The page index in the pages array. |
| slideIndex | The slide index in the slides array. |