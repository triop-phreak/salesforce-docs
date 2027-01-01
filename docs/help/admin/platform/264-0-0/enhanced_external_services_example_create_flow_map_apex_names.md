---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f0d2f4de03a554cc9d6ec7637fb357b9cd127451d567741c6fae48f1e49047a
title: View an Action’s Unique Apex Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/enhanced_external_services_example_create_flow_map_apex_names.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.enhanced_external_services_example_create_flow_map_apex_names.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ef84cfd7e79b17dfa46497dc7f5727d18003c9439953dcf55728b90590ae399
description: Use this example to understand how External Services actions in Apex or Flow map to specific actions in an External Service registration. An object’s unique Apex class name is specified in View Actions > More Details. This name also appears when searching for actions in Flow Builder.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# View an Action’s Unique Apex Name

Use this example to understand how External Services actions in Apex or Flow map to specific actions in an External Service registration. An object’s unique Apex class name is specified in View Actions > More Details. This name also appears when searching for actions in Flow Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For example, if your API spec defines a response `accountDetails` for a `getAccount` operation, referenced in the spec as

```
"paths": {
        "/accounts/{accountName}": {
            "get": {
                "operationId": "getAccount",
                "summary": "Retrieves an account",
                "description": "Retrieves the account with specific name",
                "consumes": [
                    "text/plain"
                ],
                "produces": [
                    "application/json"
                ],
                "parameters": [
                    {
                        "name": "accountName",
                        "in": "path",
                        "required": true,
                        "type": "string",
                        "description": "Name of the account"
                    }
                ],
                "responses": {
                    "200": {
                        "description": "The response when system finds an account with given name",
                        "schema": {
                            "$ref": "#/definitions/accountDetails"
                        }
```

Where the definition for `accountDetails` is defined at the end of the spec as

```
"definitions": {
        "accountDetails": {
            "required": [
                "id",
                "name",
                "type",
                "availableBal"
            ],
            "properties": {
                "id": {
                    "type": "string",
                    "description": "id"
                },
                "name": {
                    "type": "string",
                    "description": "name"
                },
                "type": {
                    "type": "string",
                    "description": "type"
                },
                "availableBal": {
                    "type": "string",
                    "description": "availableBal"
                }
            }
        },
```

When the spec is registered in External Services, you can see the Apex Class name during registration.

![edit an external service](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/external_services_apex_name_edit.png)

Or you can navigate to the action in External Services and then click **View Actions > More Details**.

![external service actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/external_services_apex_name_actions.png)

External Services automatically registered our `accountDetails` object as `BankService_accountDetails`.

Now in Flow, when you add a resource for a new action, it’s clear that you’re selecting the correct action from the correct registration.