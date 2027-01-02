---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ac9217016014999cbd04ae05d6b208152c29a14acd8f468d0aaff76345204af
title: "Prerequisite: Define a Platform Event"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-filter-pe.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-pe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ef5e706ef51e9acf2bd9988b3ea8cde9c77038fc566fabd49f77e4a6bffa5ed
products:
  - Salesforce Platform
---

# Prerequisite: Define a Platform Event

The examples in this section depend on a predefined custom platform event called Order_Event__e. To define this event in Salesforce, complete these steps.

## Before You Begin

|Required Editions|
|-----------------|
|Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer**  Editions|

|User Permissions Needed| |
|-----------------------|--|
|To define a platform event:|Customize Application|

1.  From Setup, in the Quick Find box, enter `Platform Events`, and then select **Platform Events**.

2.  Click **New Platform Event**.

3.  Provide these values.


    1.  Label: `Order Event`

    2.  Plural Label: `Order Events`

    3.  Select **Starts with a vowel sound**, if available.

    4.  Click **Save**.

4.  Create these fields. In Custom Fields & Relationships, click **New** for each field, and follow the wizard.


    1.  Field type: `Text`; Field Label: `Order Number`; Length: `18`

    2.  Field type: `Text`; Field Label: `City`; Length: `50`

    3.  Field type: `Number`; Field Label: `Amount`; Length: `16`; Decimal Places: `2`


