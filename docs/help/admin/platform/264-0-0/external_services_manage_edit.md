---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f17c7c59407d63d8d4f00697847ce5469d6c5ced9a5ad3b77d8574d6f3ea0f0b
title: Edit an External Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_services_manage_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_services_manage_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cda82f47a2c11363e11b468578ec79775dee66b923a653f9977038ce3625f71
description: Edit an external service's named credentials, description, schema, and included operations.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Edit an External Service

Edit an external service's named credentials, description, schema, and included operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You can register a new version of an API specification over an existing registration. This update works only if active operations and their associated schema objects _aren’t removed_ in the new specification. Deactivate operations before making incompatible changes to the API specification.

When updating a schema that has active operations, non-structural changes, such as updating a description, are allowed. However, structural changes, such as updating an object's properties or parameters, require you to first deactivate the associated operation.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip If the new schema version isn’t compatible, the edit workflow notifies you which operations and schema objects are active and must be deactivated before making incompatible changes. With this information, you can deactivate the necessary operations before saving your updated registration.

A component is active based on these rules.

- Operation—if the operation was set to active through the registration UI
- Object—if the object is referenced directly or indirectly from an active operation
- Parameter—if the parameter's parent operation is active
- Property—if the property's parent object is active

For details about supported and non-supported changes, see [Schema Update Support](https://help.salesforce.com/s/articleView?id=platform.external_services_appendix_update_schema.htm&release=264.0.0&type=5 "You can register an updated schema version that includes supported changes to active and inactive components. This section provides details about whether changes are supported.").

1. From Setup, in the Quick Find box, enter External Services and select **External Services**.
2. Click the arrow in the service’s Actions column, and then select **Edit**. You can modify these service settings.
    - Named Credential
    - Description
    - Service Schema
    - Operations
3. Optionally update the schema with a new version by submitting a new schema, or by using the inline text editor to make changes.
4. Use the instructions in [Register an External Service](https://help.salesforce.com/s/articleView?id=platform.external_services_register.htm&release=264.0.0&type=5 "Registering an external service takes only a few steps and no code.") to submit an updated schema, validate, and select operations for your edited external service.