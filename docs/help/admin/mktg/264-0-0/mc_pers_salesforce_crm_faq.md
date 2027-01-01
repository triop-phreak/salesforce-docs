---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0bc8d3dc719f6c91c02b009131921fd4a4dd09311ea63f1aef86f4dceb9fd82
title: FAQs for Personalization Integration with Salesforce CRM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_crm_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_crm_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 715c21ec5e03d76e8fb949cc9e7c802ed7cbdf922ad620d5a9cbfaff5c570100
description: Answers to common questions about the integration between Marketing Cloud Personalization and Salesforce CRM.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# FAQs for Personalization Integration with Salesforce CRM

Answers to common questions about the integration between Marketing Cloud Personalization and Salesforce CRM.

## How many API calls does Marketing Cloud Personalization use to share data with Salesforce CRM?

Personalization shares data using the Data Loader and bulk API calls. For more information, see “Bulk API Calls During Data Sharing” in [About Integrating Personalization with Salesforce CRM](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_crm_about.htm&release=264.0.0&type=5 "Learn about sharing data between Marketing Cloud personalization and Salesforce CRM.").

## What should I do if I make a change to OAuth security settings in Salesforce CRM?

Changes to any Salesforce security settings–at the OAuth App, the Salesforce User, or the Field security level–can disrupt the integration. If the integration is not working as expected after changing security settings, then you must reconfigure the integration and test your changes.

## What are the minimum security requirements for the integration?

The integration has minimum security requirements for Salesforce users, OAuth, and fields. For more information, see “Minimum Security Requirements for Integration” in [Prerequisites and Considerations for Salesforce CRM Integration](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_crm_prereqs.htm&release=264.0.0&type=5 "Before integrating Marketing Cloud Personalization with Salesforce CRM, review these requirements and considerations.").

## How does Personalization match contacts, accounts, and leads?

Personalization matches contacts, accounts, and leads according to the criteria described in [Plan Data Sharing Between Personalization and Salesforce CRM](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_crm_data_synchronization.htm&release=264.0.0&type=5 "Before initializing data sharing, decide what data you want to exchange between Salesforce CRM and Personalization and how you want to match data for merging. After initialization, Marketing Cloud Personalization shares data with Salesforce CRM on a nightly basis. Contacts and accounts are shared automatically, but leads sharing is optional.").

## I’m sharing data between Marketing Cloud Personalization and Salesforce CRM. Why are Data 360 credits being consumed?

Sending or synchronizing data with Data 360 can result in unexpected costs in Data 360 credits. Because configured users are synchronized nightly, we urge caution when using the MCP-CRM connector.

#### See Also

- [About Integrating Personalization with Salesforce CRM](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_crm_about.htm&release=264.0.0&type=5 "Learn about sharing data between Marketing Cloud personalization and Salesforce CRM.")