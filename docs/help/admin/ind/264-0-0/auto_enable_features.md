---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 557e280123598bb3024ffc89b96d61f4174654230fdec1a3be7ac1778bb340a7
title: Enable Features for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_enable_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_enable_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d94a3852c54ff5ba9db88fa1237d808b7e80a9ce4c2ff2bd0fdeab3dc5f1a6d
description: Turn on settings in your org that enable Automotive Cloud and its associated features.
products:
  - Automotive
release: "264"
---
# Enable Features for Automotive Cloud

Turn on settings in your org that enable Automotive Cloud and its associated features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36104e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36104e66 ">To enable features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36104e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To enable the features for Automotive Cloud, first assign yourself the System Administrator user profile. Then, assign the required permission set licenses and permission sets to your User record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note The settings covered in this topic pertain to the key features within Automotive Cloud. If you’re using additional features from Manufacturing Cloud, Field Service, Commerce Cloud, and other products, enable them separately.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Feature</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup Path</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Purpose</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Prerequisites or Notes</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Automotive</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Automotive Settings &gt; Enable Automotive</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access objects related to vehicle and stakeholder management.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Service Console for Automotive</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Service Console for Automotive &gt; Enable Service Console for
              Automotive</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access the Service console with predefined Service Excellence components and
              unlock predefined Identity Verification flows.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When you create a scratch org for Automotive Cloud where the Service Console
              for Automotive setting is enabled, assign the Automotive Foundation User and the
              Industry Service Excellence permission sets to the scratch org user. The two
              predefined Identity Verification flows are available after you assign the permission
              sets.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Connected Services</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Connected Services</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access Connected Asset Services and Connected Vehicle Services.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>The Connected Services node appears in Setup when the org has at least one
                complete add-on license set. Before you search for Connected Services in Quick
                Find, confirm that one of these sets is provisioned.</p>
              <ul>
                <li>Connected Asset Services requires AssetConnectedServicesPlatformAddOn and
                  AssetConnectedServicesUserAddOn.</li>

                <li>Connected Vehicle Services requires VehicleConnectedServicesPlatformAddOn and
                  VehicleConnectedServicesUserAddOn.</li>

              </ul>
              <p style="margin-bottom:0;">The platform add-on is the feature license for the org. The user add-on provides
                the permission set licenses that you assign to users so they can perform the work.
                If the org has only the user add-on, Connected Services stays hidden in Setup. The
                Vehicle Connected Services user add-on can be included with the Automotive anchor
                license. Provision the matching platform add-on for the node to appear.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Vehicle Connected Services</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Vehicle Connected Services Settings &gt; Enable Vehicle Connected
              Services</td>

            <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;">Manage connected services for vehicles using predefined MuleSoft
              assets, service process templates, Omnistudio components.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Make sure you’ve enabled Automotive in your org before you enable this feature.
              Agree to the terms and conditions and click Agree &amp; Continue. To see this
              setting, confirm that the Connected Services node is available. See Connected
              Services in this table.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Predefined Components for Connected Vehicle Services</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Vehicle Connected Services Settings &gt; Enable Predefined Components for
              Connected Vehicle Services</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Make sure you’ve enabled the required Omnistudio, Service Process Studio, and
              Context Service features before you enable this feature.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Vehicle and Asset Lending</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">See <a href="https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setupprerequisites.htm&amp;type=5&amp;language=en_US" target="_blank">Enable Features for Vehicle and Asset
                Lending</a></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access Vehicle and asset lending features.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Vehicle and Asset Finance</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Vehicle and Asset Finance Settings &gt; Enable Vehicle and Asset
              Finance</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access the finance console for Automotive and predefined components.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Make sure you’ve enabled Automotive in your org before you enable this
              feature.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Vehicle and Asset Finance Additional Components</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Vehicle and Asset Finance Settings &gt; Enable Vehicle and Asset Finance
              Additional Components</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access predefined timelines on Account and Financial Account pages.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Make sure you’ve enabled Timelines in your org before you enable this
              feature.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Partner Visit Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Partner Visit Management &gt; Enable Partner Visit Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access visit management objects and workflows as well as the Partner Visits
              app.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Partner Lead Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Partner Lead Management &gt; Enable Partner Lead Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access enhanced lead management capabilities.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Partner Lead Management Default Mappings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Partner Lead Management &gt; Enable Partner Lead Management Default
              Mappings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Automatically map fields between lead line item &amp; opportunity line item,
              and lead preferred seller &amp; opportunity seller during conversion. To know which
              fields are automatically mapped, see <a href="https://help.salesforce.com/s/articleView?id=ind.auto_manage_opp_products_sellers.htm&amp;release=264.0.0&amp;type=5" title="When a Lead is converted into an Opportunity, the related Lead Line Item and Lead Preferred Seller records are also automatically converted into Opportunity Product and Opportunity Preferred Seller records. A dealer working on the opportunities can easily refer to the products that the lead is interested in, the type of transaction the lead wants, the dealers the lead prefers, and the source that provided the lead. Persisting lead information throughout the opportunity lifecycle ensures focused and effective engagement with the customers.">Manage Opportunity Products and Preferred Sellers</a>.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Partner Performance Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Partner Performance Management &gt; Enable Partner Performance
              Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access dealer management capabilities.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Person Accounts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Person Accounts &gt; Enable Person Accounts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enable Person Accounts.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Before you complete these steps, create a support ticket to enable person
                accounts for your org.</p>
              <p style="margin-bottom:0;">Go through the steps listed on the Setup page. Acknowledge
                the org implications of enabling person accounts. Make sure the account object has
                at least one record type. Make sure user profiles that have read permission on
                accounts have read permission on contacts. The organization-wide default sharing
                is set so that either Contact is Controlled by Parent or both Account and Contact
                are Private.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Group Membership (Party Relationship Groups)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Group Membership Settings &gt; Enable Group Membership</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access party relationship group membership.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Timeline</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Timeline &gt; Enable Timeline</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enable the Timeline feature.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">After you enable Timeline, you can’t turn the feature off.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Visit Inventory Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Inventory Settings &gt; Enable Visit Inventory Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Manage inventories during visits.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Topics for Objects and Interest Tags</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Setup &gt; Topics for Objects &gt; Enable Topics</p>
              <p style="margin-bottom:0;">Setup &gt; Interest Tags &gt; Enable Let users access interest tags</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create interest tags.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enable Topics for required objects before Interest Tags.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lightning Knowledge</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Knowledge Settings &gt; Edit &gt; Enable Lightning Knowledge</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access Knowledge in Service Console.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">To enable Lightning Knowledge, you must have one article type. For more
              details, see <a href="https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_set_up.htm&amp;language=en_US&amp;type=5" target="_blank">Set Up and Configure Lightning
                Knowledge</a>.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Digital Experiences</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Digital Experiences &gt; Enable Digital Experiences</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create Experience Cloud sites and collaborate with customers and
              partners.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">For more details, see <a href="https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&amp;language=en_US&amp;type=5" target="_blank">Enable Digital Experiences</a>.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Automotive Scheduler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Automotive Settings &gt; Enable Automotive Scheduler</td>

            <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;">Schedule test drive and vehicle service appointments.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Multi-Resource Scheduling</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Salesforce Scheduler Settings &gt; Enable Multi-Resource
              Scheduling</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">For test drive appointments, select two service resources. One agent service
              resource assigned to the appointment, and one asset resource which represents the
              test drive vehicle.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Operating Hours for Service Territory Members for Work Type Groups</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Salesforce Scheduler Settings &gt; Enable Operating Hours for Service
              Territory Members for Work Type Groups</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create operating hours for service territory members tied to work type
              groups.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Omnistudio Runtime</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Omnistudio Settings &gt; Enable Standard Omnistudio Runtime</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Configure record alerts and Omniscript-based flows for test drive and service
              appointments.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Criteria-Based Search and Filter</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Criteria-Based Search and Filter &gt; Enable Criteria-Based Search and
              Filter</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Search vehicle inventory data based on multiple criteria.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enable Automotive before turning on this feature, so that you can access all
              objects required for inventory search. The Data Processing Engine template for
              inventory search is available only when both features are enabled.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Data Pipelines</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Data Pipelines &gt; Get Started &gt; Enable Data Pipelines</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Run and manage Data Processing Engine definitions.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Warranty Lifecycle Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Warranty Lifecycle Management &gt; Enable Warranty Lifecycle
              Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Define warranty standards and terms, process dealer and supplier recovery
              claims.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Fleet Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Fleet Management Settings &gt; Enable Fleet Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create and manage fleet activities.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Go for Automotive</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Salesforce Go</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Discover, set up, configure, and monitor usage of Automotive Cloud features and
              feature sets in one streamlined location.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Agentforce for Automotive Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Agentforce Agents</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Manage account information, sales and service requirements, and service
              processes via natural-language agents using prebuilt subagents and actions. See
              <a href="https://help.salesforce.com/s/articleView?id=ind.auto_genai_agentforce_bucket_parent.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Agentforce for Automotive</u></a>.
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Requires Agentforce for Automotive add-on or Agentforce 1 Automotive
              Edition.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Data Cloud Enrichments</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Data Cloud &gt; Enrichments</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Add Data model objects, calculated-insight data and related lists to CRM
              records.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Requires Data Cloud.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Vehicle Parts Search and Transfer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Set up Criteria-Based Search and Filter. See <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&amp;type=5&amp;language=en_US" target="_blank">Criteria-Based Search and Filter</a>. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Find or track spare parts, accessories, assets across locations and transfer
              between locations.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product Service Campaign Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Asset Service Lifecycle Management &gt; Asset Service Lifecycle Management
              Settings &gt; Asset Service Lifecycle Management and Product Service Campaign
              Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Manage recalls, upgrades, upsells, and feedback campaigns for
              vehicles/parts.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Data Processing Engine (DPE)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Setup &gt; Data Processing Engine</p>
              <p style="margin-bottom:0;">Setup &gt; Data Pipelines</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create bulk transformation, aggregation, rollup definitions. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Requires Data Pipelines to be enabled.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product Catalog Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">App Launcher &gt; Product Catalog Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Catalogs, categories, attributes, qualification rules, product bundles.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Appraisal Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup&gt; Feature Settings&gt; Appraisal Management Settings&gt; Appraisal Management
              and Automotive Components for Appraisal Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Generate trade-in valuation and create sale appraisals with provider valuations
              and adjustments.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Actionable Event Orchestration</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Setup &gt; Feature Settings &gt; Actionable Event Orchestration and Event Orchestration
                Decision Table</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Automatically create and update records from real-time vehicle telematics
              events using expression sets or flows.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Telemetry Definition and Action Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Setup &gt; Feature Settings &gt; Connected Service &gt; Telemetry Definition and Action
                Management and Prebuilt Components for Telemetry Definition and Action
                Management</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create VSS-based logical models of sensors and actuators, and automatically
              generate service processes for remote operations.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Remote Actions </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Set up and access Service Process Studio. See <a href="https://help.salesforce.com/s/articleView?id=ind.auto_connected_vehicle_remote_actions.htm&amp;type=5&amp;language=en_US" target="_blank">Remote Actions for Vehicles</a>. </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Remotely control vehicle locks, send real-time notifications, and manage
              telemetry data using Vehicle Signal Specification (VSS) standard definitions. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Make sure to enable Vehicle Connected Services.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Funding Workbench</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Vehicle and Asset Finance Settings &gt; Funding Workbench</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Manage the end-to-end funding or disbursement workflow with document upload and
              verification.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Vehicle Console</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Set up and use Vehicle records. See <a href="https://help.salesforce.com/s/articleView?id=ind.auto_vehicle_console_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Explore the Vehicle Console in Automotive
                Cloud</a>. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Get a unified view of vehicle details, assets, milestones, warranties, parts,
              appointments, claims.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Asset Console</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Set up and use Asset records. See <a href="https://help.salesforce.com/s/articleView?id=ind.auto_asset_console.htm&amp;type=5&amp;language=en_US" target="_blank">Explore the Asset Console in Automotive
                Cloud</a>.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Get a unified view of asset cases, work orders, warranties, claims, related
              assets.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Finance Console for Automotive</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Feature Settings &gt; Manufacturing &gt; Vehicle and Asset Finance</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Get a workspace for loans, leases, transactions, fees, statements, and
              titles.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Service Console for Automotive </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Feature Settings &gt; Automotive &gt; Service Console for Automotive</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access a unified console with Service Excellence components for Customer
              Service Reps.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Vehicle Inventory Search</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Set up Criteria-Based Search and Filter. See <a href="https://help.salesforce.com/s/articleView?id=ind.auto_search_configure_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Vehicle Inventory Search in Automotive
                Cloud</a>. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Experience a card or list based search across multi-location vehicle inventory
              and transfer actions.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Vehicle Definition Search</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Set up Criteria-Based Search and Filter. See <a href="https://help.salesforce.com/s/articleView?id=ind.auto_search_configure_veh_def_searchable_field_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Vehicle Definition Search in Automotive
                Cloud</a>. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Search vehicle model specifications, such as during loan or lease
              rehashing.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Dealer Search and Dealer Product Search</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Set up Criteria-Based Search and Filter. See <a href="https://help.salesforce.com/s/articleView?id=ind.auto_dealer_search_configure_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Dealer Search in Automotive Cloud</a>. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Find dealerships selling or servicing required vehicles or products by
              location.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Service Process Templates </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Set up Unified Catalog or Service Process Studio. See <a href="https://help.salesforce.com/s/articleView?id=ind.auto_setup_service_processes.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Service Processes</a>. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access prebuilt processes such as Address Update, Fee Reversal, Payment
              Deferral, Payment Due Date Modification, Transaction Dispute, Lease Extension,
              Request Loan Payoff, Request Statement Copies, Update Email or Phone, Funds
              Transfer, Goodwill Repair, or Recall Inquiry.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Make sure to enable Vehicle and Asset Finance for the Automotive finance
              templates.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Vehicle and Asset Lending</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">See <a href="https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Vehicle and Asset Lending for Automotive
                Cloud</a>. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Get a unified view for managing loan applications, tracking applicant Know Your
              Customer records, and gauge the creditworthiness of applicants. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Credit Bureau Record Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Lending &gt; Vehicle and Asset Lending </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Track party credit profile, accounts, alerts, account activity, and inquiries
              from credit bureaus.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Supplier Recovery Claims Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Setup &gt; Manufacturing &gt; Warranty Lifecycle Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Manage supplier contracts, sales contract lines, supplier claims and
              adjudication.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Analytics for Automotive (CRM Analytics)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">See <a href="https://help.salesforce.com/s/articleView?id=ind.auto_analytics_deployanduse.htm&amp;type=5&amp;language=en_US" target="_blank">Deploy Analytics for Automotive App</a>. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Access prebuilt dashboards, such as Dealer Performance, Original Equipment
              Manufacturer (OEM) Performance, OEM Sales, Leads Intelligence, Vehicle Portfolio
              Insights, and Claims Analysis.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">—</td>

          </tr>
        </tbody>
      </table>