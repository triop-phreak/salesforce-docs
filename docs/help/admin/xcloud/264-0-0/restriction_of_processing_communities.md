---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ac9865257b372c43ea6431c47cb0863fb32fbba73513c6c080f71e6976e8ded
title: Restrict Data Processing for Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/restriction_of_processing_communities.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.restriction_of_processing_communities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f9feb98dad05a71b501ac3f954d3cec40a9a48611a8580c379223ccdd2578bd
description: Some situations require you to prevent the processing of your customers’ data. We give you actions to consider so that you can work toward complying with the laws that are important to your company.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Restrict Data Processing for Experience Cloud Sites

Some situations require you to prevent the processing of your customers’ data. We give you actions to consider so that you can work toward complying with the laws that are important to your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

Various laws and regulations require you and your company to sometimes restrict the processing of your customers’ data. We’ve listed a few of the laws that are important to many companies collecting and processing their customers’ data.

- General Data Protection Regulation (GDPR), European Union
- Federal Rules of Civil Procedure, United States

If you encounter situations that require you to restrict data processing for any of your customers, review these common requests and the procedures related to them.

  
| Common Customer Request | Actions to Consider | Things to Consider |
| --- | --- | --- |
| A site member doesn't want our processes to flag her as a Knowledgeable User about a topic. | Flag the individual as HasOptedOutProcessing via SOAP API. | Are there other places that this data is stored? Restrict processing on that data as well. |
| A site member doesn't want to surface as a Top User in a site. | Flag the individual as HasOptedOutProcessing via SOAP API. | Are there other places that this data is stored? Restrict processing on that data as well. |
| A site member doesn’t want their information processed, but wants to remain a member of the site. | Flag the individual as HasOptedOutProcessing via SOAP API. | Are there other places that this data is stored? Restrict processing on that data as well. |
| A site member doesn’t want to be a member of the site anymore. | Flag the individual as ShouldForget via SOAP API. | Does the user want to be added back to the site? If the ShouldForget flag is removed, the user is added back to the site. |

#### See Also

- [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?language=en_US&id=sf.networks_customize_members.htm)