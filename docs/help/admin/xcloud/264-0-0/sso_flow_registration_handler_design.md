---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d2c807ec755c06157af89be21571d4db5b5cb6112e34f0b9b2ea2eeccb43f35
title: Design an Authentication Provider User Registration Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_flow_registration_handler_design.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_flow_registration_handler_design.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4210dd8b8839f146909bc1208234e70ac9a921d0df4be9c94fae0c047264aad3
description: Before you set up an authentication provider registration handler with Flow Builder, understand registration handler requirements.
products:
  - Security
release: "264"
---
# Design an Authentication Provider User Registration Flow

Before you set up an authentication provider registration handler with Flow Builder, understand registration handler requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

All registration handler flows must be of the Identity User Registration Flow type. To work for single sign-on (SSO), your flow must be configured to handle these tasks.

- Determine whether to create or update a user based on information returned by the identity provider.
- Create a complete user record with information from the identity provider. The user must have an assigned profile. If the user is an external user, such as a customer or partner, the user record must also have an associated account and contact.
- Update existing user records with information from the identity provider.

Depending on your use case, you can also customize your registration handler to complete these tasks.

- Create internal and external user records, depending on whether the user is logging in to an org or Experience Cloud site.
- Control user access at runtime by managing permission set assignments for new and updated users.
- Get user information from the identity provider's user info response or ID token. Use the Get User Data from JSON String invocable action to retrieve a specific attribute from a complex, nested JSON structure.
- Generate placeholder user data if the identity provider doesn't return enough information to create a complete user record. Use the Generate User Data invocable action.

To get started, we recommend that you customize the Authentication Provider User Registration template. For a detailed overview of how this template works, see [Example: Authentication Provider Registration Handler Flow](https://help.salesforce.com/s/articleView?id=xcloud.sso_flow_registration_handler_example.htm&release=264.0.0&type=5 "To create a registration handler flow for single sign-on (SSO), customize the Authentication Provider User Registration Flow template. The template creates and updates both internal and external users. It shows you how to use the Get User Data from JSON String and Generate User Data invocable actions. It also shows you how to manage permission set assignments.").

## Get Familiar with Flows

If you're new to flows, use these resources to get up to speed.

- Trailhead resources:
    - [Flow Builder Basics](https://trailhead.salesforce.com/content/learn/modules/flow-basics?trail_id=build-flows-with-flow-builder)
    - [Data and Actions in Flows](https://trailhead.salesforce.com/content/learn/modules/data-and-actions-in-flows?trail_id=build-flows-with-flow-builder)
    - [Flow Builder Logic](https://trailhead.salesforce.com/content/learn/modules/flow-build-logic?trail_id=build-flows-with-flow-builder)
    - [Autolaunched and Scheduled Flows](https://trailhead.salesforce.com/content/learn/modules/autolaunched-scheduled-flows?trail_id=build-flows-with-flow-builder)
- Salesforce Help resources
    - [Plan for Success in Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_prep_bestpractices.htm&language=en_US)
    - [Build Blocks of Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_building_blocks.htm&language=en_US)
    - [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&language=en_US)
    - [Testing Your Flow](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_testing.htm&language=en_US)
    - [Deploying Flows](https://help.salesforce.com/s/articleView?id=platform.flow_distribute.htm&language=en_US)