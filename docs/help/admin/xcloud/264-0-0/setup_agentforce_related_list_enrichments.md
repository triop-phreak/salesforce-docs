---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac0e47ab5c46df77f4cf4e37b52110076175c1eaaf39f0a143c86426073ee1bb
title: Related List Enrichments in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_related_list_enrichments.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_related_list_enrichments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be6aedba3adfeab26f35672195039d05822da04b0eef42de2f8f08ca4789231d
description: Use Agentforce to get manage and explore related list enrichments.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Related List Enrichments in Setup with Agentforce

Use Agentforce to get manage and explore related list enrichments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121784e76">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e76 ">To use Setup with Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e76 ">
            <p>The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</p>
            <p>AND</p>
            <p style="margin-bottom:0;">The required permissions for the task listed in the
              table.</p>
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121784e118">Other Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Other Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e118 ">To use Related List Enrichments:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e118 ">This feature requires Data 360. Complete Identity Resolution and create a
            Unified Individual Data Model Object (DMO) or Unified Account DMO.</td>

        </tr>
        <tr class="">
          <td data-label="Other Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e118 ">To view enrichments in the Object Manager:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e118 ">
            <p>View Setup</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Read on the Data Model Objects object</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Other Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e118 ">To view a specific enrichment:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e118 ">Access to the data space used in the enrichment</td>

        </tr>
        <tr class="">
          <td data-label="Other Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e118 ">To create or update enrichments:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e118 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Create, Update, and Delete on the Data Model Objects object</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Other Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e118 ">To view the related list:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e118 ">
            <p>Access to the data space through Data 360, granted in your permission set.
            </p>
            <p style="margin-bottom:0;">For enhanced security data spaces, set the data access level for the data space to Controlled by Parent in the permission set.</p>
          </td>

        </tr>
      </tbody>
    </table>

Related list enrichments are supported on these target objects:

- Account
- Contact
- Lead

Agentforce can help you with these tasks and requests related to related list enrichments. In this table, replace \[DMO\] with the name of one of your DMOs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:50%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121784e221">Supported Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121784e224">Example Utterances</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121784e227">Required User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">Supported Parent Objects</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“Which CRM objects support Identity Resolution-based enrichments?”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">New Related List Enrichment</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“Help me create a related list enrichment.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">Enrichments by Object</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“Show me all related list enrichments on the Contact object.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">Existing Enrichments Check</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“What related list enrichments exist for Account?”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">Related Lists Inventory</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“List the Data 360 related lists configured on the Lead page.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">Identity Resolution (IR) Enrichment by DMO</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“Show [Engagement DMO] for the Contact object using the Identity Resolution ruleset.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">Access to the DMO</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">IR Enrichment Linked Individual</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“Show all [DMOs] linked to the Resolved Individual on the Contact page.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">Access to the DMO</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">IR Enrichment on Lead</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“Display [DMO] for the Lead object.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">Access to the DMO</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">Shopping Cart Enrichment</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“Show [Engagement DMO] on the Contact object.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">Access to the DMO</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">Insurance Policies on Person Account</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“List [DMO] on Person Account using the unified profile.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">Access to the DMO</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">Create Email Engagement Enrichment</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“Create a related list enrichment to show [Engagement DMO] on the Contact object.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">Access to the DMO</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">Create IR Enrichment on Lead</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“Add an [Engagement DMO] related list to the Lead page using Identity Resolution.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">Access to the DMO</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">Create Enrichment with Data Space</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“Set up a [DMO] enrichment on Account using the default data space.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">Access to the DMO</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e221 ">Create Unified Individual Enrichment</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e224 ">
              <ul>
                <li>“Create a related list to display [DMO] linked to the Unified Individual on Contact.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d121784e227 ">Access to the DMO</td>

          </tr>
        </tbody>
      </table>