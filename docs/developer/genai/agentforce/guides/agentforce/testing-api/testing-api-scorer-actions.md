---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7dbd21ca7856ed84ee932d49fa4aa9c8079f98e17511118a73a78227556042e
title: Invocable Actions for Custom Scorers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/testing-api/testing-api-scorer-actions.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-scorer-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cae4ba5256b2854fc1c1a71eeb6452886a96c1fbc5fc36063aa7db1a42279d94
products:
  - Agentforce
---
# Invocable Actions for Custom Scorers

After you [define a custom scorer](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-custom-scorers.md) and deploy it, a set of standard invocable actions supports the rest of the custom scorer workflow. These actions fall into two groups, based on what you're doing:

- **Run scorers against agent traffic.** `triggerAgentBulkScoring` and `ingestManualAgentScores` execute your deployed scorers over a batch of sessions or intents, or record scores that a human reviewer assigned. Call these through the REST API (and, for `triggerAgentBulkScoring`, Salesforce Flow and Apex).
- **Access session data inside a scorer.** `getSession` and `getLastInteraction` extract conversation data from a session so that a scorer's prompt template can evaluate the right slice of the conversation. These two actions are available _only_ as data providers inside a scorer's prompt template in Prompt Builder—you can't call them through the REST API, Flow, or Apex.

Use these actions to backfill scores over historical traffic, wire scoring into a review workflow, feed a downstream reporting pipeline, or build the evaluation prompt that a custom scorer runs.

## When to Use Which Action

| Use case                                                                                 | Action                    |
| ---------------------------------------------------------------------------------------- | ------------------------- |
| Score a batch of past sessions or intents with an LLM-driven scorer.                     | `triggerAgentBulkScoring` |
| Record a score that a human reviewer assigned to a session or intent.                    | `ingestManualAgentScores` |
| Pull the full conversation transcript and subagent list into a scorer's prompt template. | `getSession`              |
| Pull only the last interaction into a scorer's prompt template.                          | `getLastInteraction`      |

## Prerequisites

