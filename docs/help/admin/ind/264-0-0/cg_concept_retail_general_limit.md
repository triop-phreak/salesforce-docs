---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a1dcbb151f0b4db18891c6287ae0dd38746beabb2bfd1224a029ebad56f5074
title: General Limits for Retail Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_retail_general_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_retail_general_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c2257f5696f32616f06185fa53d73c7b14525f6e45a58d22aee2f68c21090d2
description: The general limits for Consumer Goods Retail Execution aren’t related to any particular business process, but are required to define the framework.
products:
  - Consumer Goods
release: "264"
---
# General Limits for Retail Execution

The general limits for Consumer Goods Retail Execution aren’t related to any particular business process, but are required to define the framework.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31023e72">Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31023e75">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31023e78">Limit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31023e81">Consumer Goods Data Model</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31023e84">Comments</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Account Hierarchy</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of levels in the account hierarchy.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">6</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Action Plan</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of action plans assigned per visit.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">1</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Activities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of accounts assigned to a single activity.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">50,000</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Activities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of account sets assigned to a single activity, where each single
              activity has up to 50,000 accounts.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">100</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Activities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of questions in Store Check for stores and all POS. This limit applies
              only when conditional questions are used.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">500</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">The limit for older devices such as the Samsung Galaxy S3 Tab is 300.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Compound field built in standard objects in Salesforce. Represents a mailing,
              billing, or home address.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">State and Country fields are text fields and can’t be changed through a
              picklist.</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Assessment Task</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">
              <p>Assessment tasks that are included as part of the Consumer Goods Cloud mobile
                app:</p><a name="cg_concept_retail_general_limit__ul_d5j_vk3_ydc"><!-- --></a>
              <ul id="cg_concept_retail_general_limit__ul_d5j_vk3_ydc">
                <li>Custom or Other</li>

                <li>Inventory Check</li>

              </ul>
            </td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">Other types such as order tasks or planogram tasks aren’t supported.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Approvals</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Approval history is unavailable for orders when Penny Perfect Pricing is
              enabled.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Cockpit tiles</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of items that can be shown on a list-based cockpit card.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">Default value is 10.</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base, Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">Extendable up to 20.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Consumer Goods Cloud mobile app</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">
              <p>Consumer Goods Cloud mobile app doesn’t support these functionalities:&nbsp;</p><a name="cg_concept_retail_general_limit__ul_v5j_vk3_ydc"><!-- --></a>
              <ul id="cg_concept_retail_general_limit__ul_v5j_vk3_ydc">
                <li>Magnification (Android) or pinch zoom gesture (iPhone)</li>

                <li>Device’s built-in screen readers</li>

                <li>Virtual reading assistants</li>

                <li>Text-to-speech conversion</li>

                <li>Speech recognition</li>

                <li>Operating system-specific configurations such as increasing the size of fonts
                  or icons in the app.</li>

              </ul>
            </td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Contacts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Consumer Goods Cloud doesn’t support the assignment of a contact to multiple
              accounts.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Customer Segmentation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of accounts added in a customer set through the customer segmentation
              process.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">100000</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Custom or Other tasks</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">—</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">Custom context can be a product link or a link to another object. The group
              text is only a label of the custom context, for example, product name.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Dependent Tasks</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Task dependencies aren't supported in an Action Plan template.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">External Keyboard</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Available capabilities for a Bluetooth keyboard.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">Use the Bluetooth keyboard for single and multiline text fields.</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base, Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">The Bluetooth keyboard doesn’t support numeric fields, stepper fields, and
              navigation or action keys.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">In-store locations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of in-store locations for a single store.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">50</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Inventory Tasks</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of KPIs.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">One KPI can be shown in the list as a column.</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">Other KPIs appear in the detail area.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Job Definition List Batch Process in Activities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of job lists that the batch process can generate for one activity in one
              chunk.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">10000</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">Chunk size is an input parameter for the batch process. It specifies the number
              of activities that are processed, the number of user types, and the number of
              accounts (direct assigned accounts or accounts from a customer set) that influence
              the number of job lists.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Map visualization</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Valid geographical coordinates must be maintained for the stores to show the
              location of the stores in the embedded maps.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base, Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Map visualization</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of customers shown in map-based visit planning in the Consumer Goods
              Cloud offline mobile app.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">105</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base, Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Multi-select picklist values</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Selection of multiple values in a picklist or toggle field type.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">Multi-select picklist values aren’t supported.</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base, Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">No full NULLABLE support for all data types</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">There are constellations where the Salesforce online system uses the existence
              of NULL values in the business logic. This behavior can be replicated for all data
              types only in the Winter’22 version of the Consumer Goods Cloud offline mobile
              app.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Notes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">—</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">Content notes aren’t supported.</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base, Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Org Unit Hierarchy</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of levels in the org unit hierarchy.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">7</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Org Units</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of customer and user combinations per org unit.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">4800</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">Each org unit has specific customer-user relationships. These relationships are
              calculated by multiplying the number of customers by the number of users in the org
              unit. For example, if there are twenty customers and twenty users, the total usage
              is four hundred. If the product of customers and users exceeds 4,800, no additional
              customers or users can be added to the org unit. The limit of 4,800 customers and
              users per org unit applies only in the Salesforce UI. Data Loader and APIs bypass
              this validation and don't return errors. Exceeding the limit causes downstream batch
              jobs to fail. Before loading data outside of the UI, calculate your total to ensure
              it doesn't exceed 4,800. </td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Org Units</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of connections between customers and org units.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">1.3 million</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">Each execution of this process can process up to 1.3 million customer org unit
              records. For example, if you average 500 accounts per org unit and have 2,000 org
              units, this process handles your needs.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Person Accounts </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Consumer Goods Cloud offline mobile app doesn't support Person Accounts. </td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base, Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">If you use Person Accounts in your Salesforce org, to prevent sync issues,
              remove the Person Accounts fields from the mobility relevant field set. For details
              related to the Person Account fields, See <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm" target="_blank">Account</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Print Layout</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Maximum number of signature images supported in a print layout.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">4</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Print Layout</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">The total size of the print PDF with all signature images.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">2 MB</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Product category assignment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">
              <p>Consumer Goods Cloud online application doesn’t validate that one product can
                be assigned only to a single category. </p>
              <p style="margin-bottom:0;">Consumer Goods offline mobile app doesn’t
                support a data constellation in which a product is assigned to multiple
                categories.</p>
            </td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Products of an assortment </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Number of fields that can be edited at a time.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">5500</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">You can edit multiple records in the product`s grid.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Sales Org</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Maximum number of sales orgs that can be run in one Salesforce org.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">30</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Share Visit setting</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Starting Spring ’25, visit access is available only to the owner of the visit.
              To prevent loss of visit access and its related records, implement platform-based
              sharing of visit records. See <a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_visitshare_deprecation.htm&amp;release=250&amp;type=5&amp;language=en_US" target="_blank">Share Visit is Retiring.</a></td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Shield Encryption</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Consumer Goods Cloud doesn’t support data encryption via Shield Platform
              Encryption.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Base, Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Sync screen localization</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">Not all labels on the Sync admin pages are translatable.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">—</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e72 ">Visits </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e75 ">The maximum data points or KPIs that you can record on the mobile app during a
              visit.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e78 ">300</td>

            <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e81 ">Enhanced</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d31023e84 ">For example, for a planogram audit, you can save out-of-stock and empty-shelf
              KPIs or data points to the product survey page in the mobile app. For
              recommendations on the planogram KPIs that you can record during visits, see <a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=sf.retail_deep_linking_setup_parent.htm" target="_blank">Bi-directional Data Exchange with Deep
                Links</a>.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Consumer Goods Cloud Offline Mobile App v240.00002.00 Accessibility Conformance Report](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/consumer-goods-cloud-offline-mobile-app-v240-00002-00-accessibility-conformance-report.pdf)