---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54e58b75034d2beedbfff43112f0a7e58bd0a7c31eeb67a610e06d31efe4cd19
title: Prediction Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/responses/connect-responses-predictio.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-predictio.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a2c7e80da6dd62719ea73375a9a6b3d1bdc696bf37b01180e18c6a4fef8afad
products:
  - Industry Solutions
---

# Prediction Details

Output representation of the prediction details.

| Property Name          | Type                                     | Description                                                                                   | Filter Group and Version | Available Version |
| ---------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `historyRefPointScore` | Double                                   | Represents a reference point for a comparison between current and previous prediction scores. | Small, 55.0              | 55.0              |
| `insights`             | [Insight](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-insigh.md)[] | Represents insights for the prediction scores.                                                | Small, 55.0              | 55.0              |
| `missingColumns`       | String[]                                 | A list of missing columns for the predict result.                                             | Small, 55.0              | 55.0              |
| `outOfBoundsColumns`   | [Column](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-colum.md)[]   | A list of out of bounds columns for the predict result.                                       | Small, 55.0              | 55.0              |
| `score`                | Double                                   | The score predicted by the use case model.                                                    | Small, 55.0              | 55.0              |
