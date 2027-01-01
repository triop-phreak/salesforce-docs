---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 595c283e84402325b0e9aa49dd30766c9cd81ae3e7bf80b17ad64142526c6ac2
title: Service Process Agent Action Considerations and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_service_process_agent_action_considerations_and_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_service_process_agent_action_considerations_and_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8fbd3d010e5a71dd447d774836ec9d28f4f14ff0e35dc51ef03d69a60fcf99b
description: Review the supported service process attributes, generated flow behavior, and requestor experience before creating an agent action for a service process. Agent actions don’t support list-of-maps attributes, context variables, picklist values as a distinct data type, or service processes that include product selections.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Service Process Agent Action Considerations and Limitations

Review the supported service process attributes, generated flow behavior, and requestor experience before creating an agent action for a service process. Agent actions don’t support list-of-maps attributes, context variables, picklist values as a distinct data type, or service processes that include product selections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">View supported product editions.</a></td></tr></tbody></table>

## Service Process Attributes

**Unsupported attribute types:** Agent actions don’t support service process attributes that use list-of-maps attributes or context variables.

**Picklist attributes:** Agent actions treat picklist values as text in the generated autolaunched flow.

**Default values:** Dynamic agent action instructions don’t support default values for context definitions or list-of-maps attributes.

## Generated Flow

**Numeric-variable scale:** Currency, Number, and Percentage variables in a generated autolaunched flow have a default scale of `0`. Change the scale before activating the flow when the variable requires decimal precision.

**Business logic:** The generated flow doesn’t copy business logic from the intake flow. Add the required business logic to the generated flow.

**Flow variable API names:** Don’t change the API names of flow variables. The generated agent action uses these names to identify service process attributes.

## Requestor Experience

**LWR site experience:** LWR sites show supported service process attributes as natural-language questions.

**Product selections:** Agent actions don’t support service processes that include product selections.