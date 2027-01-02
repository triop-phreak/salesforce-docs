---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af5ef0c8e79f7a97c53e080df2da68582b267f0c35206933e950ece6e8696bd5
title: Tag your Journeys
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/journey-tags.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/journey-tags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8a54371583243cb0ec1f19c50aa96905a020d4f684538fa149870710693f76d
products:
  - Marketing Cloud Engagement
---
# Tag your Journeys

You can add tags to journeys to help identify and categorize them. A journey can have multiple tags, and a tag can be associated with multiple journeys. To add tags to journeys via the API, you need the object ID, or original definition ID, for each journey, and the unique tag names.

1.  [Relate tags to journeys](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/createTags.md).

    The Create Tags resource creates an association for each tag/object pair. For example, if the payload includes 10 tags and 20 journeys, the API call creates 200 associations.

2.  [Filter journeys by tag](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/getInteractionCollection.md).

    When retrieving journeys, specify a single tag to filter results to only include journeys associated with that tag.

3.  [Delete tag associations](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deleteTags.md).

    Delete one or more tags associated with a journey at the same time.

## See Also

- _Salesforce Help_: [Journey Tags](https://help.salesforce.com/articleView?id=mktg.mc_jb_journey_tags.htm)
