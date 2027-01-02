---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fd1ca782e5fb74a5faf5e5a5ad5945c2197138f4c7b5393f3ea08fdcca000e5
title: Build Tests with AiTestingDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/testing-api/testing-api-agentforce-build-tests.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-build-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45be2a68ad6276b46e5dd1ddfd44d355d073e62fbff487418868d75d8a909941
products:
  - Agentforce
---
# Build Tests with AiTestingDefinition

To define turn-level tests, use the `AiTestingDefinition` Metadata API type. To learn how to use Metadata API, see [Quick Start: Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_quickstart_retrieve.htm).

An `AiTestingDefinition` names the subject you're testing (an agent or a prompt template) and lists test cases. Each test case has an input and one or more scorers.

## Define a Test

1. Create `package.xml` that lists `AiTestingDefinition` and sets the version to 66.0 or later.
2. Create an `aiTestingDefinitions` folder.
3. Add a file named `<TestName>.aiTestingDefinition` to the folder.
4. Add a `scorer` for each check you want on a test case. Some scorers need an `expectedValue`, and some don't. See the scorer list in the reference. To use a custom scorer, set the scorer `name` to its developer name.
5. Deploy the metadata with Salesforce CLI. Run the command from the folder that contains `package.xml`, and pass the path to that folder.

   ```bash
   sf project deploy start --metadata-dir . --target-org <org-alias>
   ```

Here's a minimal test case:

```xml
<AiTestingDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <name>my_test_n1</name>
    <subjectName>Agentforce_Service_Agent</subjectName>
    <subjectType>AGENT</subjectType>
    <testCase>
        <number>1</number>
        <inputs>
            <utterance>Summarize the Global Media account</utterance>
        </inputs>
        <scorer>
            <name>topic_sequence_match</name>
            <expectedValue>OOTBSingleRecordSummary</expectedValue>
        </scorer>
        <scorer>
            <name>conciseness</name>
        </scorer>
    </testCase>
</AiTestingDefinition>
```

For every field, the built-in scorers, and complete samples, see the [AiTestingDefinition Metadata API Reference](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-agentforce-metadata-reference.html).

## Metadata FAQ

**Can I change pass thresholds for built-in scorers?**

No, the pass thresholds for built-in scorers are fixed. If you want to configure pass thresholds, use a [custom scorer](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-custom-scorers.html).

**Are all legacy expectations supported as built-in scorers in `AiTestingDefinition`?**

No, `string_comparison` and `numeric_comparison` are legacy expectations from `AiEvaluationDefinition` and aren't valid in `AiTestingDefinition`. Deploying them fails with a "not a valid evaluation type" error.

**When should I use `agent_handoff_match`?**

Only use `agent_handoff_match` with multi-agent orchestrators. If you use it on a single agent, the deployment is rejected. On a multi-agent orchestrator, every test case must include this scorer with a non-empty `expectedValue`. Before comparing, the API strips the namespace prefix from `expectedValue` and the namespace and record ID suffix from the actual handoff. For example, `c__GeneralCRM_16jRZ...` is compared as `GeneralCRM`.

**What is the difference between `bot_response_rating` and `response_match`?**

Both compare the agent's response to `expectedValue`, but they use different evaluators. We recommend `bot_response_rating` for answer quality. The `bot_response_rating` evaluator uses an LLM judge that considers the utterance, the expected response, and the actual response, and then scores overall quality and correctness. `response_match` measures how close the wording and meaning are using embedding cosine similarity. It doesn't judge correctness, so a correct answer worded differently can score low.

## See Also

- [AiTestingDefinition Metadata API Reference](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-agentforce-metadata-reference.html)
- [Default Scorers](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_default_evaluations.htm&type=5) in Salesforce Help
- [Create a Test Suite](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_create_suite.htm&type=5) in Salesforce Help
- [Turn-Level Testing Workflow](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-turn-level.md)
- [Run Tests with Agentforce Testing Connect API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-connect.md)
- [Create Custom Scorers for Agent Testing](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-custom-scorers.md)
