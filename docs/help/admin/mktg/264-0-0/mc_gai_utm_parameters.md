---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9c08657b2195d37c0786d73f064903dd4ddf0c1c6452d3b45a85b47f8c4a2c7
title: Setting Up Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_gai_utm_parameters.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_gai_utm_parameters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8a30bf3525d0e4789ccbea05cf5a9224d86fbfde96993c5bbc1aa2ce5ea2220
description: UTM parameters help you measure how clicks from your messages relate to activities on your websites. After you set up these parameters, Marketing Cloud Engagement appends them to the URLs in your messages.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Setting Up Parameters

UTM parameters help you measure how clicks from your messages relate to activities on your websites. After you set up these parameters, Marketing Cloud Engagement appends them to the URLs in your messages.

## Channel Support

Links in your email messages include all the parameters that you set up in Parameter Manager, unless link tracking is disabled for the email address. In SMS activities, the Campaign Term, Campaign Content, and Subscriber ID parameters aren’t tracked.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example

URLs that include UTM parameters resemble this example.

`https://www.example.com?utm_source=sfmc&utm_medium=email&utm_campaign=TestCampaign&utm_term=MyLink123&utm_content=123456&utm_id=f521708e-db6e-478b-9731-8243a692c2d5&sfmc_id=245678&sfmc_activityid=598741568`

## Parameter Information

This table lists the UTM parameters that Engagement can pass to Google Analytics.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52647e64">Parameter Key</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52647e67">Parameter Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52647e70">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e64 ">
              <samp class="parmname">utm_source</samp>
            </td>

            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e67 ">Campaign Source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e70 ">Use this configurable parameter to track the source of web activity.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e64 ">
              <samp class="parmname">utm_medium</samp>
            </td>

            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e67 ">Campaign Medium</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e70 ">This configurable parameter tracks which channels, such as email or SMS, drive
              the web activity.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e64 ">
              <samp class="parmname">utm_campaign</samp>
            </td>

            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e67 ">Campaign Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e70 ">
              <p>Use this configurable parameter to identify a product promotion or strategic
                campaign. There are two options.</p>
              <ul>
                <li>Set per Message—Enter a custom campaign name for each email activity in the
                  Journey Builder Email Send Flow. </li>

                <li>Message Name—The campaign name inherits the name of the email sent.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e64 ">
              <samp class="parmname">utm_term</samp>
            </td>

            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e67 ">Campaign Term</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e70 ">This required nonconfigurable parameter analyzes individual links within
              messages. This parameter is populated with link alias text associated with the
              content asset.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e64 ">
              <samp class="parmname">utm_content</samp>
            </td>

            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e67 ">Campaign Content</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e70 ">This required nonconfigurable parameter tracks the effectiveness of an
              Engagement content asset. This parameter is populated with the content asset
              ID.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e64 ">
              <samp class="parmname">utm_id</samp>
            </td>

            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e67 ">Campaign ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e70 ">This required nonconfigurable parameter links activity within an Engagement
              journey and is populated with the journey ID. Engagement generates this parameter to
              link activity in Journey Builder.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e64 ">
              <samp class="parmname">sfmc_id</samp>
            </td>

            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e67 ">Subscriber ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e70 ">This nonconfigurable parameter is required to create persistent user IDs
              between Engagement and Google Analytics. </td>

          </tr>
          <tr class="">
            <td data-label="Parameter Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e64 ">
              <samp class="parmname">sfmc_activityid</samp>
            </td>

            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e67 ">Activity ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52647e70 ">This required nonconfigurable parameter is appended to every link in a journey
              for supported channels. When a subscriber clicks a link, Engagement passes this
              parameter to Google Analytics. The associated Google Analytics behavioral metrics
              are then reported for the specific activity in a journey.</td>

          </tr>
        </tbody>
      </table>

For more information about the UTM parameters that Google Analytics supports, see [Collect campaign data with custom URLs](https://support.google.com/analytics/answer/1033863#zippy=%2Cin-this-article) in the Google Analytics documentation.

- **[Configure Google Analytics Tracking Parameters in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_gai_configure_parameters.htm&release=264.0.0&type=5)**  
    Associate your subscribers with Google Analytics 4 audiences with UTM parameters. Marketing Cloud Engagement automatically applies these parameters to the links in your messages.

#### See Also

- [Collect campaign data with custom URLs (Google Analytics documentation)](https://support.google.com/analytics/answer/1033863?hl=en)