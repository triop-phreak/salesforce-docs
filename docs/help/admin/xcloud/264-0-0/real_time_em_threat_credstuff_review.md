---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53969fb8bd99ae35387d0dac88afa782f1cb676b93046d5f5c3426c8a359a85d
title: Investigate Credential Stuffing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_em_threat_credstuff_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_threat_credstuff_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cfdcd0f7cf47b19533272689ba7020f340c7c14c9c4962462f05a72c1e8e091
description: Here are some tips for investigating a credential stuffing attack.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Investigate Credential Stuffing

Here are some tips for investigating a credential stuffing attack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
            Experience.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
            <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
              subscriptions.</p>
          </td>

        </tr>
      </tbody>
    </table>

Start by querying these Real-Time Event Monitoring events that provide detailed information about the attack. In particular:

- CredentialStuffingEvent and its storage equivalent CredentialStuffingEventStore track when a user successfully logs into Salesforce during an identified credential stuffing attack.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)
    
    Important If CredentialStuffingEvent contains a record, Salesforce detected a successful login from infrastructure involved in a credential attack and automatically required the user to verify their identity and reset their password. Review the user's activity around the event time to confirm whether the login was legitimate and whether any data was accessed. Then take further action, if needed.
- LoginEventStream and its storage equivalent LoginEvent track all login activity in your Salesforce org.

For example, say that your org receives a CredentialStuffingEvent. The first thing that you do is look at relevant fields of the event to get basic information about the attack, such as:

- UserId: The user’s unique ID. Use this ID to query LoginEvent for more login information.
- EventDate: When this attack occurred.
- Summary: A text summary of the event.

See the [API documentation](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_credentialstuffingevent.htm) for the full list of fields.

This sample SOQL query returns these field values.

```sql
SELECT UserId, EventDate, Summary FROM CredentialStuffingEventStore
```

You can use this type of query to identify the users in your org that were affected by the credential stuffing attack. These users may have reused their org password on other websites, or their password may follow a common pattern that isn’t strong enough. Educate your users on how they can create and manage strong passwords to protect your org.

Next, use the UserId and EventDate from the event to review the affected user’s activity. Query LoginEvent for that user’s logins around the event time, and check the source IP address, login type, and application for each one. If a login doesn’t look legitimate, review what was accessed during that session. To review, you can use ApiEvent, ReportEvent, and ListViewEvent, for example. And review the user’s connected apps and OAuth tokens. If the affected user is an integration user, check whether the flagged login came from the integration’s usual source before you reset its credentials.

Also consider improving your security with password protection. You can set password history, length, and complexity requirements. You can also specify what to do when a user forgets the password. Salesforce requires the use of multi-factor authentication (MFA) for all logins to the user interface — make sure that MFA is enabled for all your users. Finally, investigate enabling Lightning Login for password-free logins.

#### See Also

- [_Salesforce Help_: Enable Lightning Login for Password-Free Logins](https://help.salesforce.com/articleView?id=security_ll_enable.htm&language=en_US)
- [_Trailhead_: Educate Your Users to Help Protect Your Org](https://trailhead.salesforce.com/en/content/learn/modules/security_basics/security_basics_users)
- [_Salesforce Security Guide_: Set Password Policies](https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/admin_password.htm)
- [_Platform Events Developer Guide_: CredentialStuffingEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_credentialstuffingevent.htm)