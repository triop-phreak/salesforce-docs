---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 640add1a3de51773fb2e6f0e200682b517b7ef224c7697624c4003fbd60f510d
title: Set Up Managed Emergency Calling with Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_e911_compliance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_e911_compliance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56139ac67cc84c393fc7e913f21afb88470eb12480104af4f045be71ea48e9bc
description: Meet essential compliance and safety standards, giving your service reps the ability to contact 911 emergency services directly from their workstation in any crisis. While the call is routed to either the nearest Public Safety Answering Point (PSAP) or Emergency Call Center, the system simultaneously notifies your organization's internal emergency response team for a swift and coordinated reaction.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Managed Emergency Calling with Salesforce

Meet essential compliance and safety standards, giving your service reps the ability to contact 911 emergency services directly from their workstation in any crisis. While the call is routed to either the nearest Public Safety Answering Point (PSAP) or Emergency Call Center, the system simultaneously notifies your organization's internal emergency response team for a swift and coordinated reaction.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106853e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106853e72 ">To enable e911 services:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106853e72 ">
              <p>Agentforce Contact Center Admin (Salesforce Voice) permission set </p>
              <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

The Emergency Calling Services (e911) configuration on this page applies only to orgs using RedSky as the emergency calling provider. Completing these steps creates and manages your emergency calling setup on the RedSky system.

If your org uses Bring Your Own Carrier telephony, this configuration doesn't apply to the org. e911 calls placed through Bring Your Own Carrier numbers aren't routed to RedSky or through the RedSky-based PSAP/Emergency Call Center flow described in this article. They're treated as standard outbound calls and routed through your carrier's normal call routing, without RedSky location tracking, PSAP-based routing, or internal emergency-team alerting.

To handle emergency calls from Bring Your Own Carrier numbers, work with your carrier to set up an external provider for emergency calls.

## Set Up e911

Enable reps to contact 911 emergency services. This process creates an org on the RedSky system and adds you as an admin.

After you turn on e911 services in your org, you can’t turn it off.

1. From Setup, use Quick Find to open **Emergency Calling Services**.
2. Turn on **e911 Calling Services**.
3. Accept the terms of use. You get an email with instructions to reset your credentials on RedSky.
4. After you reset your credentials, [create accounts for other admin](https://resources.e911cloud.com/help/RedSky/E911_Anywhere_HM_Customer_Admin_Guide/Configuration.htm) users, and assign admin permissions.

## Limitations

Emergency calls placed through your org are handled differently than traditional phone services because VoIP calls can be made from anywhere the org user can access the internet. Org users must update their location information in the portal because emergency calls are routed to the nearest PSAP for that location. The user must provide their location and call-back number to the operator who answers the emergency call. Emergency calling functionality is currently only supported in the US and Canada. Users who aren't located in the US and Canada who place emergency calls will not be routed through their local operators.

Emergency calling will not work in certain circumstances, including but not limited to the following:

- If the equipment used to make calls fails, malfunctions, or isn't configured properly.
- If the user has a power outage, suspension, disconnection of internet services, or is using a device that no longer has power.
- If your service has been suspended or terminated.
- If the user fails to provide updated or inaccurate location information prior to placing an emergency call.

Consider providing your org users an alternate means or process for accessing emergency calling services, including providing access to traditional phone services for the purpose of placing emergency calls. Salesforce, nor its affiliates, are not liable for any damages resulting from an emergency call or the inability to place or complete an emergency call by using our services.

## Add Service Rep Information to RedSky

Create a .csv file of all service reps with emergency information and then upload that to RedSky. Org users aren't automatically synced with RedSky and must be done manually by the admin.

1. From Setup, use Quick Find to open **Emergency Calling Services**.
2. From the Export Users section, click **Download**. A .csv file is downloaded with names for all users in your org.
3. Edit the .csv file to delete any users that you don’t want to send to RedSky. Add more user information in the file, like email address, first name, last name, phone number, and call back number which is helpful for emergency services during a crisis.
4. Save your changes.
5. Import this [data to RedSky](https://resources.e911cloud.com/help/RedSky/E911_Anywhere_HM_Customer_Admin_Guide/Importing.htm?rhhlterm=upload%20uploaded%20csv&rhsearch=upload%20csv). The user details in the file are used to create a corresponding user in the RedSky environment and associated with the information that you’ve included in the file. An email is sent to all the users with login credentials and instructions to install the MyE911 desktop client.
6. To customize this email, see [Alert and Email Templates](https://resources.e911cloud.com/help/RedSky/E911_Anywhere_HM_Customer_Admin_Guide/Configuration.htm).
7. To add a single user directly in RedSky, see [Add a User](https://resources.e911cloud.com/help/RedSky/E911_Anywhere_HM_Customer_Admin_Guide/Configuration.htm).

If you upload a new set of data to RedSky, accounts are created only for new users added.

## Configure Alerts to Internal Response Teams

Send email or SMS alerts to internal teams (or even specific buildings or floors) during an emergency call .

To set up alerts, see [Alert and Email Templates](https://resources.e911cloud.com/help/RedSky/E911_Anywhere_HM_Customer_Admin_Guide/Configuration.htm).

## Install Desktop Client or Use Browser-Based Client

Reps can install the desktop client or use the browser-based client to add location information so the operator can access it if there is an emergency. 

When your location information is available, emergency calls are automatically routed to the nearest PSAP. If you haven’t entered a valid location or installed the MyE911 client, the call is routed to the Emergency Call Center.

1. Install the e911 desktop client for [Windows](https://resources.e911cloud.com/help/RedSky/MyE911_User_Guide_Windows/Installation.htm) or [Mac](https://resources.e911cloud.com/help/RedSky/MyE911_User_Guide_Windows/Installation.htm).
2. Add a personal location and [set it to your current location](https://resources.e911cloud.com/help/RedSky/MyE911_User_Guide_Windows/My_Location/Adding_a_Personal_Location_and_Setting_It_to_Your_Current_Location.htm).

The [browser-based client](https://resources.e911cloud.com/help/RedSky/MyE911_User_Guide_macOS/MyE911_Lite/User_Authentication.htm) also supports virtual desktops and virtual private networks (VPN). Reps must login to the browser-based client and then always keep the tab open on their system. We recommend installing and using the desktop client.

## Reset Password and Update Information

Manage information that you want to share with emergency operators.

1. After the admin creates users on RedSky, an email is sent to all the users with login credentials
2. Users must change their password on the first login.
3. Update any information in your profile.

## Update Callback Number

Set your callback number so emergency services have your information if there is an emergency. 

If reps are working from a new location or don’t have access to their regular callback number, they can update their callback number from the desktop client or the browser-based client. For instructions, see [Horizon Assist Portal](https://resources.e911cloud.com/help/RedSky/Horizon_Assist_Integration_and_User_Guide/Horizon_Assist_Portal.htm).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Make sure you provide a valid callback number. If your callback number isn't updated, it delays routing your call to PSAP.

## View Reports

Download and run reports on demand or schedule them in advance as needed

To see available reports, go to [RedSky reports](https://resources.e911cloud.com/help/RedSky/E911_Anywhere_HM_Customer_Admin_Guide/Reports.htm).