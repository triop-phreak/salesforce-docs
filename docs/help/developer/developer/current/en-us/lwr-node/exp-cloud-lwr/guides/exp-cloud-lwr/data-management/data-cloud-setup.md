---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94ee22fbb9473c0b49f5616eebe36e49c6fc80117ca1b2afe386dcfc17c8457e
title: Confirm That Your Data Streams Are Active
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/data-management/data-cloud-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/data-cloud-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aea5de51ef082adda3844f0c809fef1e952f5bbf611c28224ba147baf1e1927c
products:
  - Experiences
---

# Confirm That Your Data Streams Are Active

If you connect your Experience Cloud site to Data Cloud, the connection and data streams are automatically installed in the data space that you selected during setup. Confirm that streams from your Experience Cloud connector are active.

|Required Editions|
|-----------------|
|Available in: Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5)) and Lightning Experience|
|Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|
|Applies to: [LWR sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5)|

|User Permissions Needed| |
|-----------------------|--|
|To create or edit a data stream:|One of these permission sets:<ul><li>Data Cloud Admin</li><li>Data Cloud Marketing Admin</li><li>Data Cloud Data Aware Specialist</li></ul>|

Before completing these steps, [connect your Experience Cloud site to Data Cloud](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_data_cloud.htm&type=5).

1.  From Data Cloud Setup, under External Integrations, select **Websites & Mobile Apps**.

2.  Confirm that **EC_Engagement_Connector** is listed and exit Data Cloud Setup.

3.  From Data Cloud, go to the Data Streams tab and change the list view to **All Data Streams**. Verify that your streams from the EC_Engagement_Connector are active.

    The names of these streams start with the prefix EC_Engagement_Connector-.


**note:** By default, EC_Engagement_Connector data lake objects (DLO) have a filter applied on `siteId`. If you have multiple LWR sites with Data Cloud integrations, this filter makes the DLOs associated with each site visible only in the data space that you selected during setup.

To start capturing events to send to Data Cloud, [configure your user consent options](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/data-cloud-consent-management.md).

**See Also**  


-   [*Salesforce Help*: Connect Experience Cloud to Data Cloud](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_data_cloud.htm&type=5)
-   [*Salesforce Help*: Add Filters to a Data Lake Object](https://help.salesforce.com/s/articleView?id=data.c360_a_add_filters_to_a_data_object.htm&type=5)
-   [*Salesforce Help*: Manage Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&type=5)

