---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41cebad3386c2e6cc5b6a761f378999cd6c8670c8cba3b37e0ba0f6ba44a0b77
title: Application Forms for Licensing and Permitting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_application_forms_for_licensing_and_permitting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_application_forms_for_licensing_and_permitting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 547b491aeee3496bdb32edeb8b387d107e44ff1141a4879127156e9f2cb2b76c
description: An applicant can request more than one license or permit on a single application. Agentic Application Intake isn't required.
products:
  - Public Sector
release: "264"
---
# Application Forms for Licensing and Permitting

An applicant can request more than one license or permit on a single application. Agentic Application Intake isn't required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

An applicant can request more than one license or permit on a single application. This works with Agentforce turned off. Agentic Application Intake is a separate feature and isn't required.

The application is an application form. It holds the applicant's information, the stage of the application, whether a reviewer returned it, and the reason it was returned.

Each license or permit on that application is an application form relation. The relation links the application form to the regulatory authorization type that the applicant requested.

Individual Application and Business License Application remain available. Applications already stored on those objects stay there. Agentic Application Intake doesn't move them.