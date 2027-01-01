---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99e92f086e83029d82eb41b522d6078ecbe53c9215a2a95a910b3222a0dc4c35
title: Link Core Activations to the Marketing Cloud Engagement Contact Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_mcdf_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_mcdf_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2124b8d244901b699990b041496d48da69e2ac7fa91e7289bc0245f86ea9316
description: Data specialists perform these steps in Marketing Cloud Engagement to establish the data foundation.
products:
  - Data 360
release: "264"
---
# Link Core Activations to the Marketing Cloud Engagement Contact Model

Data specialists perform these steps in Marketing Cloud Engagement to establish the data foundation.

1. [Create attribute groups](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_who_receives_your_message.htm&type=5&language=en_US) in Contact Builder.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209055e34">Implementation Pattern</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209055e36">Example Attribute Groups</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Implementation Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d209055e34 ">Core Audience Model</td>
                <td data-label="Example Attribute Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d209055e36 ">
                  <ul>
                    <li>SF CDP</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Implementation Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d209055e34 ">Collective Core Audience model</td>
                <td data-label="Example Attribute Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d209055e36 ">
                  <ul>
                    <li>Identity &amp; Consent</li>
                    <li>Subscriptions &amp; Preferences</li>
                    <li>Demographics &amp; Psychographics</li>
                    <li>Ecommerce </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
2. In each attribute group, data specialists link the data extensions that marketers activated in Data 360.
    
    - Ensure that the data deletion feature is turned off for the commonly shared data extensions.
    - Relate the Individual data extensions with a 1:1 relationship to the root on ContactKey↔Individual ID.
    - Link the activated Unified Individual data extensions directly to the Individual data extension in a 1:1 relationship Individual ID↔Individual ID.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209055e80">Implementation Pattern</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209055e82">Example Attribute Groups</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209055e84">Example Data Extensions in the Attribute Groups</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Implementation Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d209055e80 ">Core Audience Model</td>
                <td data-label="Example Attribute Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d209055e82 ">
                  <ul>
                    <li>SF CDP</li>
                  </ul>
                </td>
                <td data-label="Example Data Extensions in the Attribute Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d209055e84 ">
                  <ul>
                    <li>MC Core All</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Implementation Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d209055e80 ">Collective Core Audience model</td>
                <td data-label="Example Attribute Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d209055e82 ">
                  <ul>
                    <li>Identity &amp; Consent</li>
                    <li>Subscriptions &amp; Preferences</li>
                    <li>Demographics &amp; Psychographics</li>
                    <li>Ecommerce </li>
                  </ul>
                </td>
                <td data-label="Example Data Extensions in the Attribute Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d209055e84 ">
                  <ul>
                    <li>MC Identity &amp; Consent</li>
                    <li>MC Subscriptions &amp; Preferences</li>
                    <li>MC Demographics &amp; Psychographics</li>
                    <li>MC ecommerce</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
3. In Marketing Cloud Engagement, create a Contact Model attribute group for ad hoc campaigns.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note To prevent data sprawl and performance impacts, turn on the data deletion feature only for the ad hoc data extensions so that their stored data is deleted after the journey is complete. It’s also best practice to routinely check and delete old data extensions from the Contact Model.