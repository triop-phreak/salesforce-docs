---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5b7fb6385c9a5576176acc36202b3c5521907740adf52a604994b6b699ce1fe
title: How Personalization and Sales and Service Cloud Integration Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_sales_service_cloud_connector_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_connector_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 940eb78d4781cc2213f4f496a736871d4a479fbd5c1394a45846eb0dc04a3edb
description: Learn about how the integration works and how data is shared between Marketing Cloud Personalization and Sales and Service Cloud.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# How Personalization and Sales and Service Cloud Integration Works

Learn about how the integration works and how data is shared between Marketing Cloud Personalization and Sales and Service Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:17.678100263852244%">
        <col style="width:17.678100263852244%">
        <col style="width:12.532981530343006%">
        <col style="width:17.941952506596305%">
        <col style="width:34.168865435356196%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77399e43">DATA SHARED</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77399e46">Direction </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77399e49">INTEGRATION TYPE</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77399e52">DATA SYNCHRONIZATION</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77399e55">How the Integration Works</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="DATA SHARED" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e43 ">
            <p style="margin-bottom:0;">Contacts, leads, and accounts</p>
          </td>

          <td data-label="Direction" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e46 ">
            <p style="margin-bottom:0;">Bidirectional</p>
          </td>

          <td data-label="INTEGRATION TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e49 ">
            <p style="margin-bottom:0;">Bidirectional API configured in third-party integrations</p>
          </td>

          <td data-label="DATA SYNCHRONIZATION" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e52 ">
            <p style="margin-bottom:0;">Nightly</p>
          </td>

          <td data-label="How the Integration Works" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e55 ">
            <ul>
              <li>Pushes to contacts and accounts</li>

              <li>Pulls from leads, contacts, and accounts</li>

              <li>Retrieves standard and custom fields for matched audiences</li>

              <li>Updates Salesforce CRM with key personalization engagement data in
                custom fields</li>

            </ul>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_crm.htm&amp;release=264.0.0&amp;type=5" title="Share data between Marketing Cloud Personalization and Salesforce CRM. Send Personalization user and visitor information to Salesforce CRM. Receive CRM data associated with text fields, dropdown menus, numeric values, or segments.">Integrate Marketing Cloud Personalization with Salesforce CRM</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="DATA SHARED" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e43 ">
            <p style="margin-bottom:0;">Affinities component</p>
          </td>

          <td data-label="Direction" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e46 ">
            <p style="margin-bottom:0;">From Personalization to Sales and Service Cloud</p>
          </td>

          <td data-label="INTEGRATION TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e49 ">
            <p style="margin-bottom:0;">API from AppExchange</p>
          </td>

          <td data-label="DATA SYNCHRONIZATION" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e52 ">
            <p style="margin-bottom:0;">Real time</p>
          </td>

          <td data-label="How the Integration Works" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e55 ">
            <ul>
              <li>Lightning component</li>

              <li>Managed package</li>

              <li>Shows individual affinities from a defined time period on Sales and
                Service Cloud record pages</li>

            </ul>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_mgd_pkg_affinities_component_add.htm&amp;release=264.0.0&amp;type=5" title="Add the Affinities component to view affinity data from Marketing Cloud Personalization for a lead or contact.">Add the Affinities Component to the Contact or Lead Page</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="DATA SHARED" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e43 ">Event Stream component</td>

          <td data-label="Direction" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e46 ">From Personalization to Sales and Service
            Cloud</td>

          <td data-label="INTEGRATION TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e49 ">API from AppExchange</td>

          <td data-label="DATA SYNCHRONIZATION" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e52 ">Real time</td>

          <td data-label="How the Integration Works" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e55 ">
            <ul>
              <li>Lightning component</li>

              <li>Managed package</li>

              <li>Shows what customers are doing in real time</li>

            </ul>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_mgd_pkg_event_stream_add.htm&amp;release=264.0.0&amp;type=5" title="Watch your customers interact with your business in real-time as well as view historical activities right on a Contacts or Leads page with the event stream component of the Personalization managed package. Events are based on the data provided by the Interactions SDK or Sitemap. For custom events, you can view event name, URL (if applicable), timestamp, and channel.">Add the Customer Event Stream Component to a Contacts or Leads Page</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="DATA SHARED" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e43 ">
            <p style="margin-bottom:0;">Next Best Promotion or Action </p>
          </td>

          <td data-label="Direction" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e46 ">
            <p style="margin-bottom:0;">From Personalization to Sales and Service Cloud</p>
          </td>

          <td data-label="INTEGRATION TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e49 ">
            <p style="margin-bottom:0;">API from AppExchange</p>
          </td>

          <td data-label="DATA SYNCHRONIZATION" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e52 ">
            <p style="margin-bottom:0;">Real time</p>
          </td>

          <td data-label="How the Integration Works" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e55 ">
            <ul>
              <li>Lightning component</li>

              <li>Managed package</li>

              <li>Uses personalization server-side campaigns to define the next best
                promotion or action based on a user’s Unified Customer Profile</li>

            </ul>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_server_side_campaign.htm&amp;release=264.0.0&amp;type=5" title="Server-side campaigns integrate testing and personalization at the server-to-server level. While Marketing Cloud Personalization handles the campaign logic, you need a developer to write the code to call the appropriate APIs and provide information about the website visitor.">Server-Side Campaigns</a> and <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_connector_server_side_campaign_next_best_offers.htm&amp;release=264.0.0&amp;type=5" title="To use the next-best offers component, you must configure server-side campaigns in Marketing Cloud Personalization. A developer must create the server-side template.">Configure Server-Side Campaigns for Next-Best-Offers</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="DATA SHARED" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e43 ">
            <p style="margin-bottom:0;">Next Best Recommendation</p>
          </td>

          <td data-label="Direction" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e46 ">
            <p style="margin-bottom:0;">From Personalization to Sales and Service Cloud</p>
          </td>

          <td data-label="INTEGRATION TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e49 ">
            <p style="margin-bottom:0;">API from AppExchange</p>
          </td>

          <td data-label="DATA SYNCHRONIZATION" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e52 ">
            <p style="margin-bottom:0;">Real time</p>
          </td>

          <td data-label="How the Integration Works" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e55 ">
            <ul>
              <li>Lightning component</li>

              <li>Managed package</li>

              <li>Uses personalization server-side campaigns to define the next best
                recommendation based on a user’s Unified Customer Profile</li>

            </ul>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_server_side_campaign.htm&amp;release=264.0.0&amp;type=5" title="Server-side campaigns integrate testing and personalization at the server-to-server level. While Marketing Cloud Personalization handles the campaign logic, you need a developer to write the code to call the appropriate APIs and provide information about the website visitor.">Server-Side Campaigns</a> and <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_connector_server_side_campaign_next_best_recommendations.htm&amp;release=264.0.0&amp;type=5" title="To use the next-best recommendations component, you must configure server-side campaigns in Marketing Cloud Personalization. A developer must create the server-side template.">Configure Server-Side Campaigns for Next-Best-Recommendations</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="DATA SHARED" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e43 ">
            <p style="margin-bottom:0;">Personalization Action for Flows</p>
          </td>

          <td data-label="Direction" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e46 ">
            <p style="margin-bottom:0;">From Sales and Service Cloud to Personalization</p>
          </td>

          <td data-label="INTEGRATION TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e49 ">
            <p style="margin-bottom:0;">API from AppExchange</p>
          </td>

          <td data-label="DATA SYNCHRONIZATION" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e52 ">
            <p style="margin-bottom:0;">Real time</p>
          </td>

          <td data-label="How the Integration Works" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d77399e55 ">
            <ul>
              <li>Managed package</li>

              <li>Flows Apex Action Element</li>

              <li>Sends Sales and Service record and field data to personalization in the
                form of identities, user attributes, and related profile objects</li>

            </ul>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_mgd_pkg_automate_data_w_flows.htm&amp;release=264.0.0&amp;type=5" title="Automatically send data that is specific to a Named Individual Profile from Sales or Service Cloud to Personalization.">Automate Data Sent for Personalization Using Flows</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Sales to Service Cloud Use Cases](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_use_case_sales_service.htm&language=en_US)