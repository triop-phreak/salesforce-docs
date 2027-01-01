---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65a29c0a8aab00a24bab502cdf63fb5f1e90f0dc9161f6180b16f3e5a9b4dd0b
title: Connect Salesforce Clouds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_salesforce_clouds.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_salesforce_clouds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b18c83f4910ebf95a113de488d1ecc8f59bc78f4cdca1d55ec1c4c5b98b76f3
description: Build an event log from the field history of a Salesforce object and its related objects.
products:
  - Data 360
release: "264"
---
# Connect Salesforce Clouds

Build an event log from the field history of a Salesforce object and its related objects.

Available in: All Editions of Salesforce supported by Apromore.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="User Permissions Needed"><caption>User Permissions Needed</caption> <colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To connect a Salesforce cloud:</td><td class="slds-cell-wrap" style="vertical-align:top;">Create data pipelines permission</td></tr></tbody></table>

The Salesforce Clouds wizard composes an event log from object field history. You choose a primary object that defines the case, select the fields to track, and add related objects to bring in their history. The wizard lists only the objects in your org that have field history tracking enabled.

1. In the Apromore Portal, click **Pipelines**, then select **Add pipeline**.
2. From the dropdown menu, select **Pipeline wizard**.
3. In the create pipeline page, from the **Select pipeline type** dropdown menu, select **Salesforce Clouds**.
4. For a process instance, click **Select object**. Choose the primary object that represents the core entity of your process, and then click **Select**.
    
    The primary object automatically determines the resource (User), role (Profile), and end timestamp (CreatedDate).
5. In the **Process activities and events** section, click **\+ Add fields** for the primary object.
    
    Select at least one field as an activity. The list includes fields with history tracking enabled and disabled.
6. For each field, set the attribute type. Select **Activity**, **Event attribute**, or both.
    
    Apromore grays out fields that you already selected as activities or events, so you can't select them again as case attributes. Select at least one activity for each object.
7. To track a related object, click **Add related objects**.
8. In the **Process case attributes** section, click **\+ Add**, select the fields, and click **Select**.
9. Click **Create Pipeline**.
    
    The wizard configuration opens directly in the pipeline editor as a wizard block.

To save a draft of your wizard configuration, click **Save draft**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note If you choose to expand the wizard block in the ETL editor to view its internal components, the action is irreversible, and you can't return to the guided wizard view.