---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 529a83cd7f0418f769085b6c8c0a2dc2a9d4d81a3ce6213dadc96f1d3e4c1c65
title: Marketing Cloud Engagement Data Bundle Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_mc_bundle_data_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_mc_bundle_data_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60a0e5cc00c124734250bfb32d4763b0767516a6f29c000bc83d9a32177eac03
description: When ingesting data from Marketing Cloud Engagement, Data 360 creates data streams and data lake objects (DLOs) for each starter bundle, along with schema and mappings to data model objects (DMOs).
products:
  - Data 360
release: "264"
---
# Marketing Cloud Engagement Data Bundle Information

When ingesting data from Marketing Cloud Engagement, Data 360 creates data streams and data lake objects (DLOs) for each starter bundle, along with schema and mappings to data model objects (DMOs).

Marketing Cloud Engagement starter data bundle data streams are grouped in data types: campaigns and journeys, contact, or engagement data. Learn about the created data streams, their associated bundles and categories, and links to mapping reference documentation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:41.68096054888508%">
          <col style="width:22.29845626072041%">
          <col style="width:17.152658662092623%">
          <col style="width:18.867924528301888%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d39839e51">Type, Description, and Reference</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d39839e54">Data Stream</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d39839e57">Bundle</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d39839e60">Category</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type, Description, and Reference" class="slds-cell-wrap" rowspan="8" style="text-align:left;vertical-align:top;" headers="d39839e51 ">
              <p>
                <strong class="uicontrol">Campaigns and Journeys</strong>
              </p>
              <p>These data streams relate
                to campaign and journey data associated with Marketing Cloud Engagement.</p>
              <p style="margin-bottom:0;">
                <a href="https://developer.salesforce.com/docs/atlas.en-us.248.0.c360a_api.meta/c360a_api/c360dm_mce_campaigns.htm" target="_blank">Marketing Cloud
                  Engagement: Campaigns and Journeys</a>
              </p>
            </td>

            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Campaign</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email, WhatsApp</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Other</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Email Publication</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Other</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Email Template</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Other</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Journey</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email, WhatsApp</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Other</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Journey Activity</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email, WhatsApp</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Profile</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Push Template</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">MobilePush</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Other</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC SMS Template</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">MobileConnect, WhatsApp</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Other</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC WhatsApp Message Template</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">WhatsApp</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Other</td>

          </tr>
          <tr class="">
            <td data-label="Type, Description, and Reference" class="slds-cell-wrap" rowspan="5" style="text-align:left;vertical-align:top;" headers="d39839e51 ">
              <p>
                <strong class="uicontrol">Contact</strong>
              </p>
              <p>These data streams relate to contact
                data found in Marketing Cloud Engagement.</p>
              <p style="margin-bottom:0;">
                <a href="https://developer.salesforce.com/docs/atlas.en-us.248.0.c360a_api.meta/c360a_api/c360dm_mce_contact.htm" target="_blank">Marketing Cloud
                  Engagement: Contact Mappings</a>
              </p>
            </td>

            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Contact Point App</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">MobilePush</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Profile</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Contact Point Email</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Profile</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Contact Point Phone</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">MobileConnect, WhatsApp</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Profile</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Contact Point WhatsApp</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">WhatsApp</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Profile</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Subscriber</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email, WhatsApp</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Profile</td>

          </tr>
          <tr class="">
            <td data-label="Type, Description, and Reference" class="slds-cell-wrap" rowspan="15" style="text-align:left;vertical-align:top;" headers="d39839e51 ">
              <p>
                <strong class="uicontrol">Engagement</strong>
              </p>
              <p>These data streams relate to
                engagement data found in Marketing Cloud Engagement.</p>
              <p style="margin-bottom:0;">
                <a href="https://developer.salesforce.com/docs/atlas.en-us.248.0.c360a_api.meta/c360a_api/c360dm_mce_engagement.htm" target="_blank">Marketing Cloud
                  Engagement: Engagement Mappings</a>
              </p>
            </td>

            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC EES Email Snapshot</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Other</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC EES Push Snapshot</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">MobilePush</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Other</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Einstein Email Scores</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email, MobilePush</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Insights</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Email Complaint</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Email Engagement Bounce</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Email Engagement Click</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Email Engagement Open</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Email Engagement Send</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Email Unsubscribe</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">Email</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Msg Engagement Event</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">MobileConnect, WhatsApp</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Push Engagement Event</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">MobilePush</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC Push Undeliver Event</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">MobilePush</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC WhatsApp MO Event</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">WhatsApp</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC WhatsApp Send Event </td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">WhatsApp</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Engagement</td>

          </tr>
          <tr class="">
            <td data-label="Data Stream" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e54 ">SFMC WhatsApp Tracking Event</td>

            <td data-label="Bundle" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e57 ">WhatsApp</td>

            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d39839e60 ">Engagement</td>

          </tr>
        </tbody>
      </table>