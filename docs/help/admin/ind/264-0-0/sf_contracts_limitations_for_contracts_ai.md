---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eda9439854e6bfecb4cbbd7697b2ab2ae9419da38b45b6f1ec327f7545c34dfd
title: Limitations for Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_limitations_for_contracts_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_limitations_for_contracts_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5251b37b83fc9c7549c97777b4ad0aca0d49677b2f37f1f3c52e0feea26f6c36
description: Generative AI sometimes produces clauses resembling user queries, encounters difficulties in detecting bias and irrelevant content, and lacks consistent adherence to standard clause formats.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Limitations for Contracts AI

Generative AI sometimes produces clauses resembling user queries, encounters difficulties in detecting bias and irrelevant content, and lacks consistent adherence to standard clause formats.

- Generative AI sometimes drafts clauses that only replicate the user queries or prompts used as input for generating the clause. It can result in inaccurate and redundant clause output generation. User input example: Provide a clause outlining the parties' responsibilities if there are product recalls.
- The generative AI clauses drafted directly from user queries or prompts don't conform to standard clause formats. However, when queries included prerequisites or explanatory context, the output quality improved. User input example: Give a non-solicitation clause for the agreement. The clause must define the scope of the non-solicitation, specifying the types of solicitation activities that are restricted. Determine the timeframe for which the non-solicitation clause will be in effect after the termination of the employment or business relationship. Justify the need for the non-solicitation clause to protect the company's legitimate business interests, trade secrets, or customer relationships.