---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0722e84da3b377186d83352084e57ac7812c55704bcddb81c180b2a27c1ec84
title: Entity Normalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-vision-language/einstein/guides/Detect-Entities-in-Text/entity-normalization.md
canonical_url: https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/entity-normalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61326e03b317238fcd3f1bef0e1bec49b141787f2775ecf428989257500b969e
products:
  - Salesforce Platform
---

# Entity Normalization

The Einstein NER (beta) model returns a prediction with normalized values for all entities except for LOCATION, ORGANIZATION, and PERSON.

What does it mean that the model normalizes certain types of entities? It means that when you send text in for prediction and the model identifies an entity that supports normalization, the API returns the actual value for the entity and other information.

For example, if today is March 21, 2020, and your text contains the word yesterday, the model returns a normalized value of `2020-03-20 00:00:00`.

Here are some examples of how various date, time, and percent values returned in the prediction are normalized. We also provide limited support for compound fields (address information only), as the final example in this table shows.

| Token                                                       | Normalized value                                                                                                                                                                           |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| early January, 1993                                         | 1993-01-01T00:00:00.000-08:00                                                                                                                                                              |
| 3 days from now                                             | 2020-08-17T08:00:00.000-07:00                                                                                                                                                              |
| 3 weeks ago                                                 | 2020-07-24T00:00:00.000-07:00                                                                                                                                                              |
| twenty five minutes ago                                     | 2020-08-14T08:29:43.426-07:00                                                                                                                                                              |
| on Thursday                                                 | 2020-08-20T00:00:00.000-07:00                                                                                                                                                              |
| 22%                                                         | 0.22                                                                                                                                                                                       |
| 123 Main Street, Suite 54, San Francisco, CA, 94101, U.S.A. | {"Street":"123 Main Street Suite 54","City":"San Francisco","State":"CA","ZipCode":"94101","Country":"U.S.A"} <br><br> **Note** Empty fields are excluded from the compound JSON response. |

See the [Entity Reference](https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/entity-reference.md) for more information about the normalized data for each entity.
