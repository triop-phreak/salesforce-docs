---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee3c10b44b2b40c12f24bfa6b87491aa8a34d2ca65e04ca519865d10d56702c5
title: Clone and Activate the Update Email or Phone Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_activate_update_email_or_phone_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_activate_update_email_or_phone_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 313663b51e29aab9dbbc84a7036648d04abaf4102563deaf707b9c509bdc30e6
description: Use the Update Email or Phone Salesforce Request Flow Orchestration to show your users the step-by-step instructions to submit an Update Email or Phone request for a client. You can customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone and Activate the Update Email or Phone Salesforce Flow

Use the Update Email or Phone Salesforce Request Flow Orchestration to show your users the step-by-step instructions to submit an Update Email or Phone request for a client. You can customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111665e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111665e38 ">To activate the Update Email or Phone flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111665e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Process Update Email or Phone Request Orchestration notifies the account that an update email or phone request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

You can customize and add the Process Update Email or Phone Request Orchestration to the Update Email or Phone service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Click **All + Templates** and select **Flow Orchestration**.
5. Select the **Process Email or Phone Update Request** Orchestration and click **Create**.
6. Save your changes.
    1. Enter a label for the orchestration and a description.
    2. Enter ProcessUpdtEmlPhnRqst as the API name for the orchestration.
    3. Save your changes.
7. Refresh the Process Update Email or Phone Request orchestration page.
8. Save and activate the Update Email or Phone Flow Orchestration.

#### See Also

- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&type=5&language=en_US)