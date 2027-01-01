---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33a6cc5048047f6bbcd703a00084b139b793b7ad786ff35f072e051b62339796
title: Create a Marketing Cloud Engagement Data Action Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_marketing_cloud_data_action_target.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_marketing_cloud_data_action_target.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f2926e72462367559c72444b74e145e16c1a5565907aeb346a58f7cd1276d6c
description: Send automated emails and journeys to customers based on behavioral or transactional event data routed from Data 360. Trigger emails and journeys to customers from data model objects (DMOs) and calculated insights. For example, a customer purchases an item and searches for “installation manual” on your website. You trigger an event that sends the customer an email with a how-to video or installation instructions.
products:
  - Data 360
release: "264"
---
# Create a Marketing Cloud Engagement Data Action Target

Send automated emails and journeys to customers based on behavioral or transactional event data routed from Data 360. Trigger emails and journeys to customers from data model objects (DMOs) and calculated insights. For example, a customer purchases an item and searches for “installation manual” on your website. You trigger an event that sends the customer an email with a how-to video or installation instructions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d182646e67">User Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182646e67 ">To create Marketing Cloud Engagement data action targets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182646e67 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you create a data action target, complete these prerequisites.

- Set up the Marketing Cloud Engagement connection in Data 360.
- Create the email template in Content Builder through Email Studio, and complete all mandatory fields. Use a template-based, text-only, or HTML email type.
- The subscriber list in Marketing Cloud Engagement includes the subscriber key, first and last names, and email address.
- Create a data extension for Journey Builder API Events of a data action with a single click in Data 360 without navigating to Marketing Cloud. To learn more, see [Create a Data Extension in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_extension_in_data_cloud.htm&language=en_US). Or, to manually create the data extension in Marketing Cloud, ensure that you first create the intended journey in Journey Builder for the API Event.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note The journey entry source must be an API Event type, and all fields in its data extension must be nullable. The data extension attribute names for a primary object and related object must start with the object API name of the data model object that you selected in Data 360, followed by an underscore, and the attribute API name. For example, Shopping\_Events\_\_dlm\_deviceId\_\_c or Individual\_deviceId\_\_c. You can use the same data extension for primary and related objects. If you have multiple data actions that use these objects, reuse the data extensions.
- Select the business units, and enable the mapping in Data 360.

1. In Data 360, go to the Data Actions Target tab, click **New**.
2. Enter the data action target name.
    
    The API Name field is automatically populated.
3. For the data action target type, select **Marketing Cloud**.
4. Select the business unit where the subscriber is present.
    
    If multiple Marketing Cloud Engagement instances (EIDs) are connected to a Data 360 org, the business unit list shows all associated business units.
5. For the destination, select either **Email** or **Journey Builder API Event**.
6. Select the email template or Journey Builder API Event that you want to send when the data action conditions are met.
    
    If you don’t select the Journey Builder API Event, the status of the data action target and any corresponding data action is set to draft. To set them to active, use the automated way of [creating a data extension](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_extension_in_data_cloud.htm&release=264.0.0&type=5 "Quickly create a data extension for Journey Builder API Events of a data action directly in Data 360. This automated process removes the need to go to Marketing Cloud Engagement.") for the data action within Data 360 and select the Journey Builder API Event for the data action target.
7. To filter subscribers, select **Send events only to subscribers of the selected business unit**.
    
    Select this option if you don’t want to send an email template or journey to a subscriber whose subscriber key isn’t mapped to the selected business unit but is available in the parent business unit in Engagement.
8. Click **Save**.

If you modify an existing email template and want to send another email, create another data action target with the updated email template.

#### See Also

- [_Salesforce Help_: Set Up Marketing Cloud Connection in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_marketing_cloud_connection.htm&release=264.0.0&type=5 "After you create your Data 360 instance, control the scope of data ingestion and activation from Marketing Cloud Engagement and other sources. Before integrating with Data 360, make sure that your Engagement user’s default business unit (BU) is set to the Enterprise ID (EID). Set up your data sources to tell Data 360 where to pull data from, also known as ingest, for data mapping and segments. You can connect multiple EIDs to a single Data 360 org, where each EID has its own connection to Data 360. For each of these connections, you can set up multiple data streams using data bundles or data extensions. Each connection also has its own business unit-to-data space mapping configuration. Data 360 supports only Engagement Enterprise 2.0 account connections.")