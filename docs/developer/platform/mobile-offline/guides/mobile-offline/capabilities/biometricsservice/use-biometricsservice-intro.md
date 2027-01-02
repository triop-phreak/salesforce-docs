---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 924a5816f8c27b228da2d396a719af4aeefff7aac2ad12f340a033a6d6cdb20c
title: BiometricsService User Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/biometricsservice/use-biometricsservice-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-biometricsservice-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98d4de795af927eb28711b5d038b8f69ae02bf8917d842ddf7450d42a3843435
products:
  - Mobile App
---

# BiometricsService User Experience

Your component can deliver any user experience you desire, but there’s a common flow for any component that calls for a biometrics check.

- Your user performs an action that triggers a biometrics check.
- The OS prompts the user to confirm their identity via a biometrics check.
- The OS provides a success message when the biometrics are confirmed, and continues the operation that the user initiated before the biometrics check. The OS provides an error message if the biometrics check isn’t successful.

In some of these examples, BiometricsService is only a part of the complete solution. Determining where in your app experience a biometrics check is appropriate, implementing it as part of a user flow, and so on, are other parts that you must implement yourself.
