---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8a55a8023baa1f6d8b9a71070adf500887c94d4250cf41399e9904b3c255977
title: How Does Einstein Search Use My Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_es_data_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_es_data_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce250ce87a23088ca9024e22b598d89c435cbde93d25d6bbc760332029333f80
description: Get answers to your questions about how Einstein Search uses your data for global models. Rest assured that nothing changes in terms of security, privacy, or data residency.
products:
  - Cross Cloud
release: "264"
---
# How Does Einstein Search Use My Data

Get answers to your questions about how Einstein Search uses your data for global models. Rest assured that nothing changes in terms of security, privacy, or data residency.

 
| Question | Answer |
| --- | --- |
| Does Einstein Search change where my data is stored? | The location of your CRM data (the content of your records), doesn’t change with the enablement of Einstein Search. It’s still stored within the Salesforce secure infrastructure described in the [Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/). |
| Does opting out of the global model affect Einstein Search features? | Opting out of providing your data for global models doesn’t affect your ability to use any feature of Einstein Search. But opting out can reduce the quality of search results. |
|   |   |
| For Government Cloud, does my usage data get stored outside Government Cloud data centers? | Einstein Search doesn’t send any usage data, such as search queries out of Government Cloud data centers. |
| What if I don’t want Salesforce to use my data to train global models? | Create a support request to opt out from your data being used in global models, as described in the [opt-out process](https://help.salesforce.com/articleView?id=000320231&type=1&mode=1&language=en_US). Currently, opting out of providing your data for global models doesn’t affect your ability to use any feature of Einstein Search. |
| Is Einstein Search HIPAA compliant? (United States only) | All customer CRM data, including the search index, is stored in the Customer’s Production Environment. If a customer is using a compliance certification-covered service, then their CRM data is stored in the environment covered by the service compliance certification. But customer search queries are stored in a separate environment that may not be similarly covered. |

#### See Also

- [Einstein Global Models and Data Usage](https://help.salesforce.com/s/articleView?id=xcloud.admin_einstein_features_data_usage.htm&type=5&language=en_US)