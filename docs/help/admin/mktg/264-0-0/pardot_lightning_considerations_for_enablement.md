---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5794a1d8497213fc83d525f9f9bffacf9d3169458060dd34c8da16f98fc1b0ef
title: Requirements for the Account Engagement Lightning App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_lightning_considerations_for_enablement.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_lightning_considerations_for_enablement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 302e04ce49a34270634f5bfdaaf6e81a5889a389f9e8ea2ca902378ea6530aaf
description: Review requirements and prepare your Salesforce org before you enable the Account Engagement Lightning App.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Requirements for the Account Engagement Lightning App

Review requirements and prepare your Salesforce org before you enable the Account Engagement Lightning App.

## General

To enable the Account Engagement Lightning App, your org must meet these requirements.

- Lightning Experience is enabled in Salesforce.
- Account Engagement includes a verified Salesforce connector.
    - If your business unit was created before February 12, 2019, see [Salesforce Connector Implementation Guide (PDF)](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/pardot_sf_connector_setup_implementation_guide.pdf) for help.
    - If your business unit was created after February 12, 2019, see [Salesforce Connector v2 Implementation Guide (PDF)](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/pardot_sf_connector_v2_setup.pdf) for help.
    - If you manage multiple business units, see [Multiple Business Units Implementation Guide (PDF)](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/pardot_pbus_implementation_guide.pdf) for help.

## User Access

To access the Account Engagement Lightning App, users must have a Salesforce or Identity license. Other licenses, such as Salesforce Platform and Salesforce Platform One, don’t provide the right access.

![A list of Salesforce license types with the license named Salesforce highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_salesforce_licenses.png)

Sales or Identity licensed users also need one of the following permission sets:

- Account Engagement User—Grants access to the app only. Doesn’t include full access to campaigns. Available for all Account Engagement editions purchased or upgraded after February 12, 2019.
- Sales Cloud User, Service Cloud User, or CRM User—Grants full Salesforce access, including the Account Engagement Lightning App. Available for all Account Engagement editions.