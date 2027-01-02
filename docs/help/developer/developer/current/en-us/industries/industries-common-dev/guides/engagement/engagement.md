---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d089fefa877c42c707c6d1e91c917be9101a16fd98097b93251d5e0833ba2642
title: Engagement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/engagement.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/engagement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34f30f15e6c8ef66e34462bdd303fc950d5269dc11a5e1e1841c3d28d1dedf98
products:
  - Industry Solutions
---

# Engagement

Use the engagement objects to store details about an engagement between a customer and a customer service representative.

- **[Engagement Standard Objects](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/engagement-data-model.md)**

  The engagement data model stores details, such as start date and end date, time, topic, and attendees, about an interaction between a customer or a customer-authorized representative and a customer service representative (CSR) or contact center agent (CCA). You can add up to 50 custom fields each in the EngagementAttendee, EngagementInteraction, and EngagementTopic objects. The engagement objects also support quick actions that help CCAs to perform routine actions quickly without navigating to multiple pages. CCAs can also create personalized list views for engagement objects by using the My engagement attendees, My engagement interactions, and My engagement topics filters. You can give Experience Cloud users in Industries clouds access to these objects so they can use Engagement objects.

- **[Engagement Connect APIs](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/engagement-connect-apis.md)**

  With the Engagement Connect REST APIs, you can create, delete, and get Engagement Interaction, Engagement Attendee, and Engagement Topic records.

- **[Apex Reference](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/service-excellence-apex-reference.md)**

  This Apex reference goes into detail about the built-in Apex `ConnectApi` classes and interfaces.

- **[Integrate the Engagement Objects Into Your CTI System](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/integrate-your-cti-system-with-the-engagement-objects.md)**

  Modify your CTI adapter so that when a customer service representative (CSR) accepts an incoming call using the softphone, an engagement interaction record for the call is created. Engagement Interaction is part of the Engagement data model, which has two other objects, Engagement Attendee and Engagement Topic. These objects store details such as the start and end date and time of an interaction, what an interaction is about, and attendee details.
