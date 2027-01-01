---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cc87b56cab54352ae99c4557cccf203ba8b45c994a810685c5db0cd4a2af2a4
title: Associated Terms for Data Foundation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_mcdf_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_mcdf_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3ad4fb3dea18c57aa94ed0bd08130a775393f980c285f06ac49d665ad3fb776
description: Review terms that you must know when creating your data foundation.
products:
  - Data 360
release: "264"
---
# Associated Terms for Data Foundation

Review terms that you must know when creating your data foundation.

**Data 360 Terms**

- **Activation**: The process that publishes a segment to activation platforms (targets).
- **Activation Target**: The location, including authentication and authorization information, where a segment’s data is being sent to during activation, such as an advertising platform or Marketing Cloud Engagement.
- **Attributes**: Information or data found in objects for example in data model objects (DMOs). Data 360 has two types of attributes in segmentation:
    - **Direct attributes (1:1)**: Attributes that have a direct relationship in a data model object, meaning a user has only one value, for example, postal code or first name.
    - **Related attributes (1:N)**: Attributes that have a one-to-many (1:N) relationship, meaning they could have many values per attribute for a specific user, for example, purchases or email events.
- **Individual**: An Individual profile represents an instance of a person from an external system, such as a SubscriberKey from Marketing Cloud Engagement. To get each instance of a person into the data extension, you segment and activate audiences at the Individual level.
- **Segment**: A grouping of data that shares some set of characteristics, for example, customers who have the same birthday.
- **Unified Individual**: A Unified Individual is a grouping of separate Individual profiles that relate to a single Unified Individual profile. These relationships are based on your [Identity Resolution and Reconciliation Rules](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules.htm&release=264.0.0&type=5 "A reconciliation rule specifies how to select a single value to save to a unified field that can’t have multiple values, such as an individual’s name, during the identity resolution process. Reconciliation rules are set at the object level and can be overridden by field-specific reconciliation rules. The reconciliation process doesn’t delete or change any source profile data, update your connected source systems, or tell you which source data to use when working with your customers."). To include attributes from multiple Individuals into a single data extension row, segment and activate audiences at the Unified Individual level.

**Marketing Cloud Engagement Terms**

- **Attribute**: Information or data about a contact found in a data extension created as part of a Data 360 activation. You can use attributes throughout Engagement for content personalization, Omni-Channel messaging, or journey decisioning. For example, a contact’s gender.
- **Attribute Group**: A logical grouping of data extensions that make up the Contact Model within Engagement. Data specialists can manage attribute groups and their associated data extensions in Contact Builder
- **Contact Model**: A collection of attribute groups that define a person within Engagement. You can use data related to the Contact Model more widely throughout Engagement, including Journey Builder.
- **Data Extension**: A table that stores data in Engagement. You can use a data extension for data storage or for sending messages to customers. Each Data 360 activation creates and populates a data extension in Engagement.
- **Data Foundation**: An implementation where you activate data from Data 360 into the Engagement Contact Model. Easily refresh and reuse this data across Journey Builder for journey decisioning, wait until and exit activities, as well as the content personalization of event-triggered journeys.
- **Journey**: A marketing workflow that orchestrates a series of personalized messages, decision splits, and other activities. Marketers create journeys in Journey Builder.

**Data Foundation Terms**

- **Core Audience Model**: Two core data extensions are connected to the Engagement Contact Model for content personalization and decisioning across many different Journey Builder use cases.
    - The Individual data extension contains your full audience and their commonly used attributes, such as first name, last name, address, gender, opt-in status, loyalty status, and lifetime value at the Individual level.
    - The Unified Individual data extension contains your full audience and aggregate data or Calculated Insights at the Unified level, such as loyalty tier and lifetime value.
- **Collective Core Audience Model**: Multiple Individual data extensions and one or more Unified Individual data extensions are connected to the Engagement Contact Model. Use these core data extensions for content personalization and decisioning across many different Journey Builder use cases. For example, create one Individual grouping for demographics: gender, age, and country attributes. Create a second Individual grouping for ecommerce: loyalty tier and lifetime value. Then create a single Unified Individual data extension containing aggregate data or Calculated Insights, such as loyalty tier and lifetime value.