---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a06bcbbe56df180c383cd303e720982f572c35b0b1ba38ca967a4a47484e77dd
title: Create an Amazon Kinesis Data Action Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_an_amazon_kinesis_data_action_target.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_an_amazon_kinesis_data_action_target.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cb30f7f3bfc961852cc04b4b15c74207f13681d0b75a46707baff7001c283d8
description: Send change data capture (CDC) events from Data 360 to an Amazon Kinesis data stream for near-real-time downstream processing.
products:
  - Data 360
release: "264"
---
# Create an Amazon Kinesis Data Action Target

Send change data capture (CDC) events from Data 360 to an Amazon Kinesis data stream for near-real-time downstream processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d120109e72">User Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120109e72 ">To create Amazon Kinesis data action targets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120109e72 ">
              <p>One of these permission sets:</p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you create an Amazon Kinesis data action target, create and validate an Amazon Kinesis target connector. For more information, see [Set Up an Amazon Kinesis Target Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_an_amazon_kinesis_target_connection.htm&release=264.0.0&type=5 "Send data action events from Data 360 to an Amazon Kinesis data stream. Use an access key or Salesforce as an OpenID Connect identity provider.").

1. In Data 360, go to the Data Actions Target tab, and click **New**.
2. Enter the data action target name.
    
    The API Name field is automatically populated.
3. For the data action target type, select **Amazon Kinesis**.
4. Select the Amazon Kinesis target connection that you created, and then click **Save and Publish**.

Create a data action that uses this target. Choose the data space and the data model object (DMO) or calculated insights object (CIO) whose record creation, update, and delete events you want to track. For more information, see [Create a Data Action](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_action_in_customer_data_platform.htm&release=264.0.0&type=5 "Use a data action to send an alert or event to targets such as Salesforce Platform, Webhook, or Marketing Cloud Engagement, or Amazon Kinesis. Create the data action to focus on near real-time events and insights at different levels, including the channel, product, account, service, or individual.").

#### See Also

- [_Salesforce Help_: Set Up an Amazon Kinesis Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_an_amazon_kinesis_target_connection.htm&language=en_US)