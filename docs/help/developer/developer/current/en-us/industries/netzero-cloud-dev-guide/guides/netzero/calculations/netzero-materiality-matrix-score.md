---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 616c07d1b44ba19aeb4242530dceb1063d2ec6d724204c556f44a3803cfff41f
title: Materiality Matrix Score
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-materiality-matrix-score.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-materiality-matrix-score.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbdd05db7cd1a1380808f15f603bbc343fe7f10102f445abbf6f0dd6693bb99a
products:
  - Net Zero
---

# Materiality Matrix Score

The Materiality Matrix Score object captures the inward (financial) and outward (impact) materiality score for a materiality topic.

Here are the calculated fields:

-   **Inward Impact Score (InwardImpactScore)**

    **Input Fields**

    -   Materiality Matrix Score (MaterialityMatrixScore)

        Materiality Assessment Topic (MaterialityAsmtTopicId)

    -   Survey Question Response (SurveyQuestionResponse)

        Response ID (ResponseId)

        Response Value (ResponseValue)

    -   Materiality Topic (MaterialityTopic)

        Name (Name)

    -   Materiality Topic Question (MaterialityTopicQstn)

        Impact Type (ImpactType)

        Materiality Topic (MaterialityTopicId)

    -   Materiality Stakeholder (MaterialityStakeholder)

        Weighting Percent (WeightingPercent)

    -   Materiality Stakeholder Category (MaterialityStkhldrCatg)

        Materiality Assessment (MaterialityAssessmentId)

        Weighting Percent (WeightingPercent)

    **Calculations**

    MaterialityMatrixScore.Inward Impact Score = Sum (For each stakeholder filling out a materiality assessment (SurveyQuestionResponse.ResponseValue (where MaterialityTopicQuestion.Materiality Topic = MaterialityMatrixScore.Materiality Assessment Topic and MaterialityTopicQstn.Impact Type = “Outward”) × MaterialityStakeholder.Weighting Percent × MaterialityStkhldrCatg.Weighting Percent))

-   **Outward Impact Score (OutwardImpactScore)**

    **Input Fields**

    -   Materiality Matrix Score (MaterialityMatrixScore)

        Materiality Assessment Topic (MaterialityAsmtTopicId)

    -   Survey Question Response (SurveyQuestionResponse)

        Response ID (ResponseId)

        Response Value (ResponseValue)

    -   Materiality Topic (MaterialityTopic)

        Name (Name)

    -   Materiality Topic Question (MaterialityTopicQstn)

        Impact Type (ImpactType)

        Materiality Topic (MaterialityTopicId)

    -   Materiality Stakeholder (MaterialityStakeholder)

        Weighting Percent (WeightingPercent)

    -   Materiality Stakeholder Category (MaterialityStkhldrCatg)

        Materiality Assessment (MaterialityAssessmentId)

        Weighting Percent (WeightingPercent)

    **Calculations**

    MaterialityMatrixScore.Outward Impact Score = Sum (For each stakeholder filling out a materiality assessment (SurveyQuestionResponse.ResponseValue (where MaterialityTopicQuestion.Materiality Topic = MaterialityMatrixScore.Materiality Assessment Topic and MaterialityTopicQstn.Impact Type = “Outward”) × MaterialityStakeholder.Weighting Percent × MaterialityStkhldrCatg.Weighting Percent))


