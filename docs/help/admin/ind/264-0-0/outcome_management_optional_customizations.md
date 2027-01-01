---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcf13e13aa5c93fc5a3e7e699295f26c4357293e323ab9db3250973269c74c14
title: Optional Outcome Management Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outcome_management_optional_customizations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outcome_management_optional_customizations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f31c415ed0eb19e400103492484394f271e49c1c35d5f30e43cc55cab4cdc058
description: Customize page layouts, set up recommended validation rules and report types, and set up Discovery Framework and Assessments.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Optional Outcome Management Customizations

Customize page layouts, set up recommended validation rules and report types, and set up Discovery Framework and Assessments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Energy and Utilities Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

- **[Customize Impact Strategies](https://help.salesforce.com/s/articleView?id=ind.outcome_management_optional_customizations.htm&release=264.0.0&type=5)**  
    To see a visual representation of your impact strategy, add an Actionable Relationship Center (ARC) graph of your outcomes and indicators to the impact strategies page layout.
- **[Customize Indicator Performance Periods](https://help.salesforce.com/s/articleView?id=ind.outcome_management_optional_customizations.htm&release=264.0.0&type=5)**  
    Add a timeline of indicator results to the Indicator Performance Period page layout.
- **[Create Validation Rules, Report Types, and Reports](https://help.salesforce.com/s/articleView?id=ind.outcome_management_optional_customizations.htm&release=264.0.0&type=5)**  
    Add validation rules to enforce good practices and consistency when entering data. Create report types and reports to analyze your Outcome Management information.
- **[Configure Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.outcome_management_optional_customizations.htm&release=264.0.0&type=5)**  
    To collect customer or client data with dynamic assessments that you can aggregate and enter as indicator results, set up Discovery Framework and Assessments.

## Customize Impact Strategies

To see a visual representation of your impact strategy, add an Actionable Relationship Center (ARC) graph of your outcomes and indicators to the impact strategies page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:40%">
              <col style="width:60%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d625e134">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d625e134 ">To customize Outcome Management:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d625e134 ">
                  <p>Outcome Management permission set </p>
                  <p>OR</p>
                  <p>Manage Outcomes system
                    permission</p>
                  <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them."> Learn more about these permissions.</a></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d625e134 ">To create impact strategies ARC graph:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d625e134 ">
                  <p>ARC Access permission set</p>
                  <p>OR</p>
                  <p style="margin-bottom:0;">Access Actionable Relationship Center system
                    permission</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d625e134 ">To create and view Lightning pages in the Lightning App Builder:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d625e134 ">
                  <p>Customize Application system permission</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">View Setup and Configuration
                    system permission</p>
                </td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Select the **Impact Strategy Relationships** default template, enter a label, and save the graph.
    
    To further customize your graph, see [Create a Relationship Graph in ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&type=5&language=en_US) .
3. Add the impact strategies ARC graph to the Impact Strategies Lightning record page.
    
    See [Add ARC Relationship Graph Component to Record Pages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_relationship_graph.htm&type=5&language=en_US) for detailed steps.

## Customize Indicator Performance Periods

Add a timeline of indicator results to the Indicator Performance Period page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:40%">
              <col style="width:60%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d625e271">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d625e271 ">To customize the timeline in Outcome Management:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d625e271 ">
                  <p>Outcome Management permission set </p>
                  <p>OR</p>
                  <p>Manage Outcomes system
                    permission</p>
                  <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them."> Learn more about these permissions.</a></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d625e271 ">To create and view Lightning pages in the Lightning App Builder:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d625e271 ">
                  <p>Customize Application system permission</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">View Setup and
                    Configuration system permission</p>
                </td>

              </tr>
            </tbody>
          </table>

1. In Salesforce Setup, turn on Timelines.
2. Customize the Indicator Results timeline in Setup.
    
    See [Set Up a Timeline in Salesforce.](https://help.salesforce.com/s/articleView?id=ind.timeline_client_information.htm&type=5&language=en_US)
3. Add the timeline component to an Indicator Performance Period Lightning record page.
    1. Select **Indicator Results** for the timeline configuration.
        
        See [Add Timeline to a Record Page](https://help.salesforce.com/s/articleView?id=ind.timeline_salesforce_users.htm&type=5&language=en_US).

## Create Validation Rules, Report Types, and Reports

Add validation rules to enforce good practices and consistency when entering data. Create report types and reports to analyze your Outcome Management information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:40%">
            <col style="width:60%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d625e396">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d625e396 ">To add validation rules and report types in Outcome Management:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d625e396 ">
                <p>Outcome Management permission set </p>
                <p>OR</p>
                <p>Manage Outcomes system
                  permission</p>
                <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them."> Learn more about these permissions.</a></p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d625e396 ">To create validation rules:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d625e396 ">Customize Application</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d625e396 ">To create and update report types:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d625e396 ">Manage Custom Report Types</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d625e396 ">To create, edit, and delete reports in private folders:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d625e396 ">Create and Customize Reports</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d625e396 ">To create, edit, and delete reports in public and private folders:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d625e396 ">Report Builder OR Report Builder (Lightning Experience)</td>

            </tr>
          </tbody>
        </table>

The Outcome Activity and Indicator Assignment objects have picklist and lookup fields that work together. Configure a validation rule so that when a user enters a record in a lookup field, they must select a Type value that matches the lookup field. For example, if the type is Program, configure the Program field to look up and connect to the program. For more information, see [Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_validation.htm&type=5&language=en_US).

After you have validation rules set that ensure good data hygiene, build a way to extract the data to analyze and evaluate your outcome strategy. Create custom report types for Outcome Management objects. See [Set Up a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&type=5&language=en_US) and [Analyze Your Data](https://help.salesforce.com/s/articleView?id=analytics.analytics_landing_page.htm&type=5&language=en_US) for more information. Review the [Outcome Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.246.0.industries_reference.meta/industries_reference/outcome_management_developer_guide.htm) for the Outcome Management objects.

## Configure Discovery Framework and Assessments

To collect customer or client data with dynamic assessments that you can aggregate and enter as indicator results, set up Discovery Framework and Assessments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:40%">
            <col style="width:60%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d625e518">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d625e518 ">To configure Discovery Framework and Assessments:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d625e518 ">
                <p>Dynamic Assessment Access permission set OR Allows users to access Assessments objects
                  and features system permission </p>
                <p>AND</p>
                <p>Discovery Framework Platform User system
                  permission</p>
                <p>AND</p>
                <p>Create, Read, Edit, Delete access for Assessment,
                  Assessment Question, and Assessment Question Set</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Omnistudio Admin
                  permissions set</p>
              </td>

            </tr>
          </tbody>
        </table>

Discovery Framework and Assessments lets users collect and validate client or customer information in compliance with your policies. Before using assessments, follow the steps in [Dynamic Assessments in Public Sector Solutions](https://help.salesforce.com/s/articleView?id=ind.psc_setup_use_dynamic_assessments.htm&type=5&language=en_US) to turn on and configure it.