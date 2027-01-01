---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 379e0af052991208510b37ae1a6e91bdfa11a5c7f3612f75b67de27d39ba4357
title: Permissions for Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_required_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_required_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e17d9c9a66f137884fa0d5c0e760779ac7b8ceee4a1e68059d2df878114521b2
description: Marketing Cloud Engagement user permission settings supersede user permissions granted in the Journey Builder app. Review the list of permissions required to access these features in Journey Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Permissions for Journey Builder

Marketing Cloud Engagement user permission settings supersede user permissions granted in the Journey Builder app. Review the list of permissions required to access these features in Journey Builder.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19679e38">Features</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19679e41">Required Marketing Cloud Engagement Permission</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e38 ">
              <ul>
                <li>Decision Split</li>

                <li>Wait by Attribute</li>

              </ul>
            </td>

            <td data-label="Required Marketing Cloud Engagement Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e41 ">
              <ul>
                <li>Email &gt; Subscribers &gt; Data Extension &gt; View</li>

                <li>Salesforce Marketing Cloud Engagement &gt; Contacts &gt; Read Contact Data</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e38 ">
              <ul>
                <li>Update Contact</li>

              </ul>
            </td>

            <td data-label="Required Marketing Cloud Engagement Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e41 ">
              <ul>
                <li>Email &gt; Subscribers &gt; Data Extension &gt; View</li>

                <li>Email &gt; Subscribers &gt; List &gt; View</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e38 ">Engagement Split</td>

            <td data-label="Required Marketing Cloud Engagement Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e41 ">
              <ul>
                <li>Email &gt; Content &gt; Email &gt; View</li>

                <li>Content Builder &gt; Assets &gt; View</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e38 ">
              <p>Entry Sources</p>
              <ul>
                <li>Data Extension</li>
                <li>API Event</li>
                <li>Transactional API Event</li>
                <li>Contact Event</li>
              </ul>
            </td>

            <td data-label="Required Marketing Cloud Engagement Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e41 ">
              <ul>
                <li>Email &gt; Subscribers &gt; Data Extension &gt; View</li>

                <li>Email &gt; Subscribers &gt; List &gt; View</li>

                <li>Salesforce Marketing Cloud Engagement &gt; Contacts &gt; Read Contact Data</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e38 ">
              <ul>
                <li>Goal</li>

                <li>Exit Criteria</li>

                <li>Default Email</li>

                <li>Default Mobile Number</li>

              </ul>
            </td>

            <td data-label="Required Marketing Cloud Engagement Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e41 ">
              <ul>
                <li>Email &gt; Subscribers &gt; Data Extension &gt; View</li>

                <li>Salesforce Marketing Cloud Engagement &gt; Contacts &gt; Read Contact Data</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e38 ">Test a Journey</td>

            <td data-label="Required Marketing Cloud Engagement Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e41 ">Email &gt; Subscribers &gt; Data Extension &gt; View</td>

          </tr>
          <tr class="">
            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e38 ">Create Journey Templates</td>

            <td data-label="Required Marketing Cloud Engagement Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19679e41 ">Content Builder &gt; Asset &gt; Create</td>

          </tr>
        </tbody>
      </table>

For more details about the permissions granted with user roles in Journey Builder, see [Journey Builder Roles](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_journey_builder_roles.htm&language=en_US) and [Marketing Cloud Engagement Roles](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_marketing_cloud_roles.htm&language=en_US).