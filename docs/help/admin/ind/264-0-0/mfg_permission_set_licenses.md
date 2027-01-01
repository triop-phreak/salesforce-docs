---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e09b03ae4d7aae298da8efbfd833b6a3e152c3bd1f62d742dfb0a8efef4d7bfa
title: Permission Set Licenses for Internal Users in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_permission_set_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_permission_set_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79c6aaf281b86f804467b5ff7c2ff35453dfd0941c94f86cff80ec6915134348
description: Grant internal users access to the objects, workflows, and settings that are required to use the Manufacturing Cloud features. Admins must assign the appropriate combination of permission set licenses to a user based on the user’s role. Permission set licenses give users access to the features that aren’t included in their user licenses.
products:
  - Manufacturing
release: "264"
---
# Permission Set Licenses for Internal Users in Manufacturing Cloud

Grant internal users access to the objects, workflows, and settings that are required to use the Manufacturing Cloud features. Admins must assign the appropriate combination of permission set licenses to a user based on the user’s role. Permission set licenses give users access to the features that aren’t included in their user licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Some permission set licenses are associated with a permission set, and when you assign the permission set to a user, you automatically assign the permission set license. Other permission set licenses are assigned directly to a user. Users need both the appropriate permission sets and the permission set licenses to use the features in Manufacturing Cloud.

To find the permission set licenses available in your org, go to the Company Information page in Setup.

To collaborate with external users, you also need the Experience Cloud permission set licenses.

