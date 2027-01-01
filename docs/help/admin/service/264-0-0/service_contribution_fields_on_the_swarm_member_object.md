---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47bf9a14eea2b73f0b166b85d37713c5b636d192cdad110b9bdae30b44c2c70a
title: Contribution Fields on the Swarm Member Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_contribution_fields_on_the_swarm_member_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_contribution_fields_on_the_swarm_member_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f8cb9ed6f2d9e4da3f536ff9ba1bea1d51bd0c001932813013508f0be3965bf
description: Contribution Analysis adds fields to the Swarm Member object. Different entities populate these fields. The field labels in the object and user interface can differ.
products:
  - Service Cloud
release: "264"
---
# Contribution Fields on the Swarm Member Object

Contribution Analysis adds fields to the Swarm Member object. Different entities populate these fields. The field labels in the object and user interface can differ.

Review this table to learn about the Swarm Member object fields and which entity sets each field’s value.

   
| Object Field | UI Field | Description | Who sets it |
| --- | --- | --- | --- |
| AI Rationale | Rationale | The AI-generated, one-sentence explanation for the suggested tier. | Contribution Analysis (users can't edit it) |
| AI-Selected Tier | AI Suggested Tier | The contribution tier suggested by AI. | Contribution Analysis (users can't edit it) |
| Confirmed Tier | Confirmed Tier | The tier confirmed by a reviewer. | Reviewer |
| Confirmation Note | Reviewer Note | The reviewer's explanation, which is required when Confirmed Tier is different from AI Suggested Tier. | Reviewer |
| Confirmed By | Confirmed By | The user who last set Confirmed Tier. | Salesforce (when Confirmed Tier is saved) |
| Confirmed Date Time | Confirmed Date | The date and time Confirmed Tier was last set. | Salesforce (when Confirmed Tier is saved) |