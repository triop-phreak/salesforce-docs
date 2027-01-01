---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 541ed3b0053498d035dafa2e07211c06819991bad3e023b28194351a6bf0e71b
title: Improve Dynamic Q&A Performance with Persisted Questions and Answers for Authenticated Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_improve_dynamic_q_a_performance_with_persisted_questions_and_answers_for_authenticated_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_improve_dynamic_q_a_performance_with_persisted_questions_and_answers_for_authenticated_users.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e54b7dcc7b460b6e9500203cb2f6d36a85d30f285e1f5717f5d4e919cea58d92
description: Dynamic Q&A now loads faster and reduces Large Language Model (LLM) calls by persisting generated questions and answers for authenticated users. Previously, Dynamic Q&A regenerated a new set of questions each time an authenticated user viewed an article. The feature now stores the generated questions, which improves performance and gives users quicker access to relevant answers.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Improve Dynamic Q&A Performance with Persisted Questions and Answers for Authenticated Users

Dynamic Q&A now loads faster and reduces Large Language Model (LLM) calls by persisting generated questions and answers for authenticated users. Previously, Dynamic Q&A regenerated a new set of questions each time an authenticated user viewed an article. The feature now stores the generated questions, which improves performance and gives users quicker access to relevant answers.

**Where:** This change applies to Aura or LWR sites accessed through Lightning Experience and Salesforce Classic in Enterprise, Professional, Unlimited, and Developer editions.

**Who:** Available to authenticated Experience Cloud users with Customer Community or Customer Community Plus licenses. Also available to internal users with a Knowledge license when accessing knowledge-related features. Experience Cloud site builders need permissions to add and configure the Dynamic Q&A component in Experience Builder.

**Why:** In the previous release, Dynamic Q&A persisted questions and answers only for guest users. Authenticated users received newly generated questions on every request, which required repeated calls to the large language model and increased latency. With this enhancement, Dynamic Q&A now persists generated questions for authenticated users as well, which reduces repeated processing, lowers overall Large Language Model (LLM) usage, and delivers faster article-level answers.

**How:** Dynamic Q&A now stores the generated set of questions and answers for authenticated users. When a user returns to the same article, the component shows the persisted questions instead of generating new ones. This reduces load times and avoids repeated calls to the Large Language Model (LLM). Component behavior and configuration in Experience Builder remain unchanged.