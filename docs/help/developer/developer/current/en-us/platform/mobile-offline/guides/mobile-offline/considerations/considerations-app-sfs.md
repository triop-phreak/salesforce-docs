---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50e4256c902e8bb292032930c6a6c89671fba13453ad4c926c994d36d0dfe84d
title: Considerations for Field Service Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/considerations/considerations-app-sfs.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations-app-sfs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 038bc49a0333bcb64f24e855e2cf3659f2d3faa4a2f5cca96fcd853a70b6d042
products:
  - Mobile App
---

# Considerations for Field Service Mobile App

The following considerations apply to LWC Offline when you run your components in the Field Service Mobile app.

These considerations apply to LWCs _only_ when run in the Field Service mobile app.

- Global quick actions are available on all pages that have the Actions menu. They do **not** receive the record ID of the current record when invoked from a record detail page.
- A Community license user who opens a Service Appointment can experience a missing record error. This is a known issue with this specific user type.
- Task objects added to a briefcase aren’t primed. If a briefcase contains a Task object and priming is attempted, an error message is displayed. However, other objects in the briefcase are primed. To resolve the error, remove Task objects from the briefcase.
- There’s a conflict between Appointment Assistance and LWC Offline that can result in missing URLs. [See this known issue for details.](https://trailblazer.salesforce.com/issues_view?id=a1p4V000001cWaaQAE)
- (iOS only) Changes to Lightning web components are loaded into the app only when the app is fully quit and then relaunched (a “cold start”).
