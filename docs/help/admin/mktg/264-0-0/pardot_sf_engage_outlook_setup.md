---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86e2f5af84a95f03d170d80e02113400dc1ca1565014881d469fb40416f30c79
title: Set Up Engage for Outlook
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_engage_outlook_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_engage_outlook_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b85a5978b776caeb7729a3838183574268d3d602caf440a7bfc5f63f6ef3793
description: To send and track emails from Outlook, set up Engage for Outlook.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Set Up Engage for Outlook

To send and track emails from Outlook, set up Engage for Outlook.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56113e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56113e38 ">To set up Engage for Outlook</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56113e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Salesforce Engage is now known as Sales Emails and Alerts. You can expect to see the previous name in a few places until we replace it, including in the app itself.

1. [Enable Lightning Experience in your org](https://help.salesforce.com/s/articleView?id=xcloud.lex_transition_from_classic.htm&language=en_US). Users don’t have to use Lightning Experience, but it must be enabled in your org.
2. [Turn On the Integration with Outlook](https://help.salesforce.com/s/articleView?id=sales.app_for_outlook_setup_parent.htm&language=en_US).
3. [Enable Email to Salesforce](https://help.salesforce.com/s/articleView?id=sales.emailadmin_email2salesforce.htm&language=en_US). Have users check their Email to Salesforce settings to make sure that the email address they’re using with Outlook is mapped. For more information, see [How Does Email to Salesforce Work?](https://help.salesforce.com/s/articleView?id=sales.email_my_email_2_sfdc.htm&language=en_US)
4. [Enable Enhanced Email](https://help.salesforce.com/s/articleView?id=sales.enable_enhanced_email.htm&language=en_US).
5. Enable **Engage for Outlook** (in Outlook Integration setup).
6. Ask users set up their email to Salesforce. Send them to [Set Up Email to Salesforce](https://help.salesforce.com/s/articleView?id=sales.email_my_email_2_sfdc_setup.htm&language=en_US) for help.
7. [Customize the Outlook Integration Pane](https://help.salesforce.com/s/articleView?id=sales.email_int_setup_custom_pane_parent.htm&language=en_US).
8. To allow users to view a prospect’s activities from Outlook, [create custom email application panes](https://help.salesforce.com/s/articleView?id=sales.email_int_setup_custom_pane_build.htm&language=en_US).
    
    Engage for Outlook requires the People component, which is already included if you cloned the default Salesforce layout. If you create a layout, add the People component. Navigate to **Custom** | **Managed** | **Engagement History**, and add the component to your email pane.
9. [Activate and assign email panes](https://help.salesforce.com/s/articleView?id=sales.email_int_setup_custom_pane_assign.htm&language=en_US) for users.
10. [Add the Salesforce Add-In from the Microsoft® Exchange® Center](https://help.salesforce.com/s/articleView?id=sales.app_for_outlook_user_setup_1.htm&language=en_US).