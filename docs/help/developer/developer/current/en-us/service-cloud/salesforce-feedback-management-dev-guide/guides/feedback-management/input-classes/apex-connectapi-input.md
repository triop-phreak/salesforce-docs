---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1455ad43900fd9ec960475ad504b5fe5ff3224d2712709570f4a77227199872
title: ConnectApi Input Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/input-classes/apex-connectapi-input.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1aecd27b0a22bd30bd7955c796e7e60a0864873f27375fea09581f013f75d9f3
products:
  - Feedback Management
---

# ConnectApi Input Classes

Some `ConnectApi` methods take arguments that are instances of `ConnectApi` input classes.

Input classes are concrete unless marked abstract in this documentation. Concrete input classes have public constructors that have no parameters.

Some methods have parameters that are typed with an abstract class. You must pass in an instance of a concrete child class for these parameters.

Most input class properties can be set. Read-only properties are noted in this documentation.

-   **[ConnectApi.SurveyInvitationEmailInput](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-input-survey-email.md)**  


    Survey invitation email.

-   **[ConnectApi.RecipientEngagementContextInput](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-input-survey-recipient-engagement-context.md)**  


    Context based on which the survey invitation is sent to a participant.

-   **[ConnectApi.AssociateRecordsWithRecipientInput](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-input-survey-recipient-survey-subjects.md)**  


    Records associated with the survey invitation.


