---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccc77ca0db8fdd73f172687b9de083fa016efd412348a62dcf9804ea2217b781
title: Share Service Resource Availability with Actionable List Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_share_srvc_rsrc_avl_with_actionable_list_mbrs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_share_srvc_rsrc_avl_with_actionable_list_mbrs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52a989f2942be1edb7f264d9f5641847f4b36c37b4dc7cf07c2cd86e5639b71d
description: Make it easy for potential customers to schedule an appointment by sharing your availability. You can send an email invitation to customers with a URL to your calendar. You can generate an appointment invitation only for your availability and not on the behalf of any other service resource.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Share Service Resource Availability with Actionable List Members

Make it easy for potential customers to schedule an appointment by sharing your availability. You can send an email invitation to customers with a URL to your calendar. You can generate an appointment invitation only for your availability and not on the behalf of any other service resource.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59409e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59409e66 ">To generate an appointment invitation URL:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59409e66 ">
              <p>Create, Edit, and Delete on the Appointment Invitation object</p>
              <p>AND</p>
              <p>Visible
                field-level security access on the Appointment Invitation field of the Service Appointment
                object</p>
              <p style="margin-bottom:0;">If the Schedule Appointment Using Engagement Channel setting is enabled, Read
                on the Engagement Channel Type object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59409e66 ">To access an appointment type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59409e66 ">Read and Edit on the Appointment Invitation Field-Level Security</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59409e66 ">To view and edit an actionable list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59409e66 ">Read in the Actionable List, Actionable List Definition, Actionable List Member, and
              Actionable List Member Status objects</td>

          </tr>
        </tbody>
      </table>

To generate an appointment invitation URL, ensure that your admin adds the URL prefix in the InvitationURLPrefix flow variable in the Send Appointment Invitation to Actionable List Members flow and activates the flow. For more information, see [Create an Invitation URL Prefix for Community Sites](https://help.salesforce.com/s/articleView?id=platform.ls_create_invitation_url_prefix.htm&release=264.0.0&type=5 "To generate an appointment invitation URL, create a URL prefix first. Then enter the URL prefix in the InvitationURLPrefix flow variable of the Select Service Appointment Time flow screen component.").

1. On the Actionable List tab, select an actionable list.
2. Select members from the selected actionable list, and click **Share Availability**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note The Share Availability option is available only for actionable lists with lead, contact, and account records,
3. Select a work type group, and click **Next**.
4. Select an appointment type or an engagement channel, such as phone, video, or at a branch, and then click **Next**.
    
    If you’ve enabled the Schedule Appointments with Engagement Channel setting, then Salesforce Scheduler replaces the Select Appointment Type page with the Select Engagement Channel Type page.
5. Select the appointment location, and click **Next**.
6. Select the appointment invitation details.
    1. If necessary, select a start date and an end date for the appointment booking and an expiration date for the appointment invitation URL.
    2. If you want to deactivate the URL, deselect **Active**.
    3. Select a status for the actionable list member record, and then click **Next**.
        
        The status is applied to the selected actionable list member record after you send the email with the appointment invitation URL to the members.
7. Review the available time slots.
    
    The Availability Calendar shows only the time slots that are available between the shared start and end dates. You can use ​​![previous week icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_previous_icon.png) and ![next week icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_next_icon.png) to move to the previous week and next week, respectively. Use ![first week icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_first_week_icon.png) and ![last week icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_last_week_icon.png) to go to the first week and last week of availability, respectively.
8. Click **Next**.
9. Copy the appointment invitation URL, and click **Next**.
    
    Your Lead or Contact records that include an email address are added to the recipient list. You can’t send an appointment invitation to Account records using the recipient list. Instead, you can share the copied URL manually.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If a record doesn’t have an email specified, the email composer doesn’t populate any entry for that record in the recipients list. If you manually change the list of recipients, the email composer doesn’t reflect their status in the actionable list.
10. If necessary, use the prompt template for the email.
    1. Click **Draft with Einstein.**
    2. In Use pre-made instructions, search for and select the custom prompt template that you want to use.
        
        The content in the body is replaced with the content defined in the custom prompt template. If you use the prompt template content, the appointment record added in the email body is taken from the template. If you change the appointment invitation record in the Related To field, it doesn’t change the template content.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
        
        Note The URL in the email template is in text format. To change it to link format, select the URL and click ![link icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_icon_link.jpg).
    3. Under Review the draft, click **Done**.
11. To send the email to the specified recipients, click **Send**, and then click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note The docket view of the email component doesn’t work for Salesforce Scheduler.
12. Click **Finish**.

#### See Also

- [Create Actionable Lists](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_lists.htm&type=5&language=en_US)
- [Create an Invitation URL Prefix for Community Sites](https://help.salesforce.com/s/articleView?id=platform.ls_create_invitation_url_prefix.htm&release=264.0.0&type=5 "To generate an appointment invitation URL, create a URL prefix first. Then enter the URL prefix in the InvitationURLPrefix flow variable of the Select Service Appointment Time flow screen component.")
- [Salesforce Scheduler Standard Flow Templates](https://help.salesforce.com/s/articleView?id=platform.ls_provided_flows.htm&release=264.0.0&type=5 "The Salesforce Scheduler standard flow templates walk users or customers through scheduling, modifying, and canceling appointments.")
- [Customize Standard Flow Templates](https://help.salesforce.com/s/articleView?id=platform.ls_customize_flows.htm&release=264.0.0&type=5 "The flows in Salesforce Scheduler are installed as standard flow templates. You can customize any of the flows to suit your business needs.")
- [Flow Screen Component: Select Actionable List Member Status](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_actionable_list_mbr_status.htm&release=264.0.0&type=5 "With this component, users can select the status for the actionable list members that are updated on the Actionable List screen.")
- [Flow Screen Component: Send Appointment Invitation URL Email](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_send_appointment_invt_url_email.htm&release=264.0.0&type=5 "With this component, users can compose an email with the generated appointment invitation URL and send the email to the selected actionable list members.")
- [Create a Salesforce Scheduler Email Prompt Template](https://help.salesforce.com/s/articleView?id=platform.ls_create_salesforce_scheduler_email_prompt_template.htm&release=264.0.0&type=5 "Save your end users time from manually writing appointment invitation emails. Create a Salesforce Scheduler Email prompt template to direct a Large Language Model (LLM) to generate personalized appointment invitations by using up-to-the-minute data from your Salesforce objects.")