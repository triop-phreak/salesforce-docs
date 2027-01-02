---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d380861831fbcebc51d9ccc3b8d43a700d2bc75232f51b05df037c2b9c17ac21
title: Considerations for LWC Offline in the Field Service Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/sfs-gs/sfs-gs-lwc-considerations.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/sfs-gs-lwc-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95faf54dbe1dee67fdb0c4d9e44fa8f566acc5088171ef50b42cf716101a127c
products:
  - Field Service
---

# Considerations for LWC Offline in the Field Service Mobile App

The following considerations apply to LWC Offline when you run your components in the Field Service mobile app.

**note:** Developing with Lightning web components is likely best suited for seasoned developers, although very advanced admins with coding experience can also be successful.

-   Global quick actions are available on all pages that have the Actions menu. They do **not** receive the record ID of the current record when invoked from a record detail page.
-   A Community license user who opens a service appointment can experience a missing record error. This is a known issue with this specific user type.
-   Task objects added to a briefcase aren’t primed for offline use. If a briefcase contains a Task object and priming is attempted, an error message is displayed. However, other objects in the briefcase are primed. To resolve the error, remove Task objects from the briefcase.
-   There’s a conflict between Appointment Assistant and LWC Offline that can result in missing URLs. [See this known issue for details.](https://trailblazer.salesforce.com/issues_view?id=a1p4V000001cWaaQAE)
-   (iOS only) Changes to Lightning web components are loaded into the app only when the app is fully quit and then relaunched (a “cold start”).

