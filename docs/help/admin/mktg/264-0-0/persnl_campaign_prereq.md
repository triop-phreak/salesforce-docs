---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa75079cc8ef987241ed2a8aa3ecf1fd060c1f7507ad605b69c162452e0690a8
title: Prerequisites for the Personalization Campaign Guided Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_campaign_prereq.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_prereq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dde3c7bdfd4ff1323215e10c687b4dc0b5025409707cbd8516771b6607e87d2
description: Before using the guided campaign configuration, we recommend that you verify certain required components are in place. Having these components defined can make for a more efficient and streamlined configuration experience.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Prerequisites for the Personalization Campaign Guided Configuration

Before using the guided campaign configuration, we recommend that you verify certain required components are in place. Having these components defined can make for a more efficient and streamlined configuration experience.

Contact your Salesforce admin to verify that these components are configured before you begin.

  
| Component | Documentation | Notes |
| --- | --- | --- |
| Data Space | [About Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US) | All Salesforce orgs running Data 360 have a default data space. |
| Profile Data Graph | [Create Required Data Graphs](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_create_required_data_graphs.htm&language=en_US) | You can choose from only profile data graphs that are configured in the data space you select. |
| Data 360 Web Connector | [Configure a Data 360 Web Connector](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_web_connector.htm&language=en_US) | Only web marketing channel deployment is currently supported. When configuring the Data 360 Web Connector, make sure to define the optional base URL setting. Personalization uses the URL when launching the Web Personalization Manager (WPM) to test and deploy the campaign. |
| Personalization Content Schema (formerly called Response Templates) | [Configure a Personalization Content Schema](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_configure.htm&language=en_US) | Only content schemas configured using the dynamic content personalization type are currently supported. |
| Experience Templates | [Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_experience_template.htm&language=en_US) | Experience templates provide structural layout for how personalized content, such as a hero banner or product carousel, appears to customers. A template transforms raw data from personalization into specific variables, such as a product name or image URL, with the help of a guided interface. |

#### See Also

- [Using the Personalization Campaign Guided Configuration](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_using.htm&release=264.0.0&type=5 "Personalization campaign configuration uses a guided workflow to create and test personalized content before deploying it.")
- [Create a Personalization Campaign](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_create.htm&release=264.0.0&type=5 "Configure a personalization campaign using a guided configuration process that steps you through creating, mapping, and deploying a personalized experience.")
- [Map a Campaign Using Web Personalization Manager](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_map.htm&release=264.0.0&type=5 "Before you can use a campaign, you must map it to a channel location. You can then test the campaign using the Web Personalization Manager (WPM).")