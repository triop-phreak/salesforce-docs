---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7c0a27823839907c4892d22f3e7a10eb5546511505880528144a5cd65c87226
title: Bi-directional Data Exchange with Deep Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_deep_linking_setup_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_deep_linking_setup_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ebab1f469a18657327a588cd96f9de9bc526322c8cc8fdd47e1ccc2dcd402a2
description: Connect internal and external mobile apps to the Consumer Goods Cloud mobile app with deep links to exchange data in real time. Use deep links for planogram scenarios, KPI integration, survey data capture, and Data Cloud analytics.
products:
  - Consumer Goods
release: "264"
---
# Bi-directional Data Exchange with Deep Links

Connect internal and external mobile apps to the Consumer Goods Cloud mobile app with deep links to exchange data in real time. Use deep links for planogram scenarios, KPI integration, survey data capture, and Data Cloud analytics.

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
              <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Here are a few recommendations on implementing deep links for planograms within CG Cloud. Customize the CG Cloud mobile app process flows and business logic to tailor the handling of incoming data via deep link and manage the app behavior.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49797e65">Purpose</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49797e68">Recommended Approach</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49797e71">Implementation guidance</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e65 ">Contextual KPI integration via deep links</td>

          <td data-label="Recommended Approach" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e68 ">
            <p>Send only targeted, relevant KPIs essential for the sales rep's current visit.</p>
            <p style="margin-bottom:0;">This approach optimizes data transfer, speeds up loading, and improves app
              performance.</p>
          </td>

          <td data-label="Implementation guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e71 ">For a planogram audit, transmit out-of-stock and empty-shelf KPIs to the product
            survey page. Integrate other KPIs like pricing or distribution integrated through data
            lakes such as Data Cloud.</td>

        </tr>
        <tr class="">
          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e65 ">Tailor KPI relevance based on user persona</td>

          <td data-label="Recommended Approach" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e68 ">
            <p>Design deep link integrations based on the specific needs and workflows of the
              target user persona.</p>
            <p>For example,</p>
            <ul>
              <li>Sales reps use image recognition apps to collect planogram KPIs such as pricing,
                distribution, and product availability.</li>

              <li>Merchandisers focus on survey completion and don't require real-time mobile app
                data. For this role, incorporate relevant KPIs directly into Data Cloud.</li>

            </ul>
          </td>

          <td data-label="Implementation guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e71 ">
            <p>For sales reps, set up a link to send only the required KPIs, such as out-of-stock
              products and empty shelves, through the customization layer. The customization layer
              then automatically puts the KPIs into the product survey page of the CG Cloud mobile
              app.</p>
            <p style="margin-bottom:0;">In your custom project, ensure that the app's customization layer includes
              validation for incoming KPIs to filter irrelevant records. The app should save only
              the ‌exceptions related to relevant KPIs.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e65 ">Efficient survey data management (saving by exception)</td>

          <td data-label="Recommended Approach" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e68 ">
            <p>Persist only those survey responses that deviate from expected values.</p>
            <p style="margin-bottom:0;">This approach reduces data storage and synchronization volume.</p>
          </td>

          <td data-label="Implementation guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e71 ">
            <p>Set up custom logic in CG Cloud mobile app to compare responses against targets and
              save exceptions.</p>
            <p style="margin-bottom:0;">The mobile app can save a maximum of 300 data points or exceptions per visit.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e65 ">Focused deep link integration for actionable KPIs</td>

          <td data-label="Recommended Approach" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e68 ">Use deep link integration for the KPIs that require immediate user action or
            scenarios where live data is crucial for decision-making or task completion.</td>

          <td data-label="Implementation guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e71 ">Avoid implementing deep links for all survey results.</td>

        </tr>
        <tr class="">
          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e65 ">Event-based data synchronization after visit completion</td>

          <td data-label="Recommended Approach" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e68 ">
            <p>Set up an event-based sync process to upload survey data after a visit.</p>
            <p style="margin-bottom:0;">This approach ensures up-to-date results for analysis and follow-up.</p>
          </td>

          <td data-label="Implementation guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e71 ">Use the Complete Call or Complete Cancel Call sync option in CG Cloud's <a href="https://help.salesforce.com/s/articleView?id=ind.cg_admin_create_call_templates.htm&amp;release=264.0.0&amp;type=5" title="Use visit templates to control visit rules and create types of visits. The visit icons visible on mobile devices depend on the meta type that you select during visit creation."><u>Visit Template</u></a> settings.</td>

        </tr>
        <tr class="">
          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e65 ">Comprehensive KPI repository in Data Cloud</td>

          <td data-label="Recommended Approach" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e68 ">Integrate complete historical KPI data into a data lake like Salesforce Data
            Cloud. Data Cloud efficiently handles large datasets, ideal for comprehensive analysis
            and reporting.</td>

          <td data-label="Implementation guidance" class="slds-cell-wrap" style="vertical-align:top;" headers="d49797e71 ">Avoid integrating historical KPIs directly into standard Salesforce
            objects.</td>

        </tr>
      </tbody>
    </table>

- **[Considerations and Guidelines for Deep Link Setup](https://help.salesforce.com/s/articleView?id=ind.retail_deep_linking_setup_considerations_guidelines.htm&release=264.0.0&type=5)**  
    Learn about the URL size limits and external app setup requirements. Deep link events function correctly when the Consumer Goods Cloud (CG Cloud) mobile app is running in the background. The CG Cloud mobile app has only a custom URL scheme and uses Base64 encoded JSON payload. Review the setup considerations before you use the CG Cloud mobile app from external apps.
- **[Sample Definition to Shows Success or Failure Message for an Action](https://help.salesforce.com/s/articleView?id=ind.retail_deep_linking_show_dialogbox_for_action_sample_definition.htm&release=264.0.0&type=5)**  
    Define a function, in this case, to handle incoming mobile links in the Consumer Goods mobile app and show the appropriate message to the user. The showMessageBox function shows a message to the user based on the success or failure of an action.