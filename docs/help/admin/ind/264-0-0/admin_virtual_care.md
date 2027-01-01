---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcfcc0e7eda76f49394f7f1b65c7f8b28de6f3cdaa51df78a8786d9f75a21100
title: Virtual Care
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_virtual_care.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c37cbcb560800d44e2f22680424feedf79be9484c1c758598ff067fcc3841df
description: With Virtual Care video visits, you can enable care from anywhere.
products:
  - Health
release: "264"
---
# Virtual Care

With Virtual Care video visits, you can enable care from anywhere.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Transportation barriers, geographic barriers, mobility barriers, and limited appointment availability are significant obstacles to obtaining healthcare. Increase access to care by enabling Virtual Care between consumers and healthcare providers. Make video visits even more convenient for patients by providing self-service scheduling, automated appointment notifications, and easy access links to the video platform.

Virtual Care requires the use of Intelligent Appointment Management. Setup requirements include setting up Provider Search, creating profiles for appointment schedulers, creating relevant records, and configuring a back-end scheduling system. For details, see [Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.set_up_intelligent_appointment_management.htm&release=264.0.0&type=5 "Scheduling and managing appointments is at the center of key patient engagement processes such as patient intake, cost estimation of services, patient education, and post-visit surveys. With the Health Cloud Intelligent Appointment Management's easy-to-use console, call center agents and care coordinators can efficiently and accurately schedule appointments.").

1. **[Get Your Org Ready for Virtual Care](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_get_your_org_ready_for_virtual_care.htm&release=264.0.0&type=5)**  
    Before you set up Virtual Care, enable and configure the required supporting features.
2. **[Amazon Account Requirements](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_bring_your_own_amazon_account.htm&release=264.0.0&type=5)**  
    Virtual Care uses Amazon EventBridge API Destinations to connect events from Amazon Chime SDK to Salesforce Platform Events. Use your own Amazon Account to set up Virtual Care.
3. **[Virtual Care Availability by Country](https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_country_availability.htm&release=264.0.0&type=5)**  
    Virtual Care is available in specific countries.
4. **[Enable Video Calls](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_enable_video_calls.htm&release=264.0.0&type=5)**  
    Enable Video Calls so that you can set up video appointments.
5. **[Connect Amazon to Salesforce](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_connect_amazon_to_salesforce.htm&release=264.0.0&type=5)**  
    Create a connected app to connect Amazon to Salesforce. A connected app is a framework that enables an external application to integrate with Salesforce using APIs and standard protocols such as OAuth.
6. **[Configure External Video Service](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_configure_external_video_service.htm&release=264.0.0&type=5)**  
    Virtual Care integrates with Amazon Web Services (AWS) Chime SDK to offer your users an easy-to-use, feature-rich video platform. You must work with your AWS admin to complete the integration.
7. **[AWS Region Setting Guidelines for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_aws_region_setting_guidelines_for_health_cloud.htm&release=264.0.0&type=5)**  
    Virtual Care includes the ability to select multiple regions to meet your relevant security, data storage, and governmental requirements. We recommend using the provided region suggestions.
8. **[Create a Named Credential for Virtual Care](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_create_a_named_credential.htm&release=264.0.0&type=5)**  
    Create a named credential to specify the URL of an AWS Chime callout endpoint and its required authentication parameters. Then specify the named credential as a callout endpoint to let Salesforce handle all authentication to AWS Chime.
9. **[Add Video Appointment Types](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_add_video_appointment_types.htm&release=264.0.0&type=5)**  
    To differentiate video calls from other types of service appointments, add Video picklist values to the Default Appointment Type Picklist.
10. **[Configure Video Visits](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_configure_video_visits.htm&release=264.0.0&type=5)**  
    Now that you have connected the AWS account to Salesforce, you can configure the Video Visit utility. Input the appointment types that use the video feature, choose a transcription type, and provide the storage place for transcripts.
11. **[Enable Transcription of Video Visits](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_transcription.htm&release=264.0.0&type=5)**  
    Video Calls use Amazon Transcribe or Amazon Transcribe Medical to provide real-time audio transcriptions. Displaying the transcribed text captions in the video interface improves accessibility.
12. **[Add the Video Call Component to the App Utility Bar](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_add_video_call_component_to_app_utility_bar.htm&release=264.0.0&type=5)**  
    Make it easy for your users to join a video call by adding the video call component to the Salesforce utility bar.
13. **[Add Users to a Multi-Participant Call](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_add_users_to_a_multi_participant_call.htm&release=264.0.0&type=5)**  
    Coordinate patient care among providers or discuss care with a patient’s family members by allowing up to eight participants into a Virtual Call. To include Salesforce users, simply add them to service appointments. To add guest users, share the emailed meeting link.
14. **[Create a Flow for Appointment Emails with Calendar Invites in Virtual Care](https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_flow_calendar_file.htm&release=264.0.0&type=5)**  
    Create a custom record-triggered flow to call an invocable action that adds a calendar file (.ics) to an appointment email. The attendance rate for Virtual Care appointments improves when a calendar invite is included in the appointment email.
15. **[Virtual Care Self Service](https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_self_service.htm&release=264.0.0&type=5)**  
    Make Video Visits even more convenient for patients by creating an Experience Cloud site with self-scheduling. Provide an intuitive video platform, automated appointment notifications, and easy access links for authenticated and guest users.