---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e402b46d848b91b9c900e368a63e84f6507e86401f53eb91465e2ec964a24089
title: Key Concepts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_mc_campaigns_key_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_key_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e61e934432008bd074754731ffdd853097782962a563fa996e94a7f36aef173
description: Before you start using next-gen campaign features, get familiar with key concepts and how functionality differs between Account Engagement and Marketing Cloud Next.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Key Concepts

Before you start using next-gen campaign features, get familiar with key concepts and how functionality differs between Account Engagement and Marketing Cloud Next.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:15%">
        <col style="width:55.00000000000001%">
        <col style="width:30%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <strong>Concept</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <strong>How It Works</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <strong>More Information</strong>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Data Management (<span>Data 360</span>)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><span>Data 360</span> organizes and unifies data across
            Salesforce and external data sources. It ensures data continuity between <span>Account Engagement</span> and <span>Marketing Cloud Next</span>.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_dc_prereqs.htm&amp;release=264.0.0&amp;type=5" title="Data 360 lays the foundation for data storage and activation in Marketing Cloud Next. To use next-gen marketing campaigns and Agentforce, start by working with an admin and a Salesforce account executive.">Prerequisites for
                Data 360</a>
            </p>
            <p>Trailhead: <a href="https://trailhead.salesforce.com/content/learn/modules/salesforce-genie-quick-look/get-to-know-salesforce-genie?trailmix_creator_id=strailhead&amp;trailmix_slug=unlock-your-data-with-data-cloud" target="_blank">Get to Know <span>Data 360</span></a></p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&amp;language=en_US" target="_blank">About <span>Salesforce Data 360</span></a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Prospects and Unified Individuals</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>You can connect and sync prospect and email engagement data from <span>Account Engagement</span> to <span>Data 360</span>. However,
              the concept of a prospect in <span>Account Engagement</span> doesn’t directly
              translate to <span>Marketing Cloud Next</span>.</p>
            <p style="margin-bottom:0;">In <span>Marketing Cloud Next</span>, you
              market to a unified individual profile, which is a consolidated record of multiple
              lead and contact records associated with the same individual. The unified profile
              ensures correct contact details for marketing activities and dictates proper
              behavior for consent and personalization, and so on.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_dc_prereqs.htm&amp;release=264.0.0&amp;type=5" title="Data 360 lays the foundation for data storage and activation in Marketing Cloud Next. To use next-gen marketing campaigns and Agentforce, start by working with an admin and a Salesforce account executive.">Prerequisites for Using Data 360</a>
            </p>
            <p>Trailhead: <a href="https://trailhead.salesforce.com/content/learn/modules/data-and-identity-in-salesforce-cdp" target="_blank">Data and Identity in <span>Data 360</span></a></p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution.htm&amp;language=en_US" target="_blank">Unify Source Profiles</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Segmentation</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><span>Marketing Cloud Next</span> uses segments to define the criteria for an
            audience and to group those individuals together. A segment is similar to a dynamic
            list in <span>Account Engagement</span> and uses the same process as <span>Account Engagement</span> to create segments via the <span>Data 360</span> connector. If a segment in <span>Marketing Cloud Next</span> is set to run on a schedule, it behaves similarly to a
            dynamic list by adding and removing individuals based on the schedule.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_dc_prereqs.htm&amp;release=264.0.0&amp;type=5" title="Data 360 lays the foundation for data storage and activation in Marketing Cloud Next. To use next-gen marketing campaigns and Agentforce, start by working with an admin and a Salesforce account executive.">Prerequisites for Using Data 360</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_audiences_segmentation.htm&amp;language=en_US" target="_blank">Understanding Segmentation in Marketing Cloud</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Consent</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>In <span>Account Engagement</span>, consent is managed at both the email
              level and the subscription or preference level. If a user opts out via email, they’re
              opted out of all email communication. </p>
            <p>In <span>Marketing Cloud Next</span>, consent is
              managed only at the subscription or preference level. If a user unsubscribes, they
              unsubscribe from the subscription but not from all email marketing.</p>
            <p style="margin-bottom:0;">Because
              consent isn’t shared across <span>Account Engagement</span> and <span>Marketing Cloud Next</span>, you must export consent preferences from <span>Account Engagement</span> and then import them into <span>Marketing Cloud Next</span>.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_consent.htm&amp;release=264.0.0&amp;type=5" title="Marketing Cloud Next consent management is powered by Data 360 so that you can manage multiple marketing channels with subscriptions. By default, consent isn’t shared between Account Engagement and Marketing Cloud Next. To use your prospect consent preferences in Marketing Cloud Next, export them from Account Engagement or API, and then import them into Marketing Cloud Next, one subscription at a time. The resulting output file includes prospects that need a corresponding subscription in Marketing Cloud Next. We recommend using a small, simple subscription to start.">Set Up Consent and
                Subscriptions</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tools_ref.htm&amp;language=en_US" target="_blank">Understanding Consent Concepts in Marketing
                Cloud</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_import_create.htm&amp;language=en_US" target="_blank">Import Consent Data to Marketing Cloud</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Promotional Emails</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>The content editing experience in <span>Marketing Cloud Next</span> uses a single
              design framework so that building content is familiar no matter what you’re creating.
              The same experience for creating an email is available in both <span>Account Engagement</span> and <span>Marketing Cloud Next</span>. You can also
              use emails built for <span>Account Engagement</span> in <span>Marketing Cloud Next</span>, but the inverse isn’t true. You can’t use emails built
              in <span>Marketing Cloud Next</span> with <span>Account Engagement</span>.&nbsp;
            </p>
            <p style="margin-bottom:0;">Before an email is sent, the system checks for the latest consent for the
              selected subscription, similar to the behavior in <span>Account Engagement</span>. </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_copy_content.htm&amp;release=264.0.0&amp;type=5" title="Reuse your Account Engagement content in Marketing Cloud campaigns by copying assets to Salesforce CMS. Marketing Cloud allows users to share content across CMS workspaces from a source workspace in the Shared with Workspaces folder.">Prepare Account Engagement Content for Campaigns in Marketing Cloud</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_create.htm&amp;release=264.0.0&amp;type=5" title="Marketing Cloud Next campaigns provide a centralized hub where you can design, automate, and track your marketing efforts. When creating a campaign in Marketing Cloud Next, you select a preconfigured flow to start with, such as a single email or signup form.">Create a Campaign and View Performance in Marketing Cloud Next</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_content_email_create.htm&amp;language=en_US" target="_blank">Create an Email in Marketing Cloud</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_content_email_canspam.htm&amp;language=en_US" target="_blank">Add Required Consent Details to Promotional
                Emails</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Campaigns</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>In <span>Account Engagement</span>, a campaign tracks a prospect’s first
              touch. The campaign is set when a prospect first clicks a tracked link or lands on a
              tracked page. A prospect remains associated with that campaign and with only one
              campaign. You can change which campaign the prospect is associated with.&nbsp;</p>
            <p>In <span>Marketing Cloud Next</span>, a campaign is the central organizational structure for
              your marketing efforts. It organizes the audience, assets, and metrics for a
              specific marketing effort. Your journey begins with a campaign and ends with
              reviewing your campaign’s performance.</p>
            <p style="margin-bottom:0;">We recommend using <span>Marketing Cloud Next</span> campaigns for multichannel messaging, including SMS,
              alongside your MCAE campaigns.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_create.htm&amp;release=264.0.0&amp;type=5" title="Marketing Cloud Next campaigns provide a centralized hub where you can design, automate, and track your marketing efforts. When creating a campaign in Marketing Cloud Next, you select a preconfigured flow to start with, such as a single email or signup form.">Create a Campaign and View
                Performance</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_main.htm&amp;language=en_US" target="_blank">Enhance your Marketing with Marketing Cloud
                Campaigns</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Automations and Flow Builder</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span>Marketing Cloud Next</span> uses Flow Builder to automate tasks such as
              content distribution and lead creation. An email send is a common starting point for
              marketing journeys. A wait step causes a flow to resume for a specified event or when
              a condition is met. A wait step roughly equates to an activity trigger in Engagement
              Studio. An event trigger (such as an email send or form submission) can kick off a
              complete journey. This functionality is like combining the <span>Account Engagement</span> features of automation rules and Engagement Studio
              in a single automation. Flows give you the ability to use trigger-based Engagement
              Studio programs.</p>
            <p><span>Account Engagement</span> automation features are
              similar to these Flow Builder features in <span>Marketing Cloud Next</span>. </p>
            <ul>
              <li>Completion actions &gt; Event-based triggers and flow actions</li>

              <li>Automation rules &gt; Event-based triggers, decisions, and actions</li>

              <li>Engagement Studio criteria &gt; Decisions</li>

              <li>Engagement Studio actions &gt; Actions</li>

              <li>Engagement Studio activity triggers &gt; Wait steps</li>

            </ul>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_create.htm&amp;release=264.0.0&amp;type=5" title="Marketing Cloud Next campaigns provide a centralized hub where you can design, automate, and track your marketing efforts. When creating a campaign in Marketing Cloud Next, you select a preconfigured flow to start with, such as a single email or signup form.">Create a Campaign and View
                Performance</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_flows_concepts.htm&amp;language=en_US" target="_blank">How Campaigns and Flows Work Together</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_working.htm&amp;language=en_US" target="_blank">Working with Campaigns and Flows</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Scoring</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span>Marketing Cloud Next</span> provides a default scorecard to quantify the
              interest of a lead based on their tracked engagements. Scoring is implemented via <span>Data 360</span> calculated insights. The score is displayed on the
              lead, contact, and account records. </p>
            <p>Leads and contacts are scored based on how
              engaged they are with your marketing efforts and how closely they resemble your
              ideal customer. You can customize default scoring rules and decide how engagement
              and fit scores factor into the overall marketing score for a lead or contact. You
              can use the engagement, fit, and overall marketing scores to build segments and
              create targeted content.</p>
            <p style="margin-bottom:0;">When testing, keep in mind that scoring can take some
              time. We recommend validating multiple scenarios at a time.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_create.htm&amp;release=264.0.0&amp;type=5" title="You can view and access all your campaigns, including existing Account Engagement campaigns, in Marketing Cloud Next. However, we recommend you manage a campaign only within the app that it’s created. Because historical data associated with Account Engagement campaigns syncs to Data 360, you can create custom Data 360 reports for a cross-campaign view of engagement and performance. Scoring and engagement metrics are also available on person records and on the Analytics page.">View
                Campaigns and Campaign Performance</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_data_scoring_parent.htm&amp;language=en_US" target="_blank">Score People Based on Engagement and Fit in Marketing
                Cloud</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Reporting</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">After you connect <span>Account Engagement</span> data to <span>Data 360</span> and your marketing activities are synced, the
            next-gen reports include those events in its reporting. For example, as email
            engagement is ingested into <span>Data 360</span>, features like
            scoring and reporting, which depend on that activity type, begin to access those
            events. </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_create.htm&amp;release=264.0.0&amp;type=5" title="You can view and access all your campaigns, including existing Account Engagement campaigns, in Marketing Cloud Next. However, we recommend you manage a campaign only within the app that it’s created. Because historical data associated with Account Engagement campaigns syncs to Data 360, you can create custom Data 360 reports for a cross-campaign view of engagement and performance. Scoring and engagement metrics are also available on person records and on the Analytics page.">View
                Campaigns and Campaign Performance</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_reporting.htm&amp;language=en_US" target="_blank">Measure Success in Marketing Cloud</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">B2B Analytics for Marketers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">B2B Analytics for Marketers brings Tableau Next-powered dashboards into Marketing
            Cloud Next so you can measure and act on your marketing performance without leaving
            the platform. Use the Account-Based Marketing (ABM) dashboard to track engagement and
            pipeline metrics for high-value target accounts, along with dashboards for pipeline
            tracking, marketing performance, and campaign attribution.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_reporting_b2b_analytics_marketers.htm&amp;type=5&amp;language=en_US" target="_blank"> B2B Analytics for Marketers </a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_reporting_b2b_analytics_marketers_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up B2B Analytics for
                Marketers</a></p>
          </td>

        </tr>
      </tbody>
    </table>