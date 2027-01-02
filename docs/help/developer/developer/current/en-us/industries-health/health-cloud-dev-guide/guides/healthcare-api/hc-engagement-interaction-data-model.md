---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9ce047992be3d85e644e61e2297fd84786450122e55f661fef40fb36f9ca497
title: Engagement Interaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-engagement-interaction-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-engagement-interaction-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58797beb0d4fb1bc52b04cb9a5c673320b260169e7a17b882cfeb7dea9ad5108
products:
  - Health
---

# Engagement Interaction

The engagement data model stores details, such as start date and end date, time, topic, and attendees, about an interaction between a customer or a customer-authorized representative and a customer service representative (CSR) or contact center agent (CCA). You can add up to 50 custom fields each in the EngagementAttendee, EngagementInteraction, and EngagementTopic objects. The engagement objects also support quick actions that help CCAs to perform routine actions quickly without navigating to multiple pages. CCAs can also create personalized list views for engagement objects by using the My engagement attendees, My engagement interactions, and My engagement topics filters.

|Required Editions|
|-----------------|
|Available in: Lightning Experience<br/> Available in: **Enterprise** and **Unlimited** Editions with Health Cloud|

-   **[EngagementInteraction](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-engagementinteraction.md)**  


    Represents information about an interaction between a service representative or any other specialist in an organization and the organization’s customer. Engagement interactions can be initiated through communication channels and can cover one or more topics. For example, a customer can initiate an engagement interaction by calling a service representative to inquire about an insurance claim. This object is available in API version 55.0 and later.

-   **[EngagementAttendee](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-engagementattendee.md)**  


    Represents information about an attendee of an engagement. For example, when a customer initiates an engagement interaction by calling a service representative to inquire about an insurance claim, this object stores information about the customer and the service representative. This object is available in API version 55.0 and later

-   **[EngagementTopic](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-engagementtopic.md)**  


    Represents information about the topics discussed by a customer and other attendees during an engagement. For example, when a customer initiates an engagement interaction by calling a service representative to inquire about an insurance claim, the topic of the engagement is Claim. This object is available in API version 55.0 and later.