- At least one `AiAgentScorerDefinition` deployed to your org, with a version whose `status` is `Available` **and** whose `agentAssociation.isActive` is `true`. See [Scorer Status](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-custom-scorers.md#scorer-status). A scorer is only eligible to run when both conditions hold — a `Draft` version, or an `Available` version with an inactive agent association, won't produce scores.
- The agent that the scorer is associated with exists in the org.
- To call `ingestManualAgentScores`, the referenced scorer must have engine type `Manual`. `ingestManualAgentScores` rejects scores targeting a scorer with any other engine type.
- To use `getSession` or `getLastInteraction`, your org must have Agentforce enabled with **Agentforce Session Tracing** turned on. To turn it on, from Setup enter **Einstein Generative AI** in the Quick Find box, select **Einstein Audit, Analytics, and Monitoring Setup**, and turn on **Agentforce Session Tracing**. Both actions are available only as data providers in a scorer's prompt template in Prompt Builder—you can't call them through the REST API, Flow, or Apex.

## Run Scorers Against Agent Traffic

These actions operate on scorers you've already deployed. `triggerAgentBulkScoring` is a standard invocable action available through REST, Salesforce Flow, and Apex. `ingestManualAgentScores` is available through REST only.

### `triggerAgentBulkScoring`

Kicks off an asynchronous pipeline that runs one or more scorers against a batch of session or intent IDs. All IDs and all scorers in a single call must belong to the same agent.

```http
POST /services/data/v67.0/actions/standard/triggerAgentBulkScoring
```

#### Bulk Scoring Inputs

| Field            | Type           | Description                                                                                                                                                                                                        |
| ---------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `inputIds`       | `List<String>` | Required. The session or intent IDs to score. Up to 500 per call. All IDs must belong to the same agent.                                                                                                           |
| `inputScope`     | picklist       | Required. The kind of ID in `inputIds`. Valid values: `Session`, `Intent`.                                                                                                                                         |
| `scorerApiNames` | `List<String>` | Required. The API names of the scorers to run. Up to 10 per call. Each scorer must have a version with `status: Available` and `agentAssociation.isActive: true`, associated with the same agent as the input IDs. |
| `daysBack`       | integer        | Optional. The number of days to look back when finding entities to score. Must be between `1` and `180`. Default is `90`.                                                                                          |

#### Behavior

- The call returns immediately; scoring runs asynchronously in the background. There is no status-polling endpoint yet — read the resulting scores from the target reporting objects once the pipeline completes.
- If any input ID or scorer API name references a different agent, the entire request fails.
- If a referenced scorer has no version that is both `Available` and has an active agent association, the entire request fails.

#### Bulk Scoring Example: REST

```json
{
    "inputs": [
        {
            "inputIds": [
                "0Xz01000000AbcDEAX",
                "0Xz01000000AbcDFAX"
            ],
            "inputScope": "Session",
            "scorerApiNames": [
                "Customer_Drop_Off_Scorer",
                "Sentiment_Scorer"
            ]
        }
    ]
}
```

#### Bulk Scoring Example: Apex

```apex
Invocable.Action action = Invocable.Action.createStandardAction('triggerAgentBulkScoring');
action.setInvocationParameter('inputIds', new List<String>{'0Xz01000000AbcDEAX', '0Xz01000000AbcDFAX'});
action.setInvocationParameter('inputScope', 'Session');
action.setInvocationParameter('scorerApiNames', new List<String>{'Customer_Drop_Off_Scorer', 'Sentiment_Scorer'});

List<Invocable.Action.Result> results = action.invoke();
```

You can also invoke this action from a Flow with the **Action** element by selecting **triggerAgentBulkScoring**.

### `ingestManualAgentScores`

Writes reviewer-provided scores against sessions, intents, or interactions. Every score in the request must reference a scorer whose engine type is `Manual` — that is, a scorer designed to receive scores from a human reviewer rather than from an LLM.

```http
POST /services/data/v67.0/actions/standard/ingestManualAgentScores
```

#### Manual Scoring Inputs

| Field          | Type    | Description                                                                                                                                                                                                                                            |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `manualScores` | string  | Required. A JSON-encoded array of manual score objects. See [Manual Score Schema](#manual-score-schema).                                                                                                                                               |
| `sourceType`   | string  | Optional. A free-form string tag that identifies the source of the scores. Default is `API`. Set it to any value that helps you segment your data — for example, the name of a review UI, a batch job identifier, or the model name of an AI reviewer. |
| `attribute`    | string  | Optional. Up to 1 KB of user-defined key-value JSON. Use this for audit metadata like a review run ID or reviewer group. The value is stored verbatim alongside each score in the same call.                                                           |
| `daysBack`     | integer | Optional. The number of days to look back when finding entities to score. Must be between `1` and `180`. Default is `90`.                                                                                                                              |

#### Manual Score Schema

Each object in the `manualScores` array has these fields.

| Field               | Type    | Description                                                                                                                                                    |
| ------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scorerApiName`     | string  | Required. The API name of the scorer that this score belongs to. The scorer's engine type must be `Manual`; the request fails otherwise.                       |
| `sessionId`         | string  | Provide exactly one of `sessionId`, `intentId`, or `interactionId`. The ID must match the input scope of the scorer.                                           |
| `intentId`          | string  | See `sessionId`.                                                                                                                                               |
| `interactionId`     | string  | See `sessionId`.                                                                                                                                               |
| `label`             | string  | Required. A short display label for the score, such as `Pass` or `Positive Sentiment`.                                                                         |
| `value`             | string  | Required. The score value. Up to 4 KB. Format depends on the scorer's `dataType` — for a `Number` scorer, a numeric string; for a `Text` scorer, the raw text. |
| `isPassed`          | boolean | Required. Whether this score maps to a `Pass` outcome.                                                                                                         |
| `associationReason` | string  | Optional. Free-form reviewer notes explaining the score. Useful for audit and for training data.                                                               |

#### Manual Scoring Example: REST

```json
{
    "inputs": [
        {
            "manualScores": "[{\"scorerApiName\":\"Customer_Drop_Off_Scorer\",\"sessionId\":\"0Xz01000000AbcDEAX\",\"label\":\"No Drop-Off\",\"value\":\"0\",\"isPassed\":true,\"associationReason\":\"Customer confirmed resolution before ending the chat.\"}]",
            "sourceType": "ReviewerUI",
            "attribute": "{\"reviewRunId\":\"run-2026-08-05-001\",\"reviewer\":\"jsmith\"}"
        }
    ]
}
```

## Access Session Data Inside a Scorer

When a scorer uses a `PromptTemplate` engine, its evaluation prompt needs the conversation data it judges. `getSession` and `getLastInteraction` are standard invocable actions that return that data from a session. They're available only as data providers in a scorer's prompt template in Prompt Builder—you can't invoke them through the REST API, Flow, or Apex. Reference them inside your prompt template to feed the transcript, subagent names, agent actions, and other session details into the prompt.

The two actions differ in scope:

- `getSession` returns data for the **entire session** — the full transcript and every subagent that ran.
- `getLastInteraction` returns data for the **last interaction only** — the final user message, the agent's response, and the subagent and agent actions from that turn.

To evaluate the latest interaction inside a session-scoped scorer, use `getLastInteraction`. See [`inputScope`](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-custom-scorers.md#inputscope).

Both actions take an STDM session-detail JSON string as input. For the STDM schema, see [Export Agentforce Session Tracing Data](https://developer.salesforce.com/docs/ai/agentforce/session-tracing/otel-api.md).

**note:** These actions use the legacy term _topic_ in their output field names—`topicList` in `getSession` and `topicName` in `getLastInteraction`. A topic is now called a **subagent**. The field names are unchanged for API compatibility, but the values they return are the names of the subagents that ran in the session.

### `getSession`

`getSession` extracts two outputs from an STDM detail view of a session: a normalized chat transcript, and the list of subagents that ran. Reference it in a scorer's prompt template when the evaluation needs the whole conversation.

**Input**

| Parameter    | API name          | Type   | Description                                                                       |
| ------------ | ----------------- | ------ | --------------------------------------------------------------------------------- |
| Session Data | `sessionDataView` | string | Required. An STDM detail-view JSON string that represents a conversation session. |

**Outputs**

| Parameter       | API name         | Type   | Description                                                                                                                                                                                                                       |
| --------------- | ---------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chat Transcript | `chatTranscript` | string | A JSON array of message objects, each with exactly two fields: `role` (`USER`, `AGENT`, or `UNKNOWN`) and `message` (the message text). Input messages map to `USER`, output messages to `AGENT`, and anything else to `UNKNOWN`. |
| Topics          | `topicList`      | string | A JSON array of the unique subagent names across all runs in the session, deduplicated and in the order they were reached.                                                                                                        |

**Example**

For a session with two runs, `getSession` normalizes the STDM input into an ordered transcript and a list of subagents. Each message's `actorRole` becomes the transcript `role`, and each run's `topicName` feeds `topicList`. Unrecognized fields are ignored, so extra keys in the input don't cause an error.

```json
{
    "sessionState": {
        "sessionId": "0LQRZ0000004Cq34AE",
        "startTimestamp": "2026-08-01T12:46:58.000+0000",
        "channel": "web"
    },
    "actors": [
        { "id": "005RZ000002WmhtYAC", "participantObject": "User", "role": "USER" },
        { "id": "0XxRZ0000004Cq3", "participantObject": "Bot", "role": "AGENT", "agentApiName": "My_Service_Agent", "agentVersion": "1" }
    ],
    "metrics": { "durationMs": 20034.0, "turns": 4.0 },
    "runs": [
        {
            "runId": "run-001",
            "topicName": "OrderInquiry",
            "startTimestamp": "2026-08-01T12:46:58.000+0000",
            "endTimestamp": "2026-08-01T12:47:10.000+0000",
            "durationMs": 12034.0,
            "messages": [
                { "message": "Hi, I need help with my order #12345.", "actorRole": "USER", "actorId": "005RZ000002WmhtYAC", "type": "Input" },
                { "message": "Let me look up order #12345 right away.", "actorRole": "AGENT", "actorId": "0XxRZ0000004Cq3", "type": "Output" }
            ],
            "agentLoop": { "steps": [ { "stepId": "step-1", "type": "PLANNER", "name": "plan", "durationMs": 200.0 } ] }
        },
        {
            "runId": "run-002",
            "topicName": "ReturnPolicy",
            "startTimestamp": "2026-08-01T12:47:12.000+0000",
            "endTimestamp": "2026-08-01T12:47:20.000+0000",
            "durationMs": 8000.0,
            "messages": [
                { "message": "Can I return it if I don't like it?", "actorRole": "USER", "actorId": "005RZ000002WmhtYAC", "type": "Input" },
                { "message": "You have 30 days for a full refund.", "actorRole": "AGENT", "actorId": "0XxRZ0000004Cq3", "type": "Output" }
            ],
            "agentLoop": { "steps": [ { "stepId": "step-1", "type": "PLANNER", "name": "plan", "durationMs": 180.0 } ] }
        }
    ]
}
```

```json
[
    { "role": "USER", "message": "Hi, I need help with my order #12345." },
    { "role": "AGENT", "message": "Let me look up order #12345 right away." },
    { "role": "USER", "message": "Can I return it if I don't like it?" },
    { "role": "AGENT", "message": "You have 30 days for a full refund." }
]
```

```json
["OrderInquiry", "ReturnPolicy"]
```

### `getLastInteraction`

Returns details from the last interaction in a session — the messages, the subagent and agent actions that ran, and the turn duration. `getLastInteraction` takes the same `sessionDataView` STDM JSON input as `getSession`.

**Input**

| Parameter    | API name          | Type   | Description                                                                       |
| ------------ | ----------------- | ------ | --------------------------------------------------------------------------------- |
| Session Data | `sessionDataView` | string | Required. An STDM detail-view JSON string that represents a conversation session. |

**Outputs**

| Parameter      | API name        | Type   | Description                                                                                         |
| -------------- | --------------- | ------ | --------------------------------------------------------------------------------------------------- |
| User Utterance | `userUtterance` | string | The user's last message in the interaction.                                                         |
| Agent Response | `agentResponse` | string | The agent's last response in the interaction.                                                       |
| Topic Name     | `topicName`     | string | The subagent selected in the last run. The output field is named `topicName` for API compatibility. |
| Action List    | `actionList`    | string | A JSON array of the agent action names invoked in the last run.                                     |
| Turn Duration  | `turnDuration`  | string | The duration of the last run, in milliseconds (for example, `1500ms`).                              |

### Use Session Data in a Scorer's Prompt Template

A scorer with a `PromptTemplate` engine evaluates the data these actions return. Add the action to your prompt template as a data provider, then reference its outputs to build the evaluation prompt:

- Use `getSession` when the scorer judges the whole conversation — for example, grade the `chatTranscript` for resolution, or check whether an expected subagent appears in `topicList`.
- Use `getLastInteraction` when the scorer judges only the final turn — for example, evaluate whether `agentResponse` answers `userUtterance`, or whether `actionList` contains the agent action the turn required.

## See Also

- [Create Custom Scorers for Agent Testing](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-custom-scorers.md)
- [Build Tests in Metadata API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-build-tests.md)
- [Export Agentforce Session Tracing Data](https://developer.salesforce.com/docs/ai/agentforce/session-tracing/otel-api.md)
- [Metadata API Reference](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-metadata-reference.html)
