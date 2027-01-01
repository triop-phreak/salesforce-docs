---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b7d6747da9aec53a55fbb6c756c6e6fcddbe85653cc82d5f43790fc66386429
title: Rate Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-vision-language/einstein/guides/Additional-Resources/rate-limits.md
canonical_url: https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/rate-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61927908639c940af29ea7ea57ba4b669889ba3c695897cb7d5bbeb023dac853
products:
  - Salesforce Platform
---

# Rate Limits

You can call the Einstein Vision and Language APIs as often as you need to create datasets, add examples, and train models. However, there are limits to the number of prediction calls you can make.

Einstein Vision and Language provides two tiers of usage: free and paid. Each tier gives you a specific number of prediction calls. These limits apply only to predictions. A prediction is any POST call to these endpoints:

- `/language/intent`
- `/language/entities`
- `/language/sentiment`

A prediction call includes both predictions made from custom classifiers and predictions made from the pre-built classifiers.

- **Salesforce**—If you signed up for an account using Salesforce, contact your account executive to purchase predictions for Einstein Vision and Language. To add predictions to an existing account, you must provide the organization ID for your Einstein Vision and Language account. To get your Einstein Vision and Language organization ID, call the usage API. See [Get API Usage](https://developer.salesforce.com/docs/analytics/einstein-vision-language/references).

If you’re not sure what method you used to sign up or if you have any questions, post on the Einstein Platform [developer forum](https://developer.salesforce.com/forums?communityId=09aF00000004HMGIA2#!/feedtype=RECENT&dc=Predictive_Services&criteria=ALLQUESTIONS).

## Monitor Usage

There are two ways you can get your prediction usage information from the Einstein Vision and Language APIs.

- Response headers—headers that contain basic rate limit information are returned by a call to any of the prediction resources. These headers give you a way to monitor your prediction usage as prediction calls are made.
- The `/apiusage` resource—contains detailed information about your limits and prediction usage.

## Rate Limit Headers

Any time you make an API call to the prediction resources, rate limit information is returned in the header. The rate limit headers specify your prediction usage for the current calendar month only.

## Prediction Usage API

If you want to see detailed plan information, make an explicit call to the `/apiusage` resource. See [Get API Usage](https://developer.salesforce.com/docs/analytics/einstein-vision-language/references).
