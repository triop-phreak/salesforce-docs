---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0518677c5eb5286388fba5709003e3e495ebf62e14b9f96cf192e6127af33209
title: Create a Webhook Data Action Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_data_action_target_of_webhook_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_action_target_of_webhook_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04167a44d16478c59c0f4357a14d910301201bd371be714269cc9c52337dd07c
description: Send a data action event to a webhook target and protect the message integrity with a Salesforce-generated secret key. A webhook is a type of API that’s event driven rather than request driven. The secret key validates the payload requests sent from Salesforce. The webhook transports the HTTP payload with events in the format of DataObjectDataChgEvent.
products:
  - Data 360
release: "264"
---
# Create a Webhook Data Action Target

Send a data action event to a webhook target and protect the message integrity with a Salesforce-generated secret key. A webhook is a type of API that’s event driven rather than request driven. The secret key validates the payload requests sent from Salesforce. The webhook transports the HTTP payload with events in the format of `DataObjectDataChgEvent`.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d91377e67">User Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91377e67 ">To create a Webhook data action target:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91377e67 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, navigate to the Data Actions Target tab, and click **New**.
2. Enter the action target name.
    
    The Action Target API Name field is auto-filled.
3. Select **Webhook**.
4. Enter the URL where you want to publish the webhook events, and click **Save**.
5. Generate the secret key.
    
    You can generate a secret key only for an active or inactive data action target.
6. Copy the secret key to configure your webhook system.
    
    ```
    {
       "creationDateTime": "DateTime: Payload creation time at the service calling webhook",
       "count": "Number: Count of events in this payload",
       "schemas": [ { "schemaId": "Action Name of schema", schema : "Schema of Event Payload in Action" } ], //Array of Schemas for different event payload
       "events": [Array of Data Object Data Change Event],
    }
    ```

#### See Also

- [_Salesforce Developer_: Webhook Data Action Targets in Data 360](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_webhook_data_action_targets_in_customer_data_platform.htm)