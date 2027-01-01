---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 776c4a007d0748c225d812b137064a277ebc7cbddd834d914882ff1985ee6ee1
title: Create Call Logs in the Softphone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cti_quicklogs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cti_quicklogs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 233f1330292046a75f5ce7341a4eafad217e11b2eeef0639b704e501e37ac868
description: Every external call that you make or receive with a softphone automatically generates a call log activity record. You can view the call logs in the Activity History related list of any Salesforce record that is associated with the call or by running a report.
products:
  - Service Cloud
release: "264"
---
# Create Call Logs in the Softphone

Every external call that you make or receive with a softphone automatically generates a call log activity record. You can view the call logs in the Activity History related list of any Salesforce record that is associated with the call or by running a report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24542e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24542e55 ">To create a call log:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24542e55 ">Member of a call center</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Agentforce Service orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

Automatically generated call log records include values for:

- The call center user who received or initiated the call
- The phone number of the contact who called or who was called by the call center user
- The date of the call
- The duration of the call, in seconds
- Whether the call was inbound or outbound
- The call center system’s unique identifier for the call

You can associate up to two records, edit the subject, and add comments to a call log while the call is underway. To do so:

1. Associate up to two the records with the call log:
    
    - When you view or create a contact, lead, or person account, a Name dropdown list appears in the call log. Use this list to select a single contact, lead, or person account record to associate with the call.
    - When you view or create any other type of Salesforce record, a Related to dropdown list appears in the call log. Use this list to select a single record of any other type to associate with the call.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)
        
        Note Custom object records can only be associated with a call log if the custom object tracks activities.
    
    By default, the most recently viewed records are selected in the Name and Related to lists unless you manually choose a different record. The records that you choose in these lists include the call log in their Activity History related lists when the call ends. If the call is transferred to or conferenced with another Salesforce CRM Call Center user, these records are also displayed with it.
2. Edit the Subject and Comments fields with information about what happened during the call.

After the call ends, the call log is automatically saved as a completed task. You can quickly access the saved call logs for calls that were just completed by expanding the Last N Calls section of the softphone. Up to three of your last calls are displayed in this list with your most recent call displayed first:

- To modify a recent call log, click **Edit** next to the call log's Subject field.
- To view a saved call log, click the call log's Subject.
- To view a record that is associated with a call log, click the name of the record.

To view a list of all calls that you've made or received in the past day, click **My Calls Today**. This link opens the My Calls Today report in the Reports tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Some Salesforce CRM Call Center features aren’t available with your softphone because of customizations that have been made for your organization. See your administrator for details.

#### See Also

- [Get to Know Your Softphone Features](https://help.salesforce.com/s/articleView?id=service.cti_using.htm&release=264.0.0&type=5 "The Salesforce CRM Call Center softphone appears in the left sidebar of your Salesforce window or in the footer of the Salesforce console.")
- [Wrap Up a Call Using the Softphone](https://help.salesforce.com/s/articleView?id=service.cti_wrappingup.htm&release=264.0.0&type=5 "End a call in Salesforce CRM Call Center.")