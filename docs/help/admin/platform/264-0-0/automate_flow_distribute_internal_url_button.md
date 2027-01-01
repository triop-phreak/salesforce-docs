---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 481e5249aa8867ab6de7291bf8de6a5c72e898f48b47775ac73c8d6f1893980d
title: Start a Flow with a Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_distribute_internal_url_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_distribute_internal_url_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e8d826b89137fc6a3bf382505242cbd2f17a7e9648b3611cb0951261afeb1f2
description: There are different ways to start a flow from a button. The type of button determines the type of flow you can start, where users can see the button, what variable values you can send into the flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Start a Flow with a Button

There are different ways to start a flow from a button. The type of button determines the type of flow you can start, where users can see the button, what variable values you can send into the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Review the available flow types, locations, variables, and ways the variable values get populated to help you determine which type of button to use.

Options to Launch a Flow from a Button     
| Flow Type | Location | How Variable Values Are Sent to Flow | Available Variables to Populate | Button Type |
| --- | --- | --- | --- | --- |
| Screen | Record page | Sent automatically to the flow | Text or record variable named recordId | Quick Action |
| Screen or Autolaunched | Record page | Add variable name and value to the flow's URL | Any variable | Custom Record Page Button |
| Screen or Autolaunched | List view page | Sent automatically to the flow | Text collection variable named ids | Custom List View Button |

- **[Run a Screen Flow From a Quick Action](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_action.htm&release=264.0.0&type=5)**  
    Add a button to a Lightning record page that starts an active screen flow. Send the entire record or the record ID to the flow. Use a quick action to set up the button.
- **[Run a Flow from a Custom Record Page Button](https://help.salesforce.com/s/articleView?id=platform.automate_flow_distribute_internal_url_record_button.htm&release=264.0.0&type=5)**  
    Add a custom button to a record page that starts an active autolaunched flow or screen flow. Send any variable value to the flow. Use the flow's web address (URL) to set up the button.
- **[Run a Flow from a Custom List View Button](https://help.salesforce.com/s/articleView?id=platform.automate_flow_distribute_internal_url_list_button.htm&release=264.0.0&type=5)**  
    Add a custom button to a list view that starts an active autolaunched flow or screen flow. Send the IDs of the selected list view records to the flow. Use the flow's web address (URL) to set up the button.