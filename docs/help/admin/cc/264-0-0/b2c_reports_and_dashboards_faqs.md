---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46a3c19957e3c74807e7fc54379d7b5a4d1ad57785cf26879e30b559b0d592ff
title: Reports & Dashboard FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_reports_and_dashboards_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_reports_and_dashboards_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ad31d9d1a9a5436b327ddc20ce37d5c0e5126875211a2c74859ee96619ac230
description: This topic applies to B2C Commerce Reports & Dashboards. Use this FAQ for a quick look at how to use The B2C Commerce Reports & Dashboards app. For more detailed information, Salesforce recommends that you reference the Reports & Dashboards documentation.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Reports & Dashboard FAQ

This topic applies to B2C Commerce Reports & Dashboards. Use this FAQ for a quick look at how to use The B2C Commerce Reports & Dashboards app. For more detailed information, Salesforce recommends that you reference the Reports & Dashboards documentation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54384e33">Updated January 1, 2021</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>What is the Reports &amp; Dashboards?</strong></p>
            <p>B2C Commerce Reports &amp; Dashboards provides enhanced analytics and
              reporting capabilities. Reports &amp; Dashboards gives business
              users easy-to-read dashboards that offer insight into revenue, top
              selling products, profitability of promotions, and more.</p>
            <p>Ecommerce teams can:</p>
            <ul>
              <li>Track revenue for a selected period to see daily highs and
                lows.</li>

              <li>Review the performance of Einstein Recommendations and identify
                optimization opportunities.</li>

              <li>See top-selling products down to the SKU level and identify
                co-buying product trends to identify movers and shakers such as
                products that have a significant sales increase over a previous
                period.</li>

              <li>Track promotion performance and profitability.</li>

              <li>Review dashboards across digital channels and select custom date
                ranges to compare sites, customer or device types, and
                more.</li>

              <li>See results for a single site or across all sites within a realm
                and for a specified period.</li>

              <li>View technical metrics for requests and response times for
                controllers and Open Commerce API (OCAPI).</li>

              <li>See real-time sales and performance for select data, updated to
                the minute.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>What are the benefits of Reports &amp; Dashboards?</strong></p>
            <p style="margin-bottom:0;">The Reports &amp; Dashboards app calculates reliable storefront
              performance data. Merchandisers, marketers, and ecommerce teams can
              use the data to make smarter, more informed business decisions
              across sales, promotions, and products. For example, business users
              can easily filter by customer type, site, locale, device type and
              much more. The Reports &amp; Dashboards app provides the accuracy
              and granular insight that third-party analytics providers and
              previous Business Manager capabilities don’t.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>How do I set up User Access?</strong>&gt;</p>
            <p style="margin-bottom:0;">A user with Account Manager administrator credentials grants user
              access to the Reports &amp; Dashboards portal. The administrator
              adds a Reports &amp; Dashboards role in Account Manager to set up
              user access. <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_user_access.htm&amp;release=264.0.0&amp;type=5" title="A user with Account Manager administrator credentials grants user access the B2C Commerce Reports &amp; Dashboards portal.">Set up User
                Access documentation.</a> If you require site-specific access
              management for Reports &amp; Dashboards, ask your Salesforce Success
              Manager for assistance. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>How is data collected? Are there differences between how Business
                Manager Analytics and Reports &amp; Dashboards collect
                data?</strong></p>
            <p>All Historical Reports reporting relies on your storefront templates,
              including calls to Analytics reporting URLs. The system records
              these calls in logs that populate Business Manager's Analytics
              reports. The specific integration differs between <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_analytics_reporting_integration_sgjc.htm&amp;release=264.0.0&amp;type=5" title="To record Analytics events in SGJC, add certain templates to your application. These templates call B2C Commerce processes that capture the data and report on it via the Business Manager user interface.">SiteGenesis</a> and the <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_analytics_reporting_integration_sfra.htm&amp;release=264.0.0&amp;type=5" title="To record Analytics events in B2C Commerce SFRA, you construct the corresponding URL patterns by calling helper methods in the reportingUrls.js module. Each of these helper methods constructs URLs and returns an array of URLs. This array is then passed as a variable (pdict.reportingURLs) to the template reportingUrls.isml.">Salesforce Reference Application (Salesforce Reference
                Architecture (SFRA))</a>.</p>
            <p>Reports &amp; Dashboards collects data for most reports automatically
              by an event such as order creation or adding to a cart on the B2C
              Commerce application. There are some exceptions.</p>
            <ul>
              <li>Site Search Reports. To improve performance of on-site search,
                some search results cache and don’t call back to the
                application. To make sure that all searches are captured, have
                your developers verify the storefront templates meet these
                requirements: <ul>
                  <li><code>&lt;isobject view…&gt;</code> tags–<a href="https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-isobject.html" target="_blank">isobject Element</a>.<a name="b2c_reports_and_dashboards_faqs__ol_zt2_dqz_j4b"><!-- --></a>
                    <ul id="b2c_reports_and_dashboards_faqs__ol_zt2_dqz_j4b">
                      <li><code>&lt;isobject view=”searchhit”&gt;</code>
                        is used on search results pages to indicate each
                        product returned within a search result.</li>

                      <li><code>&lt;isobject view=”none”&gt;</code> is
                        used on the no search results page to indicate a
                        no results search. </li>

                    </ul>
                  </li>

                  <li><code>&lt;isactivedatahead&gt;</code> is included in
                    the head of your search results and no search results
                    page templates-<a href="https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-tagging-pages-for-data-collection.html#add-isactivedatahead-tags" target="_blank"><u>Add isactivedatahead Tags</u></a>.</li>

                  <li><code>&lt;isanalyticsoff/&gt;</code> isn’t included in
                    your search results and no search results page
                    templates. If this tag is present, search doesn’t track
                    correctly–<a href="https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-isanalyticsoff.html" target="_blank">isanalyticsoff Element</a>.</li>

                </ul>
              </li>

              <li>Traffic Reports. To categorize human visits vs bot visits, use
                these tags:<code>&lt;isactivedatahead&gt;</code> To track
                traffic, include this tag on all pages–<a href="https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-tagging-pages-for-data-collection.html#add-isactivedatahead-tags" target="_blank">Add isactivedatahead Tags</a>.<a name="b2c_reports_and_dashboards_faqs__ol_qrn_hg1_k4b"><!-- --></a>
                <ul id="b2c_reports_and_dashboards_faqs__ol_qrn_hg1_k4b">
                  <li><code>&lt;isanalyticsoff/&gt;</code> Make sure that
                    this tag isn’t present on any pages that track
                    analytics. To turn off tracking for certain pages, use
                    this tag to prevent traffic tracking–<a href="https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-isanalyticsoff.html" target="_blank">isanalyticsoff Element</a>.</li>

                </ul>
              </li>

              <li> Traffic, Shopper Journey dashboard. Because checkout steps can
                vary by site, set up the checkout steps reporting for your site.
                Tag each step in checkout templates to give Reports &amp;
                Dashboards the correct step number and name for your checkout
                process. See the Checkout URL Pattern section of the <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_analytics_reporting_integration_url_patterns.htm&amp;release=264.0.0&amp;type=5" title="Each Analytics event in B2C Commerce corresponds to a URL pattern. The pattern begins with a call to the ReportingEvent-Start endpoint, followed by a collection of URL parameters for each event. The Salesforce Reference Architecture (SFRA) and SGJC reference applications use different techniques to construct the URLs.">Analytics Reporting URL Patterns</a> documentation of
                implementation guidance.</li>

              <li> Einstein reporting relies on Einstein activity tracking, see:
                <a href="https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/CommerceCloud_EinsteinDevelopmentQualityAssuranceChecks.pdf" target="_blank"><u>Developer QA guidelines</u></a>.
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>What Reports &amp; Dashboards data does the Do Not Track setting
                affect?</strong></p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_reports_dashboards_tracking_preferences.htm&amp;release=264.0.0&amp;type=5" title="When a shopper session doesn't allow tracking, Reports &amp; Dashboards still records the visit and the order activity. Reports &amp; Dashboards replaces shopper identifiers on that visit, so you can't tie the visit to a specific shopper.">Do-Not-Track Impact on Reports &amp; Dashboards</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>Can I view Reports &amp; Dashboard data for my Development and
                Staging instances?</strong></p>
            <p>Starting with release 26.1, view Reports &amp; Dashboards data for
              non-production instances, including on-demand sandboxes (ODS),
              Development instances, Staging instances, and Production instances
              in designated test realms (realms not serving live traffic).</p>
            <p>To use Reports &amp; Dashboards with a non-production instance, turn
              on the <strong class="uicontrol">Enable Reports &amp; Dashboards Data
                Tracking</strong> feature switch. For instructions, see <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_feature_switches.htm&amp;release=264.0.0&amp;type=5" title="Salesforce B2C Commerce keeps certain new features turned off by default, to prevent disruption to your existing sites. Use feature switches, sometimes called feature toggles, to turn on new features only when your site is ready.">Set
                Feature Switches (Toggles) in B2C Commerce</a>. After turning
              on the feature switch, wait up to 2 hours for provisioning to
              complete.</p>
            <p>Access Reports &amp; Dashboards using the non-production URL:
              <code>https://ccac.stg.analytics.commercecloud.salesforce.com</code>
            </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The Real-Time Performance dashboard and Einstein
                  Dashboard are not available for non-production instances.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>Are there filters on data collection such as automatic bot or spam
                traffic filters?</strong></p>
            <p style="margin-bottom:0;">There are no filters at data collection. But you can Identify and
              classify traffic reports by robot and nonrobot requests.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>How does the platform identify a bot in the Top Robots report in
                Traffic?</strong></p>
            <p>Reports &amp; Dashboards filters out data as a robot if one of these
              conditions is met.</p>
            <ul>
              <li>Page count is zero and no order was placed</li>

              <li>User agent class is blank and no order was placed</li>

              <li>User agent class is crawler and no order was placed</li>

              <li>User agent class is unrecognized and no order was placed</li>

            </ul>
            <p style="margin-bottom:0;">The first case of a zero page count indicates that no javascript code
              was run. A user who didn’t load javascript is likely a robot
              session. The list of crawler user agent classes comes from a
              third-party source.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>My realm has multiple sites. When I first land on the dashboard do
                I see consolidated metrics for all my sites?</strong></p>
            <p style="margin-bottom:0;">Yes. By default, you see consolidated metrics from all sites within
              the realm. Filter by site and locale for a more granular view.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>How is currency collected and displayed?</strong></p>
            <p>For every order the system processes, Reports &amp; Dashboards uses
              an externally provided exchange rate to convert the local currency
              that’s used to place the order. Reports &amp; Dashboards converts
              order totals from local currency to the realm and site configured
              currencies. The realm currency is configured in Reports &amp;
              Dashboards administration settings. The site currency is configured
              in Business Manager. Reports &amp; Dashboards also converts the
              local currency to US dollars (USD).</p>
            <p style="margin-bottom:0;">When viewing reports, if you select sites that have different
              currencies, all values appear in the realm currency. But if you
              select sites with the same site currency, all values appear in the
              site currency.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>Can I change the reporting currency for my analytics?</strong></p>
            <div>
              <p>Yes, a Reports &amp; Dashboards admin can change the report currency.
              </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> After the currency is changed, the historical data doesn’t
                    change. A currency change is at the platform level, not the user
                    level. Salesforce recommends that you set the correct realm
                    currency during site setup.</div>
                </div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>When exporting the individual reports, why is the data in USD when
                my site doesn’t use this currency?</strong></p>
            <p>Exported reports include monetary values in three currencies. Reports
              &amp; Dashboards converts currencies where necessary based on an
              exchange rate provided by an external service.</p>
            <ul>
              <li>Realm currency <code>(prefix std_)</code> is configured in
                Reports &amp; Dashboards.</li>

              <li>Site currency <code>(prefix ste_)</code> is the default site
                currency configured in Business Manager. Data is populated only
                when all reported sites use the same site currency.</li>

              <li>USD <code>(prefix usd_)</code></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>When is an order counted in Reports &amp; Dashboards?</strong></p>
            <p style="margin-bottom:0;">An order is counted when it’s successfully placed and persisted to
              the B2C Commerce platform database. Generally, an order is counted
              when an order confirmation page indicates a successful order. If the
              order is changed such as when it’s canceled, the Reports &amp;
              Dashboards app isn’t updated.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>The Sales dashboard shows the device breakdown. When is a device
                Unknown?</strong></p>
            <p style="margin-bottom:0;">Reports &amp; Dashboards derives device information from user agent
              info. Unknown is when Reports &amp; Dashboards can't determine the
              device type from the user agent info.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>What constitutes the channels Storefront, Endless Aisle, Customer
                Service Center, Call Center, and Marketplace?</strong></p>
            <p style="margin-bottom:0;">Channels typically are set in code during basket creation. See: <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_order_origination_attributes.htm&amp;release=264.0.0&amp;type=5" title="As part of your omni-channel strategy, you can get a detailed breakdown of how your B2C Commerce orders originate in GMV reports.">Order Origination Attributes
                documentation</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>What do the referrers direct and internal mean in the Top
                Referrers Traffic report?</strong></p>
            <p style="margin-bottom:0;">Reports &amp; Dashboards classifies traffic as direct when there’s no
              referrer information. Reports &amp; Dashboards classifies traffic as
              internal when the top-level domain in the referrer information is
              the same as the storefront.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>My Company wants to generate a new REALM ID and move an existing
                site to the new realm (Realm Split). Which Reports &amp;
                Dashboards analytic elements don’t transfer to the new
                realm?</strong></p>
            <ul>
              <li>Payment instruments associated with orders can’t be transferred.
                The instruments are encrypted data, which require the
                seeds.</li>

              <li>Historical Reports data starts fresh in the new realm.</li>

              <li>From the Reports &amp; Dashboards dropdown, choose the old realm
                ID and find historical data. After the new realm is established,
                the data from the two realms isn’t combined.</li>

            </ul>
            <p style="margin-bottom:0;"> For more information see: <a href="https://help.salesforce.com/s/articleView?id=000391622&amp;type=1&amp;language=en_US" target="_blank">Realm Split FAQ</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>Can I customize Reports &amp; Dashboards?</strong></p>
            <p style="margin-bottom:0;">Not at this time. Post your ideas and requests for new features on
              <a href="https://trailblazer.salesforce.com/ideaSearch" target="_blank">IdeaExchange</a>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Updated January 1, 2021" class="slds-cell-wrap" style="vertical-align:top;" headers="d54384e33 ">
            <p><strong>Can I configure reports to be emailed to me?</strong></p>
            <p style="margin-bottom:0;">Not at this time. Post your ideas and requests for new features on
              <a href="https://trailblazer.salesforce.com/ideaSearch" target="_blank">IdeaExchange</a>.
            </p>
          </td>

        </tr>
      </tbody>
    </table>