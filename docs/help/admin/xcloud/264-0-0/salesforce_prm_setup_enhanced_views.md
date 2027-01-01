---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b70a78cea2280907abd5ce8e04cd8cb7469474ffd0742cdc9faea59a5271f2d
title: Setting Up More Enhanced List View Features for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_prm_setup_enhanced_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_setup_enhanced_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b77950a5b7a1bb8752fb5327099a951bf7425bb4aee55128d2d3efa93311fd23
description: Salesforce admins can enable more Contact Intelligence, Lead Intelligence, and Pipeline Inspection features for partners by assigning add-on licenses and giving partners access to more objects. Learn which features are supported and how to complete the setup for each.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Setting Up More Enhanced List View Features for Partners

Salesforce admins can enable more Contact Intelligence, Lead Intelligence, and Pipeline Inspection features for partners by assigning add-on licenses and giving partners access to more objects. Learn which features are supported and how to complete the setup for each.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for partners in Experience Cloud <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a>, accessed through Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Sales Cloud or Service Cloud. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a> is required for each partner user.</td></tr></tbody></table>

To give partners access to these features, you must also complete basic Contact Intelligence, Lead Intelligence, and Pipeline Inspection setup requirements. Requirements include assigning corresponding permission sets to partners and verifying whether the Enhanced List View component must be added to your Experience Cloud site.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20.198019801980198%">
          <col style="width:19.801980198019802%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12312e79">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12312e82">Available for These Views</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12312e85">What the Feature Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12312e88">Permissions Required</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12312e91">Setup Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e79 ">More filter options on the Owner filter</td>

            <td data-label="Available for These Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e82 ">
              <ul>
                <li>Contact Intelligence View</li>

                <li>Lead Intelligence View</li>

                <li>Pipeline Inspection</li>

              </ul>
            </td>

            <td data-label="What the Feature Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e85 ">Partners can set the Owner quick filter to the My Teams option (all views) or My
              Opportunity Teams and My Team's Opportunities (Pipeline Inspection view only) to see records
              assigned to other partners. Partners can see records of others who fall below them in the
              External Account Hierarchy of their Experience Cloud site for objects to which they have
              access. </td>

            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e88 ">—</td>

            <td data-label="Setup Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e91 "><a href="https://help.salesforce.com/s/articleView?id=platform.networks_external_account_hierarchies.htm&amp;type=5&amp;language=en_US" target="_blank">Configure an External Account
                Hierarchy</a> for your Experience Cloud site.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e79 ">View events and tasks</td>

            <td data-label="Available for These Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e82 ">
              <ul>
                <li>Contact Intelligence View</li>

                <li>Lead Intelligence View</li>

                <li>Pipeline Inspection</li>

              </ul>
            </td>

            <td data-label="What the Feature Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e85 ">When partners open the side panel on a record they see events and tasks that are
              assigned to them in the record’s activity timeline.</td>

            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e88 ">Assign the Access Activities permission to partners.</td>

            <td data-label="Setup Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e91 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e79 ">Create and edit events related to the opportunity</td>

            <td data-label="Available for These Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e82 ">
              <ul>
                <li>Contact Intelligence View</li>

                <li>Lead Intelligence View</li>

                <li>Pipeline Inspection</li>

              </ul>
            </td>

            <td data-label="What the Feature Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e85 ">When partners open the side panel on a record, the Activities tab shows the Log
              Activity button, which lets partners create an event related to the record. Partners can
              also edit related events on the record’s activity timeline from the action menu for each
              event.</td>

            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e88 ">Assign the Edit Events permissions to partners.</td>

            <td data-label="Setup Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e91 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e79 ">Send emails related to the opportunity</td>

            <td data-label="Available for These Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e82 ">
              <ul>
                <li>Contact Intelligence View</li>

                <li>Lead Intelligence View</li>

                <li>Pipeline Inspection</li>

              </ul>
            </td>

            <td data-label="What the Feature Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e85 ">When partners open the side panel on a record, the Send Email button becomes
              available. Partners can also view or delete logged email on the record’s activity timeline
              from the emails action menu.</td>

            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e88 ">Assign the Send Emails and Edit Events permissions to partners.</td>

            <td data-label="Setup Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e91 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e79 ">Log calls, create tasks, and edit tasks related to the opportunity</td>

            <td data-label="Available for These Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e82 ">
              <ul>
                <li>Contact Intelligence View</li>

                <li>Lead Intelligence View</li>

                <li>Pipeline Inspection</li>

              </ul>
            </td>

            <td data-label="What the Feature Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e85 ">When partners open the side panel on a record, the Activities tab shows the Log
              Activity button, which lets partners log a call or create a task related to the record.
              Partners can also edit logged calls and tasks on the record’s activity timeline from the
              action menu for each call and task.</td>

            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e88 ">Assign the Access Activities permission and the Edit Tasks permission to
              partners.</td>

            <td data-label="Setup Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e91 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e79 ">Enhanced list view filters</td>

            <td data-label="Available for These Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e82 ">
              <ul>
                <li>Contact Intelligence View</li>

                <li>Lead Intelligence View</li>

              </ul>
            </td>

            <td data-label="What the Feature Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e85 ">Partners can filter their record view based on Created Date and Owner.</td>

            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e88 ">Assign the Create and Customize List Views permission to partners.</td>

            <td data-label="Setup Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e91 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e79 ">Last 7 Days or Last 30 Days activity filters</td>

            <td data-label="Available for These Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e82 ">
              <ul>
                <li>Contact Intelligence View</li>

                <li>Lead Intelligence View</li>

              </ul>
            </td>

            <td data-label="What the Feature Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e85 ">When partners open the side panel on a record, the Activities tab shows a filter for
              viewing activities that occurred in the last week versus the last month.</td>

            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e88 ">Assign the Sales Cloud Einstein for Partners permission set and the Access Activities
              permission to partners.</td>

            <td data-label="Setup Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e91 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e79 ">Einstein Opportunity Score</td>

            <td data-label="Available for These Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e82 ">Pipeline Inspection</td>

            <td data-label="What the Feature Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e85 ">When partners open the side panel on an opportunity, they see an Opportunity Score
              insight. </td>

            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e88 ">Assign the Sales Cloud Einstein for Partners permission set to partners.</td>

            <td data-label="Setup Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_enable_opportunity_scoring.htm&amp;type=5&amp;language=en_US" target="_blank">Enable Einstein Opportunity
                Scoring</a> from the Einstein Opportunity Scoring page in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e79 ">Opportunity Closing Likelihood</td>

            <td data-label="Available for These Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e82 ">Pipeline Inspection</td>

            <td data-label="What the Feature Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e85 ">When partners open the side panel on an opportunity, the Insights tab shows insights
              about deal progression and sales activities.</td>

            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e88 ">Assign the Sales Cloud Einstein for Partners permission set to partners.</td>

            <td data-label="Setup Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e91 ">First <a href="https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_enable_opportunity_scoring.htm&amp;type=5&amp;language=en_US" target="_blank">Enable Einstein Opportunity
                Scoring</a> from the Einstein Opportunity Scoring page in Setup. Then <a href="https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_setup_deal_insights.htm&amp;type=5&amp;language=en_US" target="_blank">Configure Deal Insights in Pipeline
                Inspection</a> from the Pipeline Inspection Setup page in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e79 ">Close Date Predictions</td>

            <td data-label="Available for These Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e82 ">Pipeline Inspection</td>

            <td data-label="What the Feature Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e85 ">When partners open the side panel on an opportunity, they see metrics for Days to
              Close, Days in Stage, and Push Count. On the Insights tab, partners see more close date
              prediction insights.</td>

            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e88 ">—</td>

            <td data-label="Setup Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e91 "><a href="https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_setup_deal_insights.htm&amp;type=5&amp;language=en_US" target="_blank">Configure Deal Insights in Pipeline
                Inspection</a> from the Pipeline Inspection Setup page in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e79 ">Service Cases</td>

            <td data-label="Available for These Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e82 ">Pipeline Inspection</td>

            <td data-label="What the Feature Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e85 ">When partners open the side panel on an opportunity, the Insights tab shows any
              related service cases that can affect the opportunity progress.</td>

            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e88 ">Assign Read access to partners for the Case object. </td>

            <td data-label="Setup Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e91 "><a href="https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_setup_deal_insights.htm&amp;type=5&amp;language=en_US" target="_blank">Configure Deal Insights in Pipeline
                Inspection</a> from the Pipeline Inspection Setup page in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e79 ">Edit the Next Step field on opportunities</td>

            <td data-label="Available for These Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e82 ">Pipeline Inspection</td>

            <td data-label="What the Feature Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e85 ">When partners open the side panel on an opportunity, the Activities tab shows the Edit
              Next Step button.</td>

            <td data-label="Permissions Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e88 ">Assign the Access Activities permission and Edit access on the Opportunity
              object.</td>

            <td data-label="Setup Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12312e91 ">—</td>

          </tr>
        </tbody>
      </table>