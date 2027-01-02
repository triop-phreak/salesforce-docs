---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 092c8b450ff27b4d7cbacb0186c306b470eb4735886cecade5590706a499df18
title: MLModelMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-mlmodelmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mlmodelmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7e3f9036c4e0ef153b530171163778c020aed7f2c4bea1be99414684f3f44bd
products:
  - Salesforce Platform
---
# MLModelMetric

Represents a metric or statistic about the related model, such as accuracy, precision, or RSquared. Use a model’s metrics to learn about its performance and to compare it with other models.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Available with Einstein Prediction Builder and Einstein Recommendation Builder.

## Fields

### BasicMetricValue

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The value of a basic metric. A basic metric is a single number. For metrics that comprise a set of graph points, see `ComplexMetricValue` .

### ComplexMetricValue

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The X and Y values for a complex metric. A complex metric is a coordinate on a graph. For example, in classification models, you can use a line on a graph to create classification categories.

### DataSetType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of dataset.
- **Possible values:**
  - **Baseline** — Baseline
  - **HoldOut** — HoldOut
  - **Live** — Live
  - **Model** — Model
  - **Training** — Training

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the model training finished.

### GraphType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of graph.
- **Possible values:**
  - **ConfidencePlot** — ConfidencePlot
  - **ConfusionMatrixPerThreshold** — ConfusionMatrixPerThreshold
  - **DiscountedCumulativeGainsGraph** — DiscountedCumulativeGainsGraph
  - **HitRateGraph** — HitRateGraph
  - **KBasedRankingGraph** — KBasedRankingGraph
  - **LiftPlot** — LiftPlot
  - **MeanReciprocalRankGraph** — MeanReciprocalRankGraph
  - **MultiClassConfusionMatrixPerThreshold** — MultiClassConfusionMatrixPerThreshold
  - **MultiClassMisclassifications** — MultiClassMisclassifications
  - **NormalizedDiscountedCumulativeGainsGraph** — NormalizedDiscountedCumulativeGainsGraph
  - **PrecisionGraph** — PrecisionGraph
  - **RecallGraph** — RecallGraph
  - **RegressionErrorBands** — RegressionErrorBands

### MetricType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of metric.
- **Possible values:**
  - **Accuracy** — Accuracy
  - **AveragePrecision** — AveragePrecision
  - **BalancedAccuracy** — BalancedAccuracy
  - **DiscountedCumulativeGainAtK** — DiscountedCumulativeGainAtK
  - **ExpectedTopAbsoluteRank** — ExpectedTopAbsoluteRank
  - **ExpectedTopPercentileRank** — ExpectedTopPercentileRank
  - **F1Score** — F1Score
  - **FMeasure** — FMeasure
  - **HitRateAtK** — HitRateAtK
  - **LiftBucket** — LiftBucket
  - **MeanAbsoluteError** — MeanAbsoluteError
  - **MeanAbsoluteRank** — MeanAbsoluteRank
  - **MeanAveragePrecisionAtK** — MeanAveragePrecisionAtK
  - **MeanPercentileRank** — MeanPercentileRank
  - **MeanReciprocalRank** — MeanReciprocalRank
  - **MeanReciprocalRankAtK** — MeanReciprocalRankAtK
  - **MeanTopReciprocalRank** — MeanTopReciprocalRank
  - **NormalizedDiscountedCumulativeGainsAtK** — NormalizedDiscountedCumulativeGainsAtK
  - **Precision** — Precision
  - **PrecisionAtK** — PrecisionAtK
  - **RSquared** — RSquared
  - **Recall** — Recall
  - **RecallAtK** — RecallAtK
  - **RootMeanSquaredError** — RootMeanSquaredError
  - **auPR** — auPR
  - **auROC** — auROC

### ModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the related MLModel.

This field is a polymorphic relationship field.
- **Relationship name:** Model
- **Relationship type:** polymorphic
- **Refers to:** EinsteinDiscoveryModel, [MLModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mlmodel.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An automatically generated ID that uniquely identifies the metric.

### RowCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of rows.

### Span

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The time span for the metric.
- **Possible values:**
  - **Day** — Day
  - **Hour** — Hour
  - **Month** — Month
  - **SinceLastAction** — SinceLastAction
  - **Week** — Week

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the model training started.

