---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bba380afdf7cfba312fccb3e66a346c7cab1554be7ade5222572a669e8c9f518
title: Prerequisites for Using Data Visualization in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_viz_prerequisties.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_prerequisties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3764eefd8afdece2774dd11fe835d345fd65d32dc15ec59494fa2558e094365b
description: Before you visualize data from Data 360 in the Manufacturing app, you must prepare your org, assign the required permissions to users, set up calculated insights, and add flexcards in the required Lightning pages.
products:
  - Manufacturing
release: "264"
---
# Prerequisites for Using Data Visualization in Manufacturing Cloud

Before you visualize data from Data 360 in the Manufacturing app, you must prepare your org, assign the required permissions to users, set up calculated insights, and add flexcards in the required Lightning pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Prepare Your Org

Make sure your org has both Manufacturing Cloud and Data 360. Verify the SSOT package and make sure that the required data model objects are available in your org. See [Configure Settings Before Using Data 360 for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_prerequisites.htm&release=264.0.0&type=5 "Before you use the Manufacturing data kit and the Manufacturing Cloud data model objects, complete the basic setup required to work in Data 360. You must set up Data 360, enable the required Manufacturing Cloud features, connect Data 360 to your Salesforce CRM org, and configure the security permissions.") for more information.

Install the latest version of the Omnistudio package and complete the post-installation steps to get access to the flexcards and their related components. See [OmniStudio for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_omnistudio_parent.htm&release=264.0.0&type=5 "OmniStudio is a suite of services, components, and data model objects that you can use to build guided brand experiences, applications, and workflows. It’s a managed package of application components built on the Salesforce platform that you can download and install in Manufacturing Cloud.") for more information.

Ingest data from telematics systems and other external systems to populate the data model objects. If you use the flexcards to visualize data from a data model object, make sure that the most current data from external systems is regularly synced in the data model objects. See [Ingestion of External Manufacturing Data Into Data 360](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_ingest_data.htm&release=264.0.0&type=5 "To ingest asset, customer, and back-office data into Data 360, connect your external data sources to Data 360. For example, you can bring in data from your telematics providers to proactively monitor equipment performance and analyze asset operator performance. You can also bring in data from inventory management systems, supply chain management systems, and systems that store sensor, machine, and production line operations data.") for more information.

## Assign Permissions

Assign the required permissions to users to manage data in Data 360. Make sure your users have Read access on all the objects and fields that are used in the calculated insights.

Assign the Data 360 Metrics Visualization, Service Console for Manufacturing, and the Omnistudio User permission sets to all the users who view the flexcards on record pages. You must also assign the Omnistudio Admin permission set to users if they need to customize the flexcards and other Omnistudio components for visualization.

To view a flexcard on a record page, the user must have access to the object and the page layout. For example, if you add the flexcard to an Asset record page, give users access to the Asset object and the page layout. If you add the flexcards to a custom page or tab, give users access to the page and configure tab visibility so that it’s not hidden in the org.

## Configure Calculated Insights

Install the Manufacturing data kit and activate the calculated insights so that the flexcards can show data from the calculated insights.

To display calculated insights that aren’t included in the Manufacturing data kit, create a data kit package that includes the custom-calculated insights and deploy it in your org. Or, directly create the calculated insights in the org with Manufacturing Cloud and Data 360. Activate the calculated insights before you add a flexcard on a record page that visualizes data from the calculated insights. Set up a schedule so that the calculated insight is regularly refreshed.

## Create a Named Credential for Data 360 Visualization

To ensure that users can view data visualizations (FlexCards), create a named credential. See [Create Named Credential](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_named_credential.htm&release=264.0.0&type=5 "A named credential specifies the authentication parameters and the URL of a callout endpoint in a single definition. Create a named credential for users accessing Data 360 visualization (flex cards) to automatically authenticate them when making API calls to external systems.") for more information.

## Add Flexcards to Lightning Pages

Use Lightning App Builder to add a flexcard to a page layout. While you can add the predefined flexcards only to Asset and Account, you can add the extensible flexcards to any page of your choice.

## Modify Flexcards with Multiple Aggregation Criteria

For some of the flexcards that visualize calculated insights, you must clone and modify the flexcards. If a calculated insight has more than one Group By clause, the flexcard shows duplicate values for each aggregation criteria.

- **[Create a Named Credential for Data 360 Visualization](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_named_credential.htm&release=264.0.0&type=5)**  
    A named credential specifies the authentication parameters and the URL of a callout endpoint in a single definition. Create a named credential for users accessing Data 360 visualization (flex cards) to automatically authenticate them when making API calls to external systems.