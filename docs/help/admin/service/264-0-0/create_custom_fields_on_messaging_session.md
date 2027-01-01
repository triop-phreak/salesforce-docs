---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd092e4d1bf1571aa971220dbf94432a131aafcc85d88d996a72391544377cd2
title: Create Custom Fields on Messaging Session
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/create_custom_fields_on_messaging_session.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.create_custom_fields_on_messaging_session.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4461cca3264d6ad4aa20f831fd60c102efb634e97c3d783f6b21df83a0e9925d
description: Add custom fields to the Messaging Session object to store context variables, such as the campaign ID, Service Campaign Member ID and agent prompt messages.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Create Custom Fields on Messaging Session

Add custom fields to the Messaging Session object to store context variables, such as the campaign ID, Service Campaign Member ID and agent prompt messages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">LWR</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106370e95">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106370e95 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106370e95 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106370e95 ">To access Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106370e95 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Custom fields on the Messaging Session object hold the metadata for proactive interactions. These fields ensure that the Agentforce Service agent knows which specific campaign a customer belongs to and what troubleshooting steps to follow.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. On the Object Manager page, use the internal Quick Find box to search for Messaging Session, and then click **Messaging Session** to open its detail page.
3. From the left menu, click **Fields & Relationships**.
4. Click **New**.
5. Create three fields to store your tracking data, including a text field for the Service Campaign ID, a text field for the Service Campaign Member ID, and a long text area field for the Service Agent prompt.
    
    You can customize these names based on your business needs.
6. Set the Field-Level Security to be visible for your administrator and agent profiles.
7. Save your changes.

#### See Also

- [Create a Custom Field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US)