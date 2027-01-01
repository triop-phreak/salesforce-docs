---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5333a6259bb8d9458adf3617c748f3ca593794b12db2d47bc99dbf78dce89597
title: Review Threat Detection Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_threat_detection_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_threat_detection_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfb42318ac7eedd84b675c557f795988877755a2a04a0bd7c130ddb6104b3a1a
description: The Threat Detection app in Security Center saves you time by aggregating information on detected threats to all your tenants in one place. From a parent tenant, see information on four types of detected events throughout your org in real time. Threat Detection uses statistical and machine learning methods powered by Event Monitoring to detect threats to your tenants. Security Center stores Threat Detection event information for 6 months
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Review Threat Detection Events

The Threat Detection app in Security Center saves you time by aggregating information on detected threats to all your tenants in one place. From a parent tenant, see information on four types of detected events throughout your org in real time. Threat Detection uses statistical and machine learning methods powered by Event Monitoring to detect threats to your tenants. Security Center stores Threat Detection event information for 6 months

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d200363e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200363e64 ">To view Security Center pages:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200363e64 ">View Security Center</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Security Center. Read about Security Insights, Data Classification, and Who Sees What Explorer in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

The Threat Detection app monitors your org for Credential Stuffing, API Anomaly, Session Hijacking, and Report Anomaly threat events. You can create an alert for any increases to the Threat Detection event count. For more information, see [Create Alerts for Security Changes.](https://help.salesforce.com/s/articleView?id=xcloud.security_center_create_alerts.htm&type=5&language=en_US) For more information on threat events, see [Threat Detection](https://help.salesforce.com/articleView?id=xcloud.real_time_em_threat_detection.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note A delay of up to 1 day can occur between the time a threat event is observed by the Threat Detection app and the actual time of the threat event.

To review Threat Detection events, first enable streaming for these Threat Detection events from Event Manager in Setup.

- API Anomaly Event
- Credential Stuffing Event
- Report Anomaly Event
- Session Hijacking Event
- Guest User Anomaly Event
- Login Anomaly Event

1. On the Summary page in the Security Center app, select the Threat Detection tile. Or under the Monitoring category in the navigation bar, click **Threat Detection**.
2. To see the detected events for a certain day, select a date in the Changes by Date field.
3. Click the Event Identifier value of an event.
    
    See information on when and where the event occurred, a summary of the event, and more.
    
    ![Event details of a detected threat](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_threat_detection_event.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example You have multiple tenants and want to see if they’ve been targeted by malicious activity. Instead of signing in to each tenant, you log in to your Security Center parent tenant and scan the Threat Detection page. You see that a few Credential Stuffing events occurred on a certain day. It’s possible that a user’s login credentials were stolen and used to gain unauthorized access. In this situation, you click the Event Identifier values and review the event information. Use this information to educate your users on how they can create and manage strong passwords.

#### See Also

- [Create Alerts for Security Changes](https://help.salesforce.com/s/articleView?id=xcloud.security_center_create_alerts.htm&release=264.0.0&type=5 "Create custom alerts to immediately learn about changes made to security settings that you care about. Alerts notify you by email or in the Salesforce app when a setting in your Security Center tenant exceeds a threshold that you set. Create as many alerts as you want so that you can stay informed of your tenant’s security posture.")
- [Use Cases for Alerts](https://help.salesforce.com/s/articleView?id=xcloud.security_center_alerts_use_cases.htm&release=264.0.0&type=5 "This page contains examples of custom alerts that you can create to monitor your tenant’s security.")