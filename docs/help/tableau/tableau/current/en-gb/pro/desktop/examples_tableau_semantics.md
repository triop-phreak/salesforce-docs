---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41ca8b91fafef0935faf6e964989fab18ecc72244a477bc4533fbd31a84ade79
title: Tableau Semantics
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/examples_tableau_semantics.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/examples_tableau_semantics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d80ba4cdd6c71d084d178293fcc991d9ae1a8750e910c5c84da0da49a2b8c5b
description: Connect Tableau to Tableau Semantics models in Data 360 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Tableau Semantics

> [!WARNING]
> 
> As of 14 October 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

Data Cloud and Tableau Next support the creation of semantic models using the [Tableau Semantics](https://www.tableau.com/en-gb/blog/what-is-tableau-semantics) platform. For more information, see [Create a Semantic Model in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5) and [About Semantic Models](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5).

These semantic models can be used directly within Data Cloud and Tableau Next, or they can also be used as a data source in Tableau.

The Tableau Semantics connector was released with Tableau Desktop 2025.2. This connector seamlessly connects Tableau to Tableau Semantic’s models created in Data Cloud or Tableau Next, and is available for Tableau Desktop and Tableau Cloud.

## Connect in Tableau Cloud or Tableau Desktop

Complete the following steps to connect to a Tableau Semantics model in Tableau Cloud or Tableau Desktop (version 2025.2 and later). The first steps are the same as the Data Cloud connector.

1. Open the **Data** menu, then **New Data Source**. (If you just launched Tableau Desktop, ignore this step.)
2. In the **Connect** pane, under the **To a Server** section, select **Tableau Semantics**.
3. Log in and allow access when prompted.
    
    > [!TIP]
    > 
    > The instance URL should be the named URL, such as `https://mycompany.my.salesforce.com`, not `login.salesforce.com` or a URL with ‘lightning’ in it. Your instance URL can be found on the My Domain page in Salesforce Setup. From within your Salesforce org: Click the **Gear icon** (Setup). In the Quick Find box, search for and select **My Domain**. Find the **Current My Domain URL** field.
4. Select the Data space.

## Connect in Tableau Server

Follow the relevant steps for [Connect Tableau Server to the Salesforce Data Cloud](https://help.tableau.com/current/server/en-gb/config_oauth_sfdc_cdp.htm).

## Use the Tableau Semantics connector

A semantic model, by definition, contains more than the data alone. The semantic information contained in the model is also retrieved by the connector using semantic metadata queries. Semantic queries use a query syntax that doesn’t specify how to get the data (what joins, how to aggregate and so on) but instead requests the data that is needed and leaves the rest to the source semantic model.

Extracts are not available for Tableau Semantics due to how much functionality relies on the source data model.

Semantic connectors function slightly differently from standard connectors. Some Tableau features are affected when you use a semantic data source. This is similar to limitations or differences in functionality when [using cube data sources](https://help.tableau.com/current/pro/desktop/en-gb/cubes.htm#tableau-features-that-are-affected-when-you-use-a-cube-data-source) and is due to the control maintained by the source technology.

Most functionality will work as expected, but there are some places where the behaviours are different. Sometimes Tableau functionality can be layered on top of the semantic model, but sometimes the Tableau functionality is fully blocked.

Many semantic features function normally, including (but not limited to):

- Bins
- Calculated fields – with some limitations: ATTR and user functions are not available
- Custom dates
- Duplicating a field – with some limitations: edit a copy is not available for calculations from the semantic model
- Field properties – converting between measure and dimension, or continuous and discrete
- Geographic fields
- Groups
- Hiding fields
- Hierarchies
- Image Role for URL fields
- Organising the data pane by table or folders
- Re-aliasing field members
- Renaming fields
- Sorting
- Setting default colours and shapes
- Splitting fields

Data sources using the Tableau Semantics connector can be published to Tableau Cloud or Tableau Server.

### Layered functionality

Tableau functionality can sometimes be layered on top of the semantic model source. This usually applies to functionality created in the semantic model but can be modified in Tableau.

Functionality that's originally created in the semantic model but can be extended (created, edited or modified) in Tableau includes:

- **Field descriptions** can be edited or created locally.
- **Default aggregation** is taken from the semantic model but can be changed in Tableau. This impacts only the default aggregation when the field is used in a Tableau viz.
- **Default sorting**, like all sorting in a viz, is carried out by Tableau, not sent back to the source.
- **Number format** is taken from the semantic model but can be changed in Tableau.
- **Changing data type**s may be allowed, depending on where the field came from:
    - For fields from the semantic model, users have to make any changes to data types in the source rather than in Tableau
    - For fields created in Tableau, the data type can be changed in Tableau.
- **Parameters** from the semantic model source remain available, and new parameters can be added locally in Tableau.

If these semantic definitions are changed in the underlying model, the updates are not carried through to Tableau because Tableau claimed local control. To reset to the definitions from the source model, clear or revert the definition (for example, by clearing the sort or reverting the field name). In some cases such as retrieving a field description or parameter, clear the field description or delete the parameter, then refresh or reload the data source.

### Semantic model-controlled functionality

Semantic model definitions sometimes take precedence and block Tableau customisations. This usually applies to semantic-specific functionality, such as changing data types. Tableau respects the semantic model's definitions and doesn't allow modifications locally.

Functionality that's unavailable when using a semantic connector:

- **Sets** can't be created in Tableau, and sets created in the semantic model aren't available in Tableau.
- **Combined fields** can't be created in Tableau, and combined fields created in the semantic model aren't available in Tableau.
- **Changing data types** may be allowed, depending on where the field came from:
    - For fields from the semantic model, users have to make any changes to data types in the source rather than in Tableau
    - For fields created in Tableau, the data type can be changed in Tableau.
- **Custom calendars** aren't available.
- **Disaggregated measures** aren't available because the semantic connector passes aggregated data into Tableau.
- **View underlying data** isn't available because the semantic connector passes aggregated data into Tableau.
- **Data transformation** functionality such as pivots or merging mismatched fields after a union aren't available.
- **Context filters** can't be created, though other filter types can.
- Specific calculations are unavailable, including the **ATTR()** function and **user functions**.

Some functionality of data sources as a whole is also unavailable, including:

- Data Blending
- Extracting a data source
- Replacing a data source

There are some ramifications of not having sets that extend beyond what might be thought of as semantics or what is obviously tied to sets. Some native Tableau functionality relies on sets behind the scenes. With sets being unavailable for semantic connectors, some additional functionality is unavailable in Tableau. This includes:

- Filter actions
    - Note that filter actions may create their underlying set, but it will be invalid.
- Keep Only/Exclude filter options
- Using a viz as a filter in a dashboard
- Viz in tooltip filters