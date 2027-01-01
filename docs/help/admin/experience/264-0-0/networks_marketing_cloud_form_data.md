---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60d507647e479770a5c5e673c75c5652a3f1c4bc4058992e47162f593c61ec8e
title: How Do Experience Cloud Forms Connect to Marketing Cloud Engagement?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_marketing_cloud_form_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_marketing_cloud_form_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 794290de921e1f04fc556661f818d0c3c4efd3d749007058125baa6c941511e3
description: You can connect a microsite to a Marketing Cloud Engagement data extension using the Marketing Cloud Form component. Contact information is gathered from your Experience Cloud sites and then sent to Engagement. The data that is collected from your site is momentarily stored in the Salesforce Core infrastructure and then sent to your data extension. The data transferred this way is only stored in Salesforce Core infrastructure for as long as it takes to call Marketing Cloud Engagement API.
products:
  - Experiences
release: "264"
---
# How Do Experience Cloud Forms Connect to Marketing Cloud Engagement?

You can connect a microsite to a Marketing Cloud Engagement data extension using the Marketing Cloud Form component. Contact information is gathered from your Experience Cloud sites and then sent to Engagement. The data that is collected from your site is momentarily stored in the Salesforce Core infrastructure and then sent to your data extension. The data transferred this way is only stored in Salesforce Core infrastructure for as long as it takes to call Marketing Cloud Engagement API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Your microsite runs on Experience Cloud, but the data is stored and resides in Marketing Cloud Engagement. In order to access, manage, or delete this data, you must follow the [Marketing Cloud Engagement Deletion](https://help.salesforce.com/s/articleView?id=xcloud.data_deletion_marketing.htm&type=5&language=en_US) process. For more information, see the Salesforce Trust and Compliance Documentation for both [Salesforce Services](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/salesforce-security-privacy-and-architecture.pdf) and [Marketing Cloud Engagement](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/marketing-cloud-security-privacy-and-architecture.pdf).

![Marketing Cloud data transfer diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/marketing_cloud_data_transfer.png)

#### See Also

- [Connect a Form Component to Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=experience.networks_marketing_cloud_form_setup.htm&release=264.0.0&type=5 "Using the Marketing Cloud Form component, you can capture customer information from an Experience Cloud microsite and send it directly to a Marketing Cloud Engagement data extension. Built on the powerful LWR platform, this form component gives you the tools to easily collect contact information and the flexibility to store data where it best serves your company.")