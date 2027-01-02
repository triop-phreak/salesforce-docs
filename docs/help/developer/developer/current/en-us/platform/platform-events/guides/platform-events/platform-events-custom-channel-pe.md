---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dfc536314cefa6affccaddf7d8f6ec321fcad2258dca210a7366a08780961dc
title: "Prerequisite: Define Platform Events"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-custom-channel-pe.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-pe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e514d3c66a6e5cb2e82ee42129adabcffed04b635785ccb8a13f8782adce1627
products:
  - Salesforce Platform
---

# Prerequisite: Define Platform Events

The custom channel examples depend on a predefined custom platform events called Order_NorthAmer__e and Order_EMEA__e. Before creating the custom channel, define these events in Salesforce.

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


    1.  Label: `Order NorthAmer`

    2.  Plural Label: `Order NorthAmer`

    3.  Select **Starts with a vowel sound**, if available.

    4.  Click **Save**.

4.  Create four fields. In Custom Fields & Relationships, click **New** for each field, and follow the wizard.


    1.  Field type: `Text`; Field Label: `Order Number`; Length: `10`

    2.  Field type: `Text`; Field Label: `City`; Length: `50`

    3.  Field type: `Number`; Field Label: `Amount`; Length: `16`; Decimal Places: `2`

5.  Repeat these steps for a platform event with the label `Order EMEA` and the same fields.


