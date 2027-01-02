---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c28c51ece59f29ed63e9854bff3e1ca8121fe5bc3de27eb930d59d8e21e73039
title: FHIR Subscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-fhir-subscription-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-fhir-subscription-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4159a3ee25e233b513cc5671e0497be135f83fa2731ced6bcbc721f4fc733ee
products:
  - Health
---

# FHIR Subscription

Publishers can use the Fast Healthcare Interoperability Resources (FHIR) Subscription data model to store subscription topics, subscriber details, the filters and parameters applied to a subscription, and other subscription details. When an event change occurs in the subscribed resource, it triggers a notification and a platform event is created as an Interoperability Topic Subscription Event record. Then, Mulesoft sends the notification to the subscriber’s endpoint in real time.

The FHIR Subscription data model is available to users with the Health Cloud Foundation and the FHIR Subscription permission sets.

