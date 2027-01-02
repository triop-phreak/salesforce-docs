---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a218ea2bcf197a8aa8c024857b5aadcffe91870f8a1c88e3e2dcbbf010f6eddb
title: Considerations for the Testing API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/testing-api/testing-api-considerations.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c3c1d971392373f7b5030889e514d95248b47d5aa2dbe0bdf887e652c54cdae
products:
  - Agentforce
---
# Considerations for the Testing API

Review these considerations before you use Testing API.

## Einstein Requests Usage

As of Summer '26, the Testing API doesn't consume Einstein Requests or Flex Credits, so you can test your agents as often as you need. This applies to all test types, all agent types, agent actions that run during test execution, test creation, and result evaluation.

Data 360 queries that run during testing, whether from Testing Center or Testing API, still consume Data 360 credits. See [Generative AI Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&type=5).

## In-Progress Run Limit

You can have up to 10 `IN-PROGRESS` runs at any time.

## Maximum Test Cases in AiEvaluationDefinition

In an `AiEvaluationDefinition` component in Metadata API, the maximum number of test cases is 1,000.

## Test Results May Change When Rerun

Because of continuous improvements to the testing service, sometimes test results may change.
