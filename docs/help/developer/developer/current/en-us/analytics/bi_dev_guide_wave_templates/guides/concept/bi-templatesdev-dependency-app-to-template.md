---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 392904e727fa9e344c7b5036911ac4f562da80282e9a9254e69b970c1d346cc4
title: Creating a Template from a Dependent App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_wave_templates/guides/concept/bi-templatesdev-dependency-app-to-template.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-dependency-app-to-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 721ac08171f2bcb70cff4ac95f5d5e965c92c96cd5b23a2bcf3b4a159c9f09d5
products:
  - CRM Analytics
---

# Creating a Template from a Dependent App

Apps with dependencies on assets on other apps can be templatized using the same template creation process as standalone templates.

To create a template with dependencies on other apps, the supporting apps must be templatized first. If they aren’t, the template creation process returns an error that reminds you to create a template for the supporting app. Aside from that consideration, use the same steps to templatize an app that has dependencies as a template that has no dependencies.
