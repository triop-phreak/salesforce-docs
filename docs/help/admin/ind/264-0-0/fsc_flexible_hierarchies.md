---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53be17fd606b7b8f981cd70d2835b1fc297a57411ff5d7dbdcbdfce3670bd5a0
title: Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33a4d94e24e013358ed888fea367ace11ae75257a83d35d07eabfebbe9b7d1a1
description: Visualize and manage complex business structures with Flexible Hierarchies. Unlike rigid, one-size-fits-all structures, this feature helps you to model data through a multi-layered approach that adapts to different business needs. Whether you’re mapping global corporate conglomerates, intricate banking branch networks, or cross-object sales territories, Flexible Hierarchies gives you the tools to transform flat data into useful insights.
products:
  - Financial Services
release: "264"
---
# Flexible Hierarchies

Visualize and manage complex business structures with Flexible Hierarchies. Unlike rigid, one-size-fits-all structures, this feature helps you to model data through a multi-layered approach that adapts to different business needs. Whether you’re mapping global corporate conglomerates, intricate banking branch networks, or cross-object sales territories, Flexible Hierarchies gives you the tools to transform flat data into useful insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important Turning on Flexible Hierarchies in Government Cloud Plus organizations can send data outside the authorization boundary. Contact your Salesforce account executive for more details.

Flexible Hierarchies help users visualize intricate business structures, enabling them to identify growth opportunities, monitor performance, ensure compliance, and many strategic business objectives. Review these common use cases to understand how flexible hierarchies can support your business goals.

- Banking Relationship Management: Identify wallet share and white-space opportunities by visualizing corporate groups. Use hierarchies to ensure full coverage across parent companies and their subsidiaries.
- Insurance Agency Management: Track key performance indicators, including premiums, claims, and commissions, at the individual rep or agency level.
- Asset Management Distribution: Monitor fund flows, sales data, and intermediary engagement to optimize distribution strategies across your organization.

To optimize your experience, it’s important to understand the three distinct personas that collaborate to build and use flexible hierarchies.

- Hierarchy Admin: Admins define the structural blueprint by creating hierarchy types and configuring node displays. Additionally, they validate hierarchies when required.
- Hierarchy Manager: Managers create and update hierarchies by using relevant hierarchy types in the hierarchy builder.
- Hierarchy User: Users view hierarchies on object record pages to analyze data and make strategic decisions. For example, a fund manager views a hierarchy to monitor fund flows, sales data, and intermediary engagement to optimize distribution strategies.

Before you get started, understand the end-to-end workflow and the key steps involved.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:23.584905660377355%">
        <col style="width:43.160377358490564%">
        <col style="width:33.25471698113207%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d170539e103"> Category</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d170539e106">Action</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d170539e109">Who</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d170539e103 ">Create Hierarchy Configuration</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e106 ">Enable Flexible Hierarchies</td>

          <td data-label="Who" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e109 ">Hierarchy Admin</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e106 ">Create a hierarchy type</td>

          <td data-label="Who" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e109 ">Hierarchy Admin</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d170539e103 ">Create or Update Hierarchies</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e106 ">Create a flexible hierarchy by using a hierarchy type in the hierarchy
            builder.</td>

          <td data-label="Who" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e109 ">Hierarchy Manager</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e106 ">Create or import hierarchies by using APIs</td>

          <td data-label="Who" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e109 ">Hierarchy Admin</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e103 ">Validate Hierarchies</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e106 ">Validate a hierarchy by using the quick action or API</td>

          <td data-label="Who" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e109 ">Hierarchy Admin</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e103 ">Access Hierarchies</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e106 ">View flexible hierarchies and derive useful insights</td>

          <td data-label="Who" class="slds-cell-wrap" style="vertical-align:top;" headers="d170539e109 ">Hierarchy User</td>

        </tr>
      </tbody>
    </table>

## Explore and Learn

Watch this video to understand how Flexible Hierarchies works for Financial Services Cloud.

If you aren't able to watch the video in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/play_btn.png) Flexible Hierarchies: A Quick Tour](https://salesforce.vidyard.com/watch/n3ksTZrd1cNfSFKgsoCYEp).

- **[Flexible Hierarchies Data Model](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_data_model.htm&release=264.0.0&type=5)**  
    The Flexible Hierarchies data model includes Flexible Hierarchy and related objects to create and manage hierarchies according to your business requirements.
- **[Flexible Hierarchies Overview](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_basics.htm&release=264.0.0&type=5)**  
    Flexible Hierarchies provide a dynamic way to visualize, manage, and analyze complex business relationships. Get to know the key elements of Flexible Hierarchies.
- **[Flexible Hierarchies, Actionable Relationship Center, and Account Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_tools_benefits.htm&release=264.0.0&type=5)**  
    Evaluate the various visualization tools available to address complex data relationships. This comparison provides the insights necessary to align the appropriate solution with your organizational goals, whether your requirements prioritize standard relationship mapping or need the time-bound, multi-layered flexibility of a custom framework.
- **[Visualization Formats for Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_views.htm&release=264.0.0&type=5)**  
    Discover how to leverage Graph and Grid views, navigate via exploratory and search modes, and use advanced viewing capabilities to gain intelligent insights from Flexible Hierarchies.
- **[Enable Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_enable.htm&release=264.0.0&type=5)**  
    To create and update hierarchy types and hierarchies, and view hierarchies on record pages, turn on Flexible Hierarchies in Setup.
- **[Setup and Configuration of Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_setup.htm&release=264.0.0&type=5)**  
    Assign user permissions and object permissions, set the Tab visibility, define picklist values for the role field, and configure sharing settings. Create hierarchy types and customize record pages to view hierarchies.
- **[Setup and Configuration of Summary Rollups in Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_setup_summary_rollups.htm&release=264.0.0&type=5)**  
    Turn on the org preference, and configure hierarchy types to establish your metric types. Then, customize Data Processing Engine definitions, and create a flow to orchestrate the calculations.
- **[Create Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_create_hierarchies.htm&release=264.0.0&type=5)**  
    As a hierarchy manager, you can create flexible hierarchies for specific data by using hierarchy types. Your hierarchy admin must first create the necessary hierarchy types before you can create these flexible hierarchies.
- **[Example: Create a Contact Hierarchy for an Organization](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_example_usecase.htm&release=264.0.0&type=5)**  
    Explore a practical example of creating a contact hierarchy for Cumulus Corporation, including specific details on nodes and their relationships to model the complex organizational structure. Review the comprehensive instructions to implement the hierarchy by using the hierarchy builder, Data Loader, or API methods, ensuring flexibility for both manual management and high-volume data integrations.
- **[Considerations and Best Practices for Creating Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_guidelines.htm&release=264.0.0&type=5)**  
    Manage node statuses, resolve validation errors, review best practices, and considerations for flexible hierarchies.
- **[View Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_view_on_record_pages.htm&release=264.0.0&type=5)**  
    View flexible hierarchies in the Graph view or the Grid view on the hierarchy details page.