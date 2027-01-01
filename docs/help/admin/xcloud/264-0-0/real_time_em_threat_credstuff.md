---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dda2a1b50ddd71ea3425c48797c8ee432d98f50f3ad09e463bf04a0a857ba911
title: Credential Stuffing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_em_threat_credstuff.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_threat_credstuff.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87da0962e7372abe5bffab5e4851a8a54379e2161a576f3e24c3eea4996db2dc
description: Credential stuffing is a type of cyber attack that uses stolen account credentials. It’s closely related to password spraying, where attackers try a few common passwords against many accounts, and to brute force attacks, where attackers repeatedly guess the password for a single account. Attackers obtain large numbers of usernames and passwords through data breaches or other types of cyber attacks. They then use these credentials to gain unauthorized access to user accounts through large-scale automated login requests against a web application such as Salesforce.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Credential Stuffing

Credential stuffing is a type of cyber attack that uses stolen account credentials. It’s closely related to password spraying, where attackers try a few common passwords against many accounts, and to brute force attacks, where attackers repeatedly guess the password for a single account. Attackers obtain large numbers of usernames and passwords through data breaches or other types of cyber attacks. They then use these credentials to gain unauthorized access to user accounts through large-scale automated login requests against a web application such as Salesforce.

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

Salesforce analyzes login traffic across its platform to identify sources that show automated attack behavior. Examples include many failed logins across many accounts (credential stuffing), many accounts tried with common passwords (password spraying), and repeated password guessing against a single account (brute force). Because this analysis spans all Salesforce customers, an attack can be identified even when only a small part of it targets your org. When a user logs in successfully from a source identified this way, Salesforce treats the account as at risk.

When we detect a successful login from a source that shows automated attack behavior, we pose an identity challenge to the affected user. If the user successfully completes that challenge, they're required to change their password before accessing Salesforce again.

Users who log in only through the API or an integration can’t complete an identity challenge interactively. If an integration user is affected, the integration stops authenticating until an admin resets that user’s credentials.

All Salesforce customers get this threat mitigation. However, Event Monitoring customers can get granular visibility into these attacks by using the CredentialStuffingEvent object. These customers can then collect information about these events as Salesforce detects them and send notifications to other users in Salesforce.

- **[Investigate Credential Stuffing](https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_threat_credstuff_review.htm&release=264.0.0&type=5)**  
    Here are some tips for investigating a credential stuffing attack.