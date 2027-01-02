---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11389a6e24c5874c8868715e32d26f01d461b5fbf22d6620e80dff657242468d
title: ConnectApi Output Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/output-classes/apex-connectapi-output.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17a2ae521d047b54ff305e1079f5a9719da3ca0477c8520c24c63494e3f92b3d
products:
  - Feedback Management
---

# ConnectApi Output Classes

Most `ConnectApi` methods return instances of `ConnectApi` output classes.

All properties are read-only, except for instances of output classes created within test code.

All output classes are concrete unless marked abstract in this documentation.

All concrete output classes have no-argument constructors that you can invoke only from test code. See [Testing ConnectApi Code](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/connectAPI_TestingApex.htm).

-   **[ConnectApi.SurveyInvitationEmailOutput](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-output-survey-email.md)**  


    Survey invitation email.


