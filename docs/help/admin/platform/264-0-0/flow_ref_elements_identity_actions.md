---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32d7be2d7705649f8847f4a1261c71ae37b5772ca60dcec771c6597b85b6b8fc
title: Identity User Registration Flow Core Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_identity_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_identity_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2afd50f118aed12eb8d72843e0ffc452b051fafa29a4d74a44e222f59c80248
description: Use these actions in authentication provider user registration flows that launch when a user logs in with single sign-on (SSO).
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Identity User Registration Flow Core Actions

Use these actions in authentication provider user registration flows that launch when a user logs in with single sign-on (SSO).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

- **[Get User Data from JSON String Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_get_user_data_json.htm&release=264.0.0&type=5)**  
    Retrieve the value of a specific attribute from a JSON object that has been serialized into a string. Use this action to retrieve user information from the user info response or ID token during authentication provider user registration flows. Then, create and update user records with the user information that you retrieved from this action.
- **[Generate User Data Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_generate_user_data.htm&release=264.0.0&type=5)**  
    Generate placeholder values for fields that are required to create a user record. Use this action in authentication provider user registration flows if the identity provider doesn’t give you enough information to create a user.