---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 844e0ddf4fee59599488840804ec168b1ac6875ffa80a3f1f49222308c472617
title: Common Setup Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/common_setup_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.common_setup_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7c660ba8fb514466e1eafc58472f1569603d194bdc5f30e009ab7fb0a9a016b
description: See the common errors that you can encounter during the Integration Solutions setup and the possible reasons and resolutions.
products:
  - Industry Solutions
  - MuleSoft
release: "264"
---
# Common Setup Errors

See the common errors that you can encounter during the Integration Solutions setup and the possible reasons and resolutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

Common Setup Errors   
| Error Scenario | Possible Cause | Resolution |
| --- | --- | --- |
| Unable to connect the Salesforce and MuleSoft instances. | You don't have Administrator access to either the Salesforce instance or the MuleSoft instance, or both. | Get Administrator access to both your Salesforce and MuleSoft instances. In your MuleSoft instance, you must have Administrator access in the root business group. |
| Unable to deploy an Integration app. | Your MuleSoft instance doesn't have the required amount of vCore. | Ensure that sufficient vCores are available. By default, the deployment of an integration app consumes 0.1 vCores. |
| Unable to deploy an integration app. | The application name is already in use. | Provide a unique name. |
| Deployment targets aren’t fetched for the specific business group and environment. | Your organization doesn’t have access to the deployment targets with the specified business group and environment. | Ensure that you select the correct business group and environment that has at least one deployment target. |
| Deployment targets aren’t available. | Either you don’t have access to the deployment targets or the targets are unavailable right now. | Ensure that you have the required access to the deployment targets in the MuleSoft instance. If you have the required access, refresh the page and try again. |