---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5c2e3954873b3c44ddaf4a107f725a0563f56a9a971f0af59d63fce312817c7
title: Configure Marketing Cloud Personalization Gears
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_gear.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_gear.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25cb0b5d0496b0811e3c4bf4218273776634eebd72de6a05e50347c34a07d165
description: The gears framework in Marketing Cloud Personalization allows you to integrate Personalization with other systems, take advantage of reusable templates, and access the rich analytics data stored in Marketing Cloud Personalization. You can enable or disable individual gears. For some gears, you can configure gear settings in the UI.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Configure Marketing Cloud Personalization Gears

The gears framework in Marketing Cloud Personalization allows you to integrate Personalization with other systems, take advantage of reusable templates, and access the rich analytics data stored in Marketing Cloud Personalization. You can enable or disable individual gears. For some gears, you can configure gear settings in the UI.

1. In the main navigation menu, hover over **Gears** and select **Gears**.
    
    The Installed Gears screen displays a list of installed gears, including its name, a description, its status (enabled or disabled), and category.
2. Navigate to the gear that you want to configure.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:50%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90260e62">Gear Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90260e65">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90260e68">Related Documentation</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Account</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports Account ETL feeds.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_account_data_feed.htm&amp;release=264.0.0&amp;type=5" title="Use the Account ETL data feed to update account information in Unified Account Profiles.">Account ETL Data Feed</a>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Campaign Stats Tracking</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Tracks campaign statistics, including impressions,
                  click-throughs, dismissals, and recommendations. Template requirements
                  apply.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>Developer Documentation: <a href="https://developer.salesforce.com/docs/marketing/personalization/guide/campaign-stats-tracking.html" target="_blank">Tracking Personalization Web
                        Campaign Statistics</a></li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Commerce</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports Salesforce Commerce integration and
                  associated ETL feeds.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_product_data_feed.htm&amp;release=264.0.0&amp;type=5" title="Use the Product ETL data feed to update the products in your catalog and to add new products.">Product ETL Data Feed</a>
                    </li>

                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_product_localization_data_feed.htm&amp;release=264.0.0&amp;type=5" title="Localize your catalog items based on language and country codes to display product information with the locale-specific data for each item. Used with the Product ETL data feed, the Product Localization ETL data feed enhances your catalog with a localized experience.">Product Localization ETL Data Feed</a>
                    </li>

                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_transaction_data_feed.htm&amp;release=264.0.0&amp;type=5" title="Use the Transaction ETL data feed to bulk upload transactions to associate purchases of items with individual user profiles.">Transaction ETL Data Feed</a>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Common</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports various ETL feeds and associated
                  configuration options.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_catalog_object_data_feed.htm&amp;release=264.0.0&amp;type=5" title="Use the Catalog Object ETL data feed to update articles, blog posts, and custom catalog objects.">Catalog Object ETL Data Feed</a>
                    </li>

                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_catalog_localization_data_feed.htm&amp;release=264.0.0&amp;type=5" title="Use the Catalog Localization ETL data feed to localize data for items in your catalog.">Catalog Localization ETL Data Feed</a>
                    </li>

                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_category_data_feed.htm&amp;release=264.0.0&amp;type=5" title="Use the Category ETL data feed to add categories to your catalog when creating your category hierarchies. You can update categories by uploading subsequent files that include existing category IDs. Categories are configured by default, but you can add attributes for them.">Category ETL Data Feed</a>
                    </li>


                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_external_email_campaign_events_data_feed.htm&amp;release=264.0.0&amp;type=5" title="You can use the External Email Campaign Events ETL data feed to import data from email campaigns that were sent by an external email service provider (ESP). Data can include sends, opens, and clicks.">External Email Campaign Events ETL Data Feed</a>
                    </li>

                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_promotion_data_feed.htm&amp;release=264.0.0&amp;type=5" title="Use the Promotion ETL data feed to add promotions for your catalog for both rule-based and machine learning-driven cross-channel decisioning.">Promotion ETL Data Feed</a>
                    </li>

                    <li>SegmentDelta ETL and SegmentReplace ETL (see <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_create_manual.htm&amp;release=264.0.0&amp;type=5" title="Manual segments consist of a fixed, specified list of users, as opposed to rule-based segments, whose users are determined in real time based on a defined set of criteria. Create manual segments to group known users, or accounts, based on data that the Personalization system doesn’t collect or data that’s available through third-party integrations.">Create Manual Segments for Marketing Cloud Personalization</a>)</li>

                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_user_data_feed.htm&amp;release=264.0.0&amp;type=5" title="Use the User ETL data feed to update Unified Custom Profiles, and Unified Account Profiles if you have B2B Detect. Personalization stores user profiles for each anonymous and known user in the system.">User ETL Data Feed</a>
                    </li>


                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Content Gear</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Deprecated. Instead, for Article ETL and Blog ETL
                  settings, use the Dimension ETL functionality in the Common
                  Gear.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>Refer to the Common gear settings.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Corvus</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports queries in the Corvus AI and returns
                  Contextual Bandit results in a campaign template.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>Developer Documentation: <a href="https://developer.salesforce.com/docs/marketing/personalization/guide/corvus-ai.html" target="_blank">Corvus AI</a></li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Display Utilities</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Provides capabilities for displaying templates based
                  on user inactivity, exit intent, and scroll position.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>Developer Documentation: <a href="https://developer.salesforce.com/docs/marketing/personalization/guide/web-template-display-utilities.html" target="_blank">Web Template Display
                        Utilities</a></li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Email</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports email functionality, including
                  subscriber-related ETLs feeds.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">n/a</td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Flicker Defender</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Helps prevent flicker caused by the rendering of
                  personalized content (templates/campaigns) served by the Marketing
                  Cloud Personalization platform.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>Developer Documentation: <a href="https://developer.salesforce.com/docs/marketing/personalization/guide/flicker-defender.html" target="_blank">Flicker Defender</a></li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Handlebars Templates</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports the rendering of handlebar templates built
                  in the Visual Editor.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>Developer Documentation: <a href="https://developer.salesforce.com/docs/marketing/personalization/guide/web-template-handlebars.html" target="_blank">Web Template
                        Handlebars</a></li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Hotel</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports Hotel Gear components that are accessible to
                  hotel clients.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear.htm&amp;release=264.0.0&amp;type=5" title="The Hotel Gear is a data model you can use to feed data from your hotel booking systems into Marketing Cloud Personalization. You can use the data for segmentation, as well as for campaign and promotion targeting.">Hotel Gear Integration</a>
                    </li>

                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear_activate.htm&amp;release=264.0.0&amp;type=5" title="Activate the Hotel Gear to bring in data from your hotel booking systems. The Hotel Gear is dataset-specific, so you must activate it for each dataset that has campaigns or promotions that you want to target with booking system data. You send booking system data by the Booking ETL data feed.">Activate the Hotel Gear</a>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Journey Builder</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Adds a user to Journey Builder on Segment
                  Join.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_journey_builder.htm&amp;release=264.0.0&amp;type=5" title="The Personalization system constantly gathers data about your users, your catalog, and other systems through channel events, API events, and data feeds to update segments in real time. Use segments to add users to journeys in Journey Builder within moments of the data changing as they join segments. Complete the following steps to export a segment to Journey Builder.">Export a Segment to Journey Builder</a>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Journey Builder Action</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Workflow Action that enters a user into a
                  Journey.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_save_global_template_dataset.htm&amp;release=264.0.0&amp;type=5" title="A triggered template defines the data to pass to Journey Builder. You can modify it for each campaign experience, such as which recipe to show to the qualified user. To create a triggered campaign, you must have a triggered template in your dataset. Marketing Cloud Personalization includes a standard template that you can add fields to. If you need options other than what’s included in the default template, have your developer create a template.">Configure a Triggered Campaign Template</a>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Profile Objects</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports Profile Object ETL feeds.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_user_profile_object_data_feed.htm&amp;release=264.0.0&amp;type=5" title="Use the User Profile Object ETL data feed to update the user profile objects you create.">User Profile Object ETL Data Feed</a>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Recommendations</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports product or content recommendations using
                  machine learning algorithms informed by real-time customer behavior,
                  engagement, and context.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>Developer Documentation: <a href="https://developer.salesforce.com/docs/marketing/personalization/guide/recommendations.html?q=gear" target="_blank">Recommendations</a></li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Rules</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports segment and campaign targeting rules, such
                  as Action Count, User Attribute, Visit Count, and others.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_category_rule.htm&amp;release=264.0.0&amp;type=5" title="Marketing Cloud Personalization provides various categories and accompanying rules for use with segments. When a user interacts with one of your channels, the Personalization system identifies the segments they belong to based on real-time session activity. Because segment updates happen in real time, membership changes occur immediately.">Segment Categories and Rules</a>
                    </li>

                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_rule.htm&amp;release=264.0.0&amp;type=5" title="There are a variety of rules that you can add for campaign targeting and rule-based campaign experiences when you create or edit a campaign.">Rule Categories</a>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Salesforce CDP</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports inbound activations from Salesforce <span>Data 360</span>.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_activation_data_feed.htm&amp;release=264.0.0&amp;type=5" title="Use the Data 360 Activation ETL data feed (SalesforceCDPActivationETL) to import user profile and segment data from Data 360 into Marketing Cloud Personalization using the connector in Data 360.">Data 360 Activation ETL Data Feed</a>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Segment File Exporter</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Exports segment memberships.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_sftp.htm&amp;release=264.0.0&amp;type=5" title="Set up a nightly feed or a one-time export to synchronize segments with the Personalization SFTP. You can then use these segments in other systems to target cross-channel communications. For example, you can synchronize a segment to Marketing Cloud Engagement to target a specific group with an email communication.">Export a Segment to the Marketing Cloud Personalization SFTP</a>
                    </li>

                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_create_user_profile.htm&amp;release=264.0.0&amp;type=5" title="Use user profile attributes to create segments for your campaigns and target users based on those attributes.">Create a Segment Based on User Profile Attributes</a>
                    </li>

                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_marketing_cloud_steps.htm&amp;release=264.0.0&amp;type=5" title="Set up a nightly feed or a one-time export to synchronize Personalization segments with Marketing Cloud Engagement. For example, you can synchronize a segment to target a specific group with an email communication.">Export a Segment to Marketing Cloud Engagement</a>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Surveys</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports surveys for Web templates.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_survey_create.htm&amp;release=264.0.0&amp;type=5" title="Create a survey for a web campaign. Surveys are deployed in web campaigns, so you have access to all the targeting rules and testing capabilities in Personalization. You can use survey data to create user segments, enhance personalization experiences, A/B test to validate business impact, and analyze feedback results.">Create a Survey</a>
                    </li>

                    <li>Developer Documentation: <a href="https://developer.salesforce.com/docs/marketing/personalization/guide/web-surveys.html?q=gear" target="_blank">Web Surveys</a></li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">System Tools</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Provides tools such as the Campaign Debugger.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>Developer Documentation: <a href="https://developer.salesforce.com/docs/marketing/personalization/guide/campaign-debugger.html" target="_blank">Campaign Debugger</a>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e62 ">Visual Editor</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e65 ">Supports the Visual Editor used to personalize Web
                  Campaigns.</td>

                <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e68 ">
                  <ul>
                    <li>
                      <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_visual_editor.htm&amp;release=264.0.0&amp;type=5" title="Learn how to set up the Visual Editor.">Set Up the Visual Editor</a>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
3. To change the gear status, click the gear name and, in the right panel, click **Enabled** or **Disabled**.
4. Some gears have additional settings you can configure. To configure other gear settings, click the gear name and, in the right panel, click **CONFIGURE**, change any settings you want to update, and then click **SAVE**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Changing a gear setting in the UI is a no-code way to influence gear behavior. Configuring gears in the UI differs from customizing gears used in campaign templates, which requires coding (as described in [Custom Interface and Template Configuration](https://developer.salesforce.com/docs/marketing/personalization/guide/custom-interface-template-configuration.html)).
    
    The following table describes configurable gear settings. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:80%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90260e737">Gear Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90260e739">Configurable Fields</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e737 ">Account</td>
                <td data-label="Configurable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e739 ">
                  <ul>
                    <li><strong class="uicontrol">Account Etl Origin</strong>—the channel over
                      which Account ETLs are received</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e737 ">Commerce</td>
                <td data-label="Configurable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e739 ">
                  <ul>
                    <li><strong class="uicontrol">Product Etl Origin</strong>—the channel over
                      which Product ETLs are received</li>
                    <li><strong class="uicontrol">Product Etl Mark Excluded OOS</strong>—Select to
                      mark as zero (0) the inventory of all products in the catalog
                      not in the file.</li>
                    <li><strong class="uicontrol">Transaction Etl Sort Before
                        Grouping</strong>—Select to sort the data in the Transaction
                      ETL before grouping.</li>
                    <li><strong class="uicontrol">Transaction Etl Origin</strong>—the channel over
                      which Transaction ETLs are received</li>
                    <li><strong class="uicontrol">Locale Product Etl Origin</strong>—the channel
                      over which Locale Product ETLs are received</li>
                    <li><strong class="uicontrol">Locale Product Etl Sort Before
                        Grouping</strong>—Select to sort the data in the Locale
                      Product ETL before grouping.</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e737 ">Common</td>
                <td data-label="Configurable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e739 ">
                  <ul>
                    <li><strong class="uicontrol">User ETL Channel</strong>—the channel for User
                      ETLs</li>
                    <li><strong class="uicontrol">Catalog Object ETL Channel</strong>—the channel
                      for Catalog Object ETLs</li>
                    <li><strong class="uicontrol">Catalog Object Locale ETL Channel</strong>—the
                      channel for Catalog Object Locale ETLs</li>
                    <li><strong class="uicontrol">Article ETL Channel</strong>—the channel for
                      Article ETLs</li>
                    <li><strong class="uicontrol">Blog ETL Channel</strong>—the channel for Blog
                      ETLs</li>
                    <li><strong class="uicontrol">Dimension ETL Channel</strong>—the channel for
                      Dimension ETLs</li>
                    <li><strong class="uicontrol">Sort Dimensions Before Grouping</strong>—Select
                      to sort dimensions before grouping.</li>
                    <li><strong class="uicontrol">Promotion ETL Channel</strong>—the channel for
                      Promotion ETLs</li>
                    <li><strong class="uicontrol">Sort Promotions Before Grouping</strong>—Select
                      to sort promotions before grouping.</li>
                    <li><strong class="uicontrol">External Campaign Event ETL Channel</strong>—the
                      channel for External Campaign Event ETLs</li>
                    <li><strong class="uicontrol">Category ETL Channel</strong>—the channel for
                      Category ETLs</li>
                    <li><strong class="uicontrol">Segment Delta ETL Channel</strong>—the channel
                      for Segment Delta ETLs</li>
                    <li><strong class="uicontrol">Segment Replace ETL Channel</strong>—the channel
                      for Segment Replace ETLs</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e737 ">Email</td>
                <td data-label="Configurable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e739 ">
                  <ul>
                    <li><strong class="uicontrol">Subscription List</strong>—Select the
                      subscription list for ETL processing. </li>
                    <li><strong class="uicontrol">Subscription List Replace Mode ('Replace' or
                        'Merge')</strong>—Select whether to
                      <strong class="uicontrol">Replace</strong> or
                      <strong class="uicontrol">Replace</strong> subscription lists
                    </li>
                    <li><strong class="uicontrol">ETL Channel used for Subscriptions</strong>—the
                      ETL channel for subscriptions</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e737 ">Hotel</td>
                <td data-label="Configurable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e739 ">
                  <ul>
                    <li><strong class="uicontrol">Booking Statuses</strong>—Create status values
                      for hotel bookings.</li>
                    <li><strong class="uicontrol">Hotel Booking ETL Sort Before
                        Grouping</strong>—Select to sort data in the Hotel Booking
                      ETL before grouping.</li>
                    <li><strong class="uicontrol">Hotel Booking ETL Origin</strong>—the channel
                      over which Hotel Booking ETLs are received</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e737 ">Profile Objects</td>
                <td data-label="Configurable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e739 ">
                  <ul>
                    <li><strong class="uicontrol">User Profile Object Etl Origin</strong>—the
                      channel over which User Profile Object ETLs are received</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Gear Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e737 ">Segment File Exporter</td>
                <td data-label="Configurable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d90260e739 ">
                  <ul>
                    <li><strong class="uicontrol">Beta Segment Export</strong>—Select to optimize
                      the export of large segments.</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>