Review the permission set licenses required for various personas.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54786e80">Permission Set License Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54786e83">Who Needs The License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54786e86">What’s Included</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Manufacturing Sales Agreements Psl</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Key account managers who use sales agreements to manage run-rate business</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to the sales agreements objects</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Manufacturing Account Manager Targets Psl</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Key account managers who use account manager targets to create and allocate targets to
              team members</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to Account Manager Target, Account Manager Target Distribution, and related
              objects </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Manufacturing Advanced Account Forecast Psl </td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Users who work with advanced account forecasts to generate multi-enterprise, complex
              forecasts</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to Advanced Account Forecast Fact, Advanced Account Forecast Set, and related
              objects</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Manufacturing Account Forecast Psl</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Users who work with account forecasts</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to Account Forecasts and related objects</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Program Based Business Psl for Manufacturing Cloud</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Program managers who work with program-based business and derive component forecasts
              from customers’ forecasts</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to Manufacturing Program, Manufacturing Program Forecast Fact, and related
              objects</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Partner Visit Management</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">
              <p>Sales managers who organize and schedule visits</p>
              <p style="margin-bottom:0;">Field reps who perform visits, complete tasks, and capture visit metrics</p>
            </td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to the Partner Visit Management features</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Warranty Lifecycle Management Psl</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Warranty admins who create warranty terms for products, define service standards,
              assign warranties to assets, and build claim adjudication processes</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to warranty lifecycle management objects such as Warranty Term and Code
              Set</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Claims Management Foundation</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Warranty claim analysts and adjudicators who validate warranty claims, determine
              claimed amount, and audit claims</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to all warranty claim objects, such as Claim, Claim Item, Claim Coverage, Claim
              Coverage Payment Detail, and Claim Participant</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Inventory Search and Transfer</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">
              <p>Admins who set up an inventory search experience.</p>
              <p style="margin-bottom:0;">Inventory managers and
                service reps who use the inventory search experience.</p>
            </td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to the Product Inventory Searchable Field object</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Industry Service Excellence</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Customer service reps and service technicians who work with Service Console for
              Manufacturing, Asset Service Console for Manufacturing, and the individual components in the
              consoles, such as Identity Verification, Timeline, Record Alerts, Actions and
              Recommendations, and Audit Trail</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">
              <p>Access to Record Alerts, Audit Trail, Actions and Recommendations, Action Launcher,
                and Identity Verification.</p>
              <p style="margin-bottom:0;">This permission set license also provides internal users access
                to the Decision Explainer features and APIs. This permission set license includes the
                Service Excellence Component User and Service Excellence Platform User user permissions,
                and the Engagement Attendee, Engagement Interaction, and Engagement Topic
                objects.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Industries Sales Excellence</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Users who work with actionable segmentation</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to actionable segmentation features</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Fleet Management</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Users who monitor asset fleets and related stakeholders</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to Fleet, Fleet Asset, and Fleet Participant objects</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Industries Field Service</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">
              <p>Admins who set up Asset Service Lifecycle Management features, such as Product
                Service Campaign and Work Order Estimation.</p>
              <p style="margin-bottom:0;">Users who use Asset Service Lifecycle Management features.</p>
            </td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to the objects for Asset Service Lifecycle Management features</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Action Plans </td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Users who use action plan templates for visit management and to launch action plans
              with asset milestones and other objects</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to Action Plan, Action Plan Template, and Action Plan Template Item
              objects</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Actionable Relationship Center</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Users who create and manage Actionable Relationship Center (ARC) relationship
              graphs</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to the Actionable Relationship Center and the ARC Relationship Graph
              component</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Business Milestones and Life Events Access</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Users who create and manage business milestones and life events for person accounts,
              business accounts, and contacts</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to the Events and Milestones component and to the Person Life Event and
              Business Milestone objects</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Business Rules Engine Designer </td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Business rules designers who manage and calculate processes by using Business Rules
              Engine</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to all the objects that help your users work with Business Rules Engine</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Business Rules Engine Runtime</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Users who run operations based on Business Rules Engine</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Read access to all the objects that help your users work with Business Rules
              Engine</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">ContextService Admin Psl</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Context service admins who create and manage context definitions</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to context service objects and context definitions</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">ContextService Runtime Psl</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Context service run-time users who use context definitions in various
              applications</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Read access for context definitions and read and write access to all the context data
              that’s present in the cache</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Criteria-Based Search and Filter</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">
              <p>Admins who create a search experience for their product and part inventory</p>
              <p style="margin-bottom:0;">Inventory managers and service reps who use the search experience</p>
            </td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">
              <p>Access to the criteria-based search and filter capabilities.</p>
              <p style="margin-bottom:0;">Admins and users need access to search source objects and to the data transformation
                mechanisms.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Data Pipelines Base User </td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Users who create and run Data Processing Engine (DPE) definitions</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to the datasets, recipes, and dataflows that are required to run DPE
              definitions</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Decision Explainer Permission Set License</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Users who use the decision explainer</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Access to the decision explainer features</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Omnistudio Admin and Omnistudio User</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Admins and users who work with Omniscripts, Omnistudio Data Mappers, Integration
              Procedures, and FlexCards</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">
              <p>Access to all objects that help your admins configure OmniStudio processes and
                interfaces.</p>
              <p style="margin-bottom:0;">Access to all the objects that help your users work with OmniStudio tools.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Product Catalog Management Administrator</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">
              <p>Product catalog admins who create and manage your company’s product portfolio. </p>
              <p style="margin-bottom:0;">The
                admins also manage and configure products.</p>
            </td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Create, read, update, and delete access to the Product Catalog Management features and
              objects</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Product Catalog Management Viewer</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Key account managers and other sales team members who sell products to
              customers</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Read access to the Product Catalog Management features and objects</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Product Catalog Management Customer Community User</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Customer community users who collaborate on products from the customer
              community</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Read access to the Product Catalog Management features and objects for customer
              community users</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">Product Catalog Management Partner Community User</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Partner community users who collaborate on products from the partner community</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">Read access to the Product Catalog Management features and objects for partner
              community users</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e80 ">CRM Analytics Plus and Manufacturing Analytics Apps</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e83 ">Admins who create and customize Analytics apps to get business-specific predefined CRM
              Analytics dashboards</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d54786e86 ">
              <p>Access to the CRM Analytics app template that includes predefined dashboards that
                visually represent all aspects of your business and make data more meaningful.</p>
              <p style="margin-bottom:0;">You must
                assign the user permissions to the business users who use the dashboards in the Analytics
                for Manufacturing template to analyze the business.</p>
            </td>

          </tr>
        </tbody>
      </table>