---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9d1cf42da9cd01a8f80de071e7ebf690e0695b16358d16cc4cf797e650b5d55
title: Connect Tableau in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_set_up_tableau_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_tableau_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc1c9f053c44bf18b91164ec2ac614efe7abf3df5a751dc400d356fc01ff3c21
description: Set up a connection to Data 360 from Tableau. Different steps are required depending on which Tableau product and version you use.
products:
  - Data 360
release: "264"
---
# Connect Tableau in Data 360

Set up a connection to Data 360 from Tableau. Different steps are required depending on which Tableau product and version you use.

Data 360 was previously called Data Cloud and Customer Data Platform (CDP). The Customer Data Platform connector was deprecated in October 2023 and is no longer available. Existing assets that use the CDP connector must be recreated using the Salesforce Data Cloud connector.

You can connect to these Tableau products from Data 360 using the Salesforce Data Cloud connector.

- Tableau Server helps to organize and share Tableau dashboards and workbooks. Using the Salesforce Data Cloud connector requires Tableau Server version 2023.3. Starting with version 2024.2, the Customer Data Platform connector is no longer available in the user interface. See [Connect Tableau Server to the Data 360](https://help.tableau.com/current/server-linux/en-us/config_oauth_sfdc_cdp.htm).
- Tableau Desktop is a visualization tool that turns your customer data into interactive visual representations like dashboards and workbooks. Using the Salesforce Data Cloud connector requires Tableau Desktop version 2023.2 or later. Starting with version 2024.1, the Customer Data Platform connector is hidden in the user interface, and is removed entirely from Tableau Desktop 2024.3 and later. See [Connect Tableau Desktop to the Data 360](https://help.tableau.com/current/pro/desktop/en-us/examples_data_cloud.htm).
- Tableau Prep cleans and shapes customer data to optimize analysis. Using the Salesforce Data Cloud connector requires Prep Web Authoring, Conductor version 2023.2, or Prep Builder 2023.2. See [Connect to the Data 360](https://help.tableau.com/current/prep/en-us/prep_connect.htm#considerations-when-using-builtin-connectors).
- Tableau Cloud is used for authoring, sharing, distributing, and collaborating on content. The Salesforce Data Cloud connector was released for Tableau Cloud in October 2023. Starting in June 2024, the Customer Data Platform connector is no longer available in the user interface. See [Connect Tableau Cloud to the Data 360](https://help.tableau.com/current/online/en-us/config_oauth_sfdc_cdp_online.htm).