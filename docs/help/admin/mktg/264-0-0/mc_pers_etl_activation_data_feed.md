---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aad02dcc200dc46f76c923f8250f8c38375dd6fcb265f5bfbc03506b2d43a2f
title: Data 360 Activation ETL Data Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_activation_data_feed.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_activation_data_feed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d24f5c0fa6c69ed04a0bb05c6f22df8aa8413b28815cd9efbbfbf0669e327b16
description: Use the Data 360 Activation ETL data feed (SalesforceCDPActivationETL) to import user profile and segment data from Data 360 into Marketing Cloud Personalization using the connector in Data 360.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Data 360 Activation ETL Data Feed

Use the Data 360 Activation ETL data feed (SalesforceCDPActivationETL) to import user profile and segment data from Data 360 into Marketing Cloud Personalization using the connector in Data 360.

## About Data 360 Activation

The Data 360 Activation ETL feed (SalesforceCDPActivationETL) is used exclusively to support [Marketing Cloud Personalization Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_interaction_studio_connector.htm&language=en_US).

## Requirements

Set up activation in Data 360 according to the instructions in [Set Up a Connection to Marketing Cloud Personalization](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_interaction_studio_connector.htm&language=en_US).

In the Data 360 activation, you must include at least one Marketing Cloud Personalization identity attribute.

- In Data 360 activation, Email Address is the default setting on the activation. In Personalization, `emailAddress` is the default identity attribute name. For default attributes that are included in the activation, you don’t need to enter a preferred attribute name. The Data 360 Email Address value automatically maps to the Personalization `emailAddress` identity attribute value.
- To use additional attributes as identifiers in the activation, add the attribute and its preferred attribute name to the activation setup. The preferred attribute name must match an identity attribute name in Personalization exactly.
- If a user in the activation isn’t added as expected to the segment in Personalization, it’s possible that
    
    - they don’t have any identity attributes in the file, and
    - their subscriber key value doesn’t match any existing profile ID value in Personalization.
    
    This scenario can result in different counts of individuals between the Data 360 segment and the Personalization segment. Count differences can occur because identity merges in Personalization that are based on identity attributes included in the activation can also contribute to a difference in the final segment member count.
- Any attributes that you add to the activation must have a preferred attribute name that matches the name of an existing attribute in the target Personalization dataset. The activation doesn’t create attributes in Personalization. Attribute names in Personalization are case-sensitive. If the preferred attribute name in the activation doesn’t match an attribute in Personalization, then the job throws errors, and the activation can fail if the error threshold is exceeded.

## Data 360 Activation Success Precedes Ingestion into Personalization

Activation success in Data 360 means only that Data 360 successfully posted the activation file to the SFTP for ingestion by Personalization. It doesn’t mean that Personalization successfully ingested the activation file.

## Monitoring an Activation Job in Personalization

- To monitor a job in Personalization, navigate to the Feeds Dashboard page in the target Personalization dataset. On the left side of the Feeds Dashboard, under the Feeds column, select **SalesforceCDPActivationETL**.
- To see the filename associated with a specific activation feed, click the feed in the SalesforceCDPActivationETL History tab. The filename starts with the Activation ID.
- To view other information or to troubleshoot a feed, click **Review Execution** on the SalesforceCDPActivationETL History tab. On the page that opens, to view the feed's log, click the Log tab. Inside the log, show additional information by clicking the dropdown next to **com.apptegic.excavate.domain.jobs.gears.EtlProcessingDatasetJob**. Scroll to view the activation ID and batch ID.
- If the feed job fails, view error messages in the **consoleLine** tab. The file name appears under the file name information.

#### See Also

- [ETL File Requirements](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_file_requirements.htm&release=264.0.0&type=5 "ETL files contain entries such as users, products, subscription list members, promotions, transactions, and more. These files must be in a CSV format and can be encrypted or compressed. The file formats must follow the explicit schema requirements for each ETL data feed. Typically, you upload ETL files automatically using the SFTP site, but you can also manually upload a file.")
- [Monitor ETL Feed Jobs on the Feeds Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard.htm&release=264.0.0&type=5 "The Feeds Dashboard provides details about ETL feed jobs.")
- [Limits for Marketing Cloud Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_limits.htm&release=264.0.0&type=5 "Learn about the limits and capabilities in Marketing Cloud Personalization.")
- [ETL Ingestion Performance](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_performance.htm&release=264.0.0&type=5 "Marketing Cloud Personalization doesn’t guarantee a throughput rate for ETL ingestion, so it’s helpful to know which factors can affect ETL ingestion rates. Many of these factors depend on the type of record that the feed modifies. ETL processing speeds vary across accounts and datasets.")
- [Import Data from Data 360 Into Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_cdp_import.htm&release=264.0.0&type=5 "Ingest Salesforce Data 360 profile and segment data into Marketing Cloud Personalization.")
- [_Data Cloud Documentation:_ Create a Marketing Cloud Personalization Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_mc_personalization_activation_target.htm&language=en_US)