---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd06afd2cb37ec53b7cd05a51b318623fcedca87a05d1412ca5a68743ac6f58f
title: Configure Employee Profile Card Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_configure_the_employee_profile_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_configure_the_employee_profile_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e294bd6dc0e373663459e14f04c1f5b5e9e3129d0576c87b2be8ead35840faa8
description: The Person Account Record page in HR Service Console contains the Employee Profile Card component. The component shows employee information to the service representative. You can also add the component to a case, messaging session, and voice call record page.
products:
  - Service Cloud
release: "264"
---
# Configure Employee Profile Card Component

The Person Account Record page in HR Service Console contains the Employee Profile Card component. The component shows employee information to the service representative. You can also add the component to a case, messaging session, and voice call record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177358e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177358e55 ">To configure the Employee Profile Card component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177358e55 ">HrServiceWorkspaceHrPsnl</td>

          </tr>
        </tbody>
      </table>

Enable person account before you configure the Employee Profile Card component. See [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US)

1. In Lightning App Builder, edit a Person Account Record page.
2. On the canvas, select the Employee Profile Card component.
3. In the component's properties pane, specify the person account and employee compact layouts.
    
    The component shows the fields included in the compact layouts. By default, Employee Portal Default is selected in the Person Account Compact Layout field. This compact layout is available out-of-the-box with HR Service Console. If person account isn't enabled and the Service Cloud Employee Hub Add On license isn't provisioned, the system default compact layout is selected in the Person Account Compact Layout field.

#### See Also

- [Create Compact Layouts](https://help.salesforce.com/s/articleView?id=platform.compact_layout_create.htm&type=5&language=en_US)