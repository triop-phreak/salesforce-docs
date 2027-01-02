---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1293977629293107e7ff2dfa7b1be82d53fd04bfbc3149d3d329cdf7b369b8d2
title: HealthService User Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/healthservice/use-healthservice-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-healthservice-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1735158c8badf3269d1f5eb6527dc46ca8a6a830222563cf6098f2f1c42dd9e5
products:
  - Mobile App
---

# HealthService User Experience

Your component can deliver any user experience you want, but there’s a common flow for any component that reads or writes health data.

1.  A Lightning web component displays a button, or another user interface control, to start a process that reads or writes weight data.
2.  When the user taps the button, HealthService requests permission to access the device’s health store the first time your component reads or writes data. The device’s health platform, Apple HealthKit or Android Health Connect, manages the permission experience.
3.  After the user grants permission, HealthService reads the requested weight records or writes the new weight record to the device’s health store.
4.  Your Lightning web component receives the weight records that it read, or a confirmation that the write succeeded. Your component can then display the data, add it to a Salesforce record, or apply whatever custom logic your business process requires.
