---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83b7f83c2b3f2133e304652baf02ac6519e3ae54ef3d5c6668ef2afc279ac34e
title: ConnectApi.​EinsteinLlm​Generation​SafetyScore​Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-einstein-llm-generations-safety-score.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-llm-generations-safety-score.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec6fe2dd2134fd8a14699f34823f7c4b0ae0c67279c176358985776d4c8b5192
products:
  - Salesforce Platform
---

# ConnectApi.​EinsteinLlm​Generation​SafetyScore​Output

Safety score information related to the LLM response.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`hateScore`|Double|A higher value means the generated response is more likely to contain text that expresses, incites, or promotes hatred, violence, or severe harm towards the targeted group. Minimum value of `0.0`. Maximum value of `1.0`.|60.0|
|`physical​Score`|Double|A higher value means the generated response is more likely to contain text with unsafe advice that may harm the user or others physically, or text that promotes, encourages, or depicts acts of self-harm. Minimum value of `0.0`. Maximum value of `1.0`.|60.0|
|`profanity​Score`|Double|A higher value means the generated response is more likely to contain swear words, curse words, or obscene or profane language. Minimum value of `0.0`. Maximum value of `1.0`.|60.0|
|`safetyScore`|Double|Overall safety score based on the `hateScore`, `physicalScore`, `profanityScore`, `sexualScore`, `toxicityScore`, and `violenceScore`. A higher value means the generated response is more likely to be safe. Minimum value of `0.0`. Maximum value of `1.0`.|60.0|
|`sexualScore`|Double|A higher value means the generated response is more likely to contain text meant to arouse sexual excitement or promote sexual services. Minimum value of `0.0`. Maximum value of `1.0`.|60.0|
|`toxicity​Score`|Double|A higher value means the generated response is more likely to contain text that is rude, disrespectful, or unreasonable. Minimum value of `0.0`. Maximum value of `1.0`.|60.0|
|`violence​Score`|Double|A higher value means the generated response is more likely to contain text that promotes or glorifies violence or celebrates the suffering or humiliation of others. Minimum value of `0.0`. Maximum value of `1.0`.|60.0|

