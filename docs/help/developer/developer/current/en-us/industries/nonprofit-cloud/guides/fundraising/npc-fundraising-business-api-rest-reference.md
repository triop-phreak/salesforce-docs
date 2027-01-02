---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bb5960e9ddaf780c80682e6ba713cc8d97ec2eaad7705f75c66a7742d2a4fd6
title: Fundraising Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/npc-fundraising-business-api-rest-reference.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-business-api-rest-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f021ff976a61348e552b28300a1cd70c1c97dacf685c558c9e884d6b8c4b52a
products:
  - Nonprofit
---

# Fundraising Business APIs

You can access Salesforce Fundraising APIs using REST endpoints. These REST APIs follow similar conventions as Connect REST APIs.

To use the Fundraising Business Process APIs:

- [Enable Fundraising](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_enable_fundraising.htm&type=5) in your org.
- Enable donor matching method. See [Configure Fundraising Settings](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_configure_fundraising_settings.htm&type=5). See the [FundraisingConfig](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_api_objects_fundraisingconfig.htm) object to know about the donor matching method details.
- Select a default gift designation. See [Gift Designation](https://help.salesforce.com/s/articleView?id=sfdo.npc_fr_manage_designations.htm&type=5).
- Configure the duplicate and matching rules for the Account and Contact objects, Or set Duplicate Matching in Settings to **No Matching**. See [Customize Duplicate Management](https://help.salesforce.com/s/articleView?id=sales.duplicate_prevention_map_of_tasks.htm&type=5).

The Fundraising Business Process APIs help teams create strong integrations using industry-standard tools. Use the Salesforce composite Fundraising BP API to send a single complex payload instead of making multiple calls using multiple APIs to various objects. Developer-friendly APIs don’t require a detailed and complete understanding of the NPC data model, greatly simplifying integrations. These APIs offer scalability and flexibility through features like automatic record matching, batch processing, bulk operations, and dynamic data mapping. Five robust endpoints are currently available to:

- Create bulk gift transactions with related donor and designations

- Create bulk gift commitments with related donor, schedule, and default designations

- Modify the future recurring schedule on a gift commitment

- Apply payment update metadata to gift transactions and future gift commitment installments

The Fundraising Business Process APIs are available as a standard Salesforce Connect API REST endpoint as well as through Apex.

To understand the architecture, authentication, rate limits, and how the requests and responses work, see [Connect REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm).

To use Business APIs on the Postman API platform, see the [Postman collection for Fundraising](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/folder/12721794-e20188c8-7bfc-475c-be7f-996a685a0cce?ctx=documentation).

- **[Resources](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-apis-resources.md)**

  Learn more about the available Fundraising API resources.

- **[Request Bodies](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-apis-requests.md)**

  Learn more about the available Fundraising API request bodies.

- **[Response Bodies](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-apis-responses.md)**

  Learn more about the available Fundraising API response bodies.
