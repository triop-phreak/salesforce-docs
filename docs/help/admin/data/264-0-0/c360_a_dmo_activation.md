---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6faa01ac4400a0859ad107fa71ec93c5de2c060e7e8abffa0d305d56a725c7d0
title: Activation for Data 360 Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_dmo_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_dmo_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5e6bb68e86849fa815bbb9f3dfbb140931cc523b0aa22ab5e468d33966a989d
description: "Use data from various sources to build complete customer profiles by activating a data model object (DMO). This feature presents data in a readily actionable format and facilitates personalized customer experiences. Data 360 offers two methods for DMO activation: streaming and batch, with each designed for different use cases and destinations."
products:
  - Data 360
release: "264"
---
# Activation for Data 360 Data Model Objects

Use data from various sources to build complete customer profiles by activating a data model object (DMO). This feature presents data in a readily actionable format and facilitates personalized customer experiences. Data 360 offers two methods for DMO activation: streaming and batch, with each designed for different use cases and destinations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Developer</strong>, <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions</td></tr></tbody></table>

Key Differences between streaming and batch DMO activation:   
| Feature | Streaming Activation | Batch Activation |
| --- | --- | --- |
| Data Activated | Sends individual record changes in near realtime. | Exports the entire DMO table in batches. |
| Supported Targets | Conversion API platforms and High scale flow (HSF) streaming activation target. | Wide range of targets, including Marketing Cloud Engagement, S3 (Legacy), Google Cloud Storage, Azure, SFTP, Data 360, and Ad Audiences partner platforms such as Google, Meta, and LinkedIn. You can also use batch DMO activation in activation-triggered flow and activate to any API-based destination configured in the flow. |
| Use Cases | Time-sensitive, event-based actions where immediate data is crucial. | Large-scale, bulk data transfers, archiving, and populating other systems. |

## Streaming DMO Activation

Streaming activation is designed for near real-time use cases and sends data to a destination as events occur.

**Standard and Custom Events**

When creating a streaming activation, you can use either a standard or a custom event.

- Standard Events—These are predefined by the destination platform (for example, Meta CAPI). All necessary attributes and values are included automatically. This is the recommended approach for first-time users.
- Custom Events—Create custom events and add only the attributes you want to provide a more tailored activation experience.

**Source Object and Activate-On DMO**

Monitor change events on one DMO while activating a related DMO using the streaming DMO activation. The source object is the DMO that you monitor for changes, and the data model object is the DMO you activate.

When a change data feed (CDF) event occurs on the source object, Data 360 uses the relationship to retrieve the selected attributes from the related activate-on DMO and sends them. This approach enables you to listen for changes on one entity, such as an Account Engagement record, and reach a different, related entity, such as the account contacts associated with that account.

The source object and the activate-on DMO work together with these guidelines.

- The source object and the activate-on DMO must be within 1 hop of each other.
- Their relationship can be 1:1, N:1, or 1:N. The source object and the activate-on DMO can also be the same DMO.
- If you add a data graph to the activation, you can include the source object and the activate-on data model object in that graph. For enrichment and filtering, Data 360 uses the lakehouse versions of those two objects by default, not the copies of those objects in the data graph.
- If a source object record has no related activate-on DMO record, no records are sent.

The source object capability is available for streaming DMO activation to high scale flow (HSF) streaming activation target.

**Activation Membership Filtering with Data Graphs**

When you add filters to the activation membership in a streaming DMO activation, the DMOs available for filtering depend on whether the activation uses a data graph.

- Without a data graph, only attributes from the activated DMO are available for activation membership filtering.
- When a data graph is used in the activation, you can filter on attributes from any DMO included in that data graph, up to 2 hops away from the activated DMO.
- When no data graph is used, you can apply activation membership filtering to both the activate-on DMO and the source object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

You can’t copy an existing DMO activation. However, you can edit and update the end date of an activation.

## Batch DMO Activation

Use batch activation when you need to send a complete dataset for analysis, archiving, or large-scale marketing campaigns. Common scenarios include:

- Exporting a full customer profile table to a data warehouse for business intelligence.
- Sending a large, comprehensive list of product recommendations or personalized attributes to Marketing Cloud Engagement.
- Archiving a complete snapshot of a DMO to a secure SFTP location for compliance or record-keeping.

**Considerations**

- You can activate external DMOs if they are accelerated. In Bring Your Own Lake (BYOL) scenarios, only accelerated DMOs are supported. Non-accelerated external DMOs are not supported.
- Batch DMO activation supports Profile, Engagement, and Other DMO types. You can’t use it for Audience DMOs and certain system-generated DMOs.
- Unlike batch segment activations, there’s currently no option to set a custom schedule for Batch DMO activations in the UI.
- When activating an Engagement DMO, the activation payload includes records only from the last 90 days. It doesn’t send the entire history of engagement records.

- **[Create an Activation for a DMO Using a Standard Event](https://help.salesforce.com/s/articleView?id=data.c360_a_create_standard_event.htm&release=264.0.0&type=5)**  
    When you create an activation in Data 360 using a standard event, the required attributes from the data model object (DMO) are automatically added. Conversion API (CAPI) activations to Ad Audience partner targets use DMO activation.
- **[Create an Activation for a DMO Using a Custom Event](https://help.salesforce.com/s/articleView?id=data.c360_a_create_custom_event.htm&release=264.0.0&type=5)**  
    When you create a DMO activation in Data 360 using a custom event, add the required attributes for a tailored activation experience. Conversion API (CAPI) activations to Ad Audience partner targets use DMO activation.
- **[Create a Batch DMO Activation in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_dmo_activation.htm&release=264.0.0&type=5)**  
    Create a batch DMO activation to export an entire data model object (DMO). You can configure your activation to filter records, add additional attributes, and rank the audience before you publish.
- **[Activate Streaming DMO Data to a High Scale Flow Target](https://help.salesforce.com/s/articleView?id=data.c360_a_activate_streaming_dmo_to_hsf.htm&release=264.0.0&type=5)**  
    Send near real-time data model object (DMO) data to a Flow-based destination by creating a streaming DMO activation to a high scale flow (HSF) streaming activation target. Monitor change events on a source object, activate a related DMO, and trigger an activation-triggered flow to reach your destination of choice.

#### See Also

- [_Salesforce Help_: Conversion API (CAPI) Activations to Ad Audiences Partner Platforms](https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_capi_activations.htm&release=264.0.0&type=5 "Conversion API (CAPI) activation targets send online and offline conversion events from a data model object (DMO) to supported advertising platforms. CAPI uses streaming DMO activation instead of audience segment activation.")
- [_Salesforce Help_: Activate Streaming DMO Data to a High Scale Flow Target](https://help.salesforce.com/s/articleView?id=data.c360_a_activate_streaming_dmo_to_hsf.htm&release=264.0.0&type=5 "Send near real-time data model object (DMO) data to a Flow-based destination by creating a streaming DMO activation to a high scale flow (HSF) streaming activation target. Monitor change events on a source object, activate a related DMO, and trigger an activation-triggered flow to reach your destination of choice.")