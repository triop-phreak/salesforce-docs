---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e0ace1523b43edae9fc8e80a338a34901f2c3e7ca48776ac4adba8bbc858e9a
title: Display Custom LWC Components for Enhanced Web Chat in Your Translated Languages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-web/guides/custom-lwc-translations.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-web/guide/custom-lwc-translations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8d8bd799daeb51b8f4a3ceebcc346b1e88f3b92dc2b6dc32117e00b4ec4eab2
products:
  - Digital Engagement
---
# Display Custom LWC Components for Enhanced Web Chat in Your Translated Languages

To display Enhanced Web Chat custom LWC components in your translated languages, create a JSON file and upload it as a static resource in Salesforce. Alternatively, use deployment configuration data to access Enhanced Web Chat custom labels.

By default, Enhanced Web Chat’s custom LWC components can’t fetch translations for [Salesforce custom labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm). These Salesforce custom labels use site language to load translated labels. Our custom LWC components are rendered within the unique site generated for each Enhanced Chat deployment. Enhanced Chat loads the unique site in its default language, which prevents custom LWC components from fetching labels in any other language. Use the instructions in this topic to translate a custom LWC component into multiple languages.
