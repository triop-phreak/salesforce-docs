---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55d25c1f921e6f33bc2e0c33f83ab987e74b9fdbe0f307a96ee3a1a57a8d51ad
title: Engagement Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/engagement-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/engagement-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b994422cc0f891a2647dcd11beda5cacd730160d7a1e8e4535776d44a06c9a22
products:
  - Industry Solutions
---

# Engagement Standard Objects

The engagement data model stores details, such as start date and end date, time, topic, and attendees, about an interaction between a customer or a customer-authorized representative and a customer service representative (CSR) or contact center agent (CCA). You can add up to 50 custom fields each in the EngagementAttendee, EngagementInteraction, and EngagementTopic objects. The engagement objects also support quick actions that help CCAs to perform routine actions quickly without navigating to multiple pages. CCAs can also create personalized list views for engagement objects by using the My engagement attendees, My engagement interactions, and My engagement topics filters. You can give Experience Cloud users in Industries clouds access to these objects so they can use Engagement objects.

- **[EngagementAttendee](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-engagementattendee.md)**

  Represents information about an attendee of an engagement. For example, when a customer initiates an engagement interaction by calling a service representative to inquire about an insurance claim, this object stores information about the customer and the service representative. This object is available in API version 55.0 and later

- **[EngagementInteraction](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-engagementinteraction.md)**

  Represents information about an interaction between a service representative or any other specialist in an organization and the organization’s customer. Engagement interactions can be initiated through communication channels and can cover one or more topics. For example, a customer can initiate an engagement interaction by calling a service representative to inquire about an insurance claim. This object is available in API version 55.0 and later.

- **[EngagementTopic](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-engagementtopic.md)**

  Represents information about the topics discussed by a customer and other attendees during an engagement. For example, when a customer initiates an engagement interaction by calling a service representative to inquire about an insurance claim, the topic of the engagement is Claim. This object is available in API version 55.0 and later.

**See Also**

- [Create Object-Specific Quick Actions](https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&type=5)

- [Create a List View](https://help.salesforce.com/s/articleView?id=xcloud.customviews_create_parent.htm&type=5)
