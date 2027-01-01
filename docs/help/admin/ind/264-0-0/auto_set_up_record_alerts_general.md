---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faa4a1d687ee57cffcd40952c255d49e1a0221c6419102d6cc7cb265f6711acd
title: Set Up Record Alerts for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_set_up_record_alerts_general.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_set_up_record_alerts_general.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 685aa6a873fe782e33e55966086f1d1ae9cf4a788bad84ffef03f869edd9e023
description: Configure record alerts with different severity types so that users can focus their attention on urgent records. Optionally, customize the Omnistudio FlexCards and the Omnistudio Integration Procedures components.
products:
  - Automotive
release: "264"
---
# Set Up Record Alerts for Automotive Cloud

Configure record alerts with different severity types so that users can focus their attention on urgent records. Optionally, customize the Omnistudio FlexCards and the Omnistudio Integration Procedures components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113542e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113542e63 ">To configure record alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113542e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Keep the following in mind when you work with record alerts:

- To set up record alerts quickly, use the Record Alerts Guided Setup in your org.
- You can create records alerts on external objects or Data Cloud objects.
- You can create action plans for record alerts.
- You can’t use Record Alerts in CRM Analytics recipes and you can’t create dashboards that use Record Alerts as a data source.
- Record Alerts are not localized. You can use Translation Workbench to localize the records.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_important.png)

Important The topics linked here explain how Record Alerts works in general. But you can still follow the steps in these topics to create and customize record alerts for Automotive Cloud.

1. Assign users permissions to create and manage FlexCards and Integration Procedures.
    
    See [Assign OmniStudio Permissions to Users](https://help.salesforce.com/s/articleView?id=ind.record_alerts_assign_omnistudio_permissions.htm&type=5&language=en_US) and [OmniStudio Permission Sets Licenses](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses.htm&type=5&language=en_US).
2. Add or edit picklist values for Severity.
    
    See [Customize Severity Values for Record Alerts](https://help.salesforce.com/s/articleView?id=ind.record_alerts_severity_values.htm&type=5&language=en_US).
3. Categorize record alerts based on required criteria.
    
    See [Set Up Record Alert Categories](https://help.salesforce.com/s/articleView?id=ind.record_alerts_categories.htm&type=5&language=en_US).
4. Create record alerts using the Business Rules Engine.
    
    See [Create Record Alerts Using Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.record_alerts_set_up_business_rules_engine.htm&type=5&language=en_US).
5. Customize record alert cards with Integration Procedures.
    
    See [OmniStudio Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&type=5&language=en_US) and [Customize Record Alerts With Integration Procedures](https://help.salesforce.com/s/articleView?id=ind.record_alerts_alertcard_integration.htm&type=5&language=en_US).
6. Customize record alert cards with FlexCard Designer.
    
    See [FlexCard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_designer_24495.htm&type=5&language=en_US) and [Customize Record Alerts Cards With FlexCards](https://help.salesforce.com/s/articleView?id=ind.record_alerts_alertcard_flexcard.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
    
    Note Customize the alert card for Automotive Cloud using the ServiceExcellenceGenericAlertCard component.
7. Configure alerts from an external data source.
    
    See [Set Up the Record Alert Data Source](https://help.salesforce.com/s/articleView?id=ind.record_alerts_data_source.htm&type=5&language=en_US).
8. Add Record Alerts as a component to page layouts.
    
    See [Configure Record Alerts in Lightning Experience](https://help.salesforce.com/s/articleView?id=ind.record_alerts_lightning.htm&type=5&language=en_US).