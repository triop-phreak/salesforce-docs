---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 259a8c6c6a39517f65a735fb539a7d161d66b91aa57eef638e996a252ed0beb8
title: Random Split Format
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/random-split.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/random-split.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe4f0a16a932ca1aec24576d8f60588eaa070eef4eecc1de95745815d11ec494
products:
  - Marketing Cloud Engagement
---
# Random Split Format

The random split activity allows a marketer to create a multiple outcomes that contacts are randomly siphoned within a journey. This activity type can’t be used in a custom activity.

## Helpful Hints

- The percentages must add up to 100 and are represented as only positive integers greater than zero and less than 100.
- The outcome of this decision affects goal statistics.

## [](#journey-specification-format)Journey Specification Format

The activity must be formatted as specified below. The following JSON object is included in the `activities` array of a journey, as defined in the Journey Specification.

## Sample Request

```js
{
    "key":"Random-Split-1",
    "type":"randomSplit",
    "outcomes":[
        {
            "next":"send-sms",
            "arguments":{
                     "percentage":90
            }
        },
        {
            "next":null,
            "arguments":{
                     "percentage":10
            }
        }
    ]
}
```

## Sample Response

```js
{
    "id": "<object GUID>",
    "key":"Random-Split-1",
    "type":"randomSplit",
    "outcomes":[
        {
            "next":"send-sms",
            "arguments":{
                     "percentage":90
            }
        },
        {
            "next":null,
            "arguments":{
                     "percentage":10
            }
        }
    ]
}
```

## Related Items

[Journey Specification](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/getting-started-spec.md)
