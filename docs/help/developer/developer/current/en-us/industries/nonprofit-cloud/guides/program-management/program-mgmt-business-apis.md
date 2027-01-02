---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f83ef29737e654bc1c7dbc5b2d13a0a06eed5fc80bcbbe77d8d16a6f847c76e0
title: Program Management Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/program-mgmt-business-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/program-mgmt-business-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebb86f3d9466a22fc6b76abdb18fdcb0dfd5ce9ca975a6f4d19fd53f4bef5fa2
products:
  - Nonprofit
---

# Program Management Business APIs

Program Management Business APIs are RESTful APIs that are sometimes available as Apex classes and methods.

| Required Editions                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                        |
| Available in: Program Management is available with Enterprise, Unlimited, and Performance Editions with the Impact Cloud. |

Program Management has these resources.

| Resource                                                                                                                                                                                | Description                                                                          |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| [`/connect/program-mgmt/programs/${programId}/enrollments`](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/resources/connect-resources-enroll-participants-in-program.md)                                                              | Enroll participants in a program. An enrollee can either be a contact or an account. |
| [`/connect/program-mgmt/programs/${programId}/enrollments`](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/resources/connect-resources-update-enroll-participants-in-program.md)                                                       | Update program enrollments.                                                          |
| [`/connect/program-mgmt/benefit-schedules`](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/resources/connect-resources-benefit-scheduling-session-preview.md)                                                                          | Create a preview of the benefit scheduling session.                                  |
| [`/connect/program-mgmt/benefit-schedules/${benefitScheduleId}/sessions`](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/resources/connect-resources-create-benefit-schedule.md)                                                       | Create a benefit schedule for a benefit session.                                     |
| [`/connect/program-mgmt/benefit-schedules/${benefitScheduleId}/participants`](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/resources/connect-resources-add-participants-to-benefit-schedule.md)                                      | Add participants to a benefit schedule.                                              |
| [`/connect/program-mgmt/benefit-schedules/${benefitScheduleId}​/benefit-sessions/${benefitSessionId}/participants`](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/resources/connect-resources-add-participants-to-benefit-session.md) | Add participants to a benefit session.                                               |
| [`/connect/program-mgmt/benefit/${benefitId}/benefit-disbursements`](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/resources/connect-resources-add-benefit-disbursements.md)                                                          | Create benefit disbursements for ad hoc walk-in participants.                        |
| [`/connect/program-mgmt/case-programs/${caseId}`](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/resources/connect-resources-add-case-programs.md)                                                                                     | Create case programs.                                                                |

- **[REST Reference](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/program-mgmt-business-apis-rest-references.md)**

  You can access Program Management Business APIs using REST endpoints. These REST APIs follow similar conventions as Connect REST APIs.
