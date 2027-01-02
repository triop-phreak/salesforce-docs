---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c04cd2d1c560538f67e5608761ff81470ccc2622d05399a91e75d99c6382935
title: About Tableau Catalog
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/dm_catalog_overview.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/dm_catalog_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 394ad3e08002e1900c14d71f9370ee2ba5b4254e1027fe8f9804cca52b01ea08
description: Overview of Tableau Catalog for data discovery, lineage, and curation across your site.
products:
  - Tableau Data Management
---
[Skip to main content](#main-content)

# About Tableau Catalog

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

Data is increasing in volume, formats, and importance leading to more complex environments. With the rapid pace that data changes, it can be hard to keep track of that data and how it's being used in such complex environments. At the same time, more users need to access more of that data in more places, and it's difficult for users to find the right data. Ultimately, this causes a lack of trust in the data because people question whether they're using the right source or if the source is up to date.

Tableau Catalog integrates features like lineage, impact analysis, data dictionary, data quality warnings, and search into your Tableau applications, helping solve these problems differently from a stand-alone catalog. It focuses on both IT and the end user so that everyone using Tableau Server or Tableau Cloud has more trust in and visibility into the data, while also enabling more discoverability. Tableau Catalog builds a catalog out of the Tableau content being used by your organization, enabling comprehensive functionality like the following:

- **Impact analysis and lineage**.
    - You can see the workbooks and other Tableau content that depend on particular columns or fields from tables or data sources you manage. When you need to make changes to your data, you can notify the impacted Tableau authors using email.
    - As a workbook author, you can use lineage to trace the fields that your workbook depends on.
    - As a user, when you use a Tableau visualization, you can see where the data came from that was used to create the view.
- **Curation and trust**. As a data steward, you can add helpful metadata, like descriptions and certification, so that users find the right data. You can set data quality warnings, view data details on the Data Details pane, certify assets, and remove assets from the catalog.
- **Data discovery**. In Tableau Desktop or Tableau web authoring, you can use Tableau Catalog to search for databases, tables, data sources, and virtual connections to analyze in Tableau and connect to them from the search results.

Starting in 2019.3, Tableau Catalog is available as part of Data Management for Tableau Server and Tableau Cloud. When the product key is active and enabled, the catalog features described above are integrated into the product you're using, so you can work with the data where you find it.

## How Tableau Catalog works

Tableau Catalog discovers and indexes all the content on your site—workbooks, data sources, sheets, virtual connections, and flows—to gather metadata about the content. From the metadata, external assets (databases, tables, and other objects) are identified. Knowing the relationships between the content and the external assets enables Tableau to display the lineage of the content and external assets. Tableau Catalog also enables users to connect to external assets using Tableau Server or Tableau Cloud.

Users on your site can publish or delete content, can attach data quality warnings or certifications, or do anything else that changes the content or its metadata on the site, and Tableau Catalog will update its information accordingly.

For information about how you can use Tableau Catalog to support data governance in your organization, see [Governance in Tableau](https://help.tableau.com/current/blueprint/en-us/bp_governance_in_tableau.htm) in the Tableau Blueprint Help.

## Key Tableau Catalog terms

- Metadata - Information about the data.
- Tableau content - Content created in Tableau such as workbooks, data sources, virtual connections, and flows.
- External assets - Databases (including data files) and tables (including table-like objects) used by Tableau content, published to Tableau Server or Tableau Cloud.

## License Tableau Catalog

Tableau Catalog is licensed through Data Management. For information about how Data Management licensing works, see [License Data Management](https://help.tableau.com/current/server-linux/en-us/dm_license.htm).

## Enable Tableau Catalog

After Tableau Server or Tableau Cloud is licensed with Data Management capabilities, you can enable Tableau Catalog by doing one of the following tasks:

- **For Tableau Cloud**, no action is necessary unless your site was upgraded from Standard. Tableau Catalog is on by default, configured to use derived permissions, and ready to use. If your site was upgraded from Standard, a site admin must first turn on Catalog. For more information, see [Enable Tableau Catalog](https://help.tableau.com/current/server-linux/en-us/dm_catalog_enable.htm). For more information about derived permissions, see the [Permissions on metadata](https://help.tableau.com/current/server-linux/en-us/dm_perms_assets.htm#perms) topic.
- **For Tableau Server**, the Server admin must first enable the Tableau Metadata API using the `tsm maintenance metadata-services` command. For more information, see [Enable Tableau Catalog](https://help.tableau.com/current/server-linux/en-us/dm_catalog_enable.htm).
    
    After the Metadata API is enabled, Tableau Catalog is on by default, configured to use derived permissions, and ready to use. For more information about derived permissions, see the [Permissions on metadata](https://help.tableau.com/current/server-linux/en-us/dm_perms_assets.htm#perms) topic.

## Features and functionality

To learn more about the features you can use with Tableau Catalog, see the following Help articles:

### Data discovery

- In the Connect pane on Tableau Desktop, under Search for Data select Tableau Server to [connect to data using Tableau Server or Tableau Cloud](https://help.tableau.com/current/pro/desktop/en-us/examples_tableauserver.htm). When Tableau Catalog is enabled, in addition to searching for published data sources to connect to, you can now search for and connect to the specific databases, tables, and objects used by published data sources and workbooks on your Tableau Server or your Tableau Cloud site.
- [Search](https://help.tableau.com/current/pro/desktop/en-us/search.htm) is expanded to include results based on columns, databases, tables, and other objects when Tableau Catalog is enabled.
- If you author in the web, in addition to published data sources, you can also [connect to databases and tables](https://help.tableau.com/current/pro/desktop/en-us/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets).
- If you use Tableau Prep on the web, you can [create new flows based on external assets](https://help.tableau.com/current/prep/en-us/prep_startflow.htm#start-a-new-flow), such as databases and tables.
- If you [connect to Salesforce Data Cloud](https://help.tableau.com/current/pro/desktop/en-us/examples_data_cloud.htm), you'll see support for native Data Cloud objects built into Tableau Catalog. Data Lake Objects (DLOs), Data Model Objects (DMOs), and calculated insights appear distinct in search, connect, and lineage pages, which makes discovering, connecting to, and reusing them simpler.

### Curation and trust

- [Certify your data assets](https://help.tableau.com/current/server/en-us/datasource_certified.htm) to help users find trusted and recommended data.
- Set [data quality warnings](https://help.tableau.com/current/server/en-us/dm_dqw.htm) to alert users to data quality issues, such as stale or deprecated data.
- Add [sensitivity labels](https://help.tableau.com/current/server/en-us/dm_labels_sensitivity.htm) to warn users about data that needs to be handled with care.
- Add [AI labels](https://help.tableau.com/current/server-linux/en-us/dm_labels.htm#ai-labels) to workbooks to mark them as approved and recommended for AI search. AI labels aren't available in Tableau Server.
- Add [custom labels](https://help.tableau.com/current/server/en-us/dm_labels_custom_categories.htm) to classify data in ways that suit the needs of your organization
- [Manage data labels](https://help.tableau.com/current/server/en-us/dm_labels_manage.htm) to extend the label names and categories available to users.
- Categorize items on Tableau Server and Tableau Cloud using [tags](https://help.tableau.com/current/pro/desktop/en-us/tags.htm) to help users filter external assets.
- Better understand published visualizations by using the [Data Details](https://help.tableau.com/current/pro/desktop/en-us/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) tab to see information about the data used.
- [Add descriptions](https://help.tableau.com/current/pro/desktop/en-us/qs_content_page.htm#add-or-edit-descriptions) to databases, tables, and columns to help users find the data they're looking for.

### Lineage and impact analysis

- Use [lineage](https://help.tableau.com/current/server/en-us/dm_lineage.htm) to trace the source of your data and to analyze the impact of changes to your data and identify which users might be impacted.
- [Email owners](https://help.tableau.com/current/server/en-us/dm_lineage.htm#email) of a workbook, data source, or flow about data-related updates. Do the same with database, table, or object contacts.

### Developer resources

You can use metadata methods in the Tableau REST API to programmatically update certain metadata. For more information about the metadata methods, see [Metadata Methods](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm) in the Tableau Server REST API.

In addition to the REST API, you can use the [Tableau Metadata API](https://help.tableau.com/current/api/metadata_api/en-us/index.html) to programmatically query metadata from the content published to Tableau Server or Tableau Cloud. The Metadata API is fast and flexible and is best when you are looking to find out specific information about the relationship between metadata and its structures. Explore and test queries against the Metadata API using an interactive in-browser tool called [GraphiQL](https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql).

(Note: Tableau Cloud requires Data Management to access the Metadata API and GraphiQL, but Tableau Server does not. This requirement started with Tableau Cloud October 2026. If you were using the Metadata API without Data Management at that time, you can continue doing so until June 2027.)