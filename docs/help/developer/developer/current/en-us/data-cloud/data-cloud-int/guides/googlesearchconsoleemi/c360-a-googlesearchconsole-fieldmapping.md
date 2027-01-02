---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3c592601dbdab6c5452aad5a5735aa8e82b4559957840ba441072b13ad95606
title: Field Mapping for Google Search Console
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/googlesearchconsoleemi/c360-a-googlesearchconsole-fieldmapping.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googlesearchconsole-fieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 806b9c030118b70857f8f09b9f4914b7aed26321325914adbc5ef17265ccfd79
products:
  - Data 360
---
# Field Mapping for Google Search Console

## Search Keyword

**note:** Unmapped fields can be manually assigned by selecting Custom in the Mapping section. [Learn more](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipelines_api_connectors.htm&type=5)

| API Source Field Name | Displayed Field Name      | Type      |
| --------------------- | ------------------------- | --------- |
| country               | Country                   | Text      |
| date_id               | Day                       | Date Time |
| device                | Device                    | Text      |
| page                  | Site                      | Text      |
| page                  | Site Key                  | Text      |
| query                 | Keyword Id                | Text      |
| query                 | Keyword Name              | Text      |
| clicks                | Clicks                    | Number    |
| impressions           | Impressions               | Number    |
| position              | Average Display Positions | Number    |
