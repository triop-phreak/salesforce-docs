---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0563d9ff1a46a2c256dbe6d3ad77d8d65cc75c9714fe0ad67e93b28631811870
title: CredentialStuffingEventStore Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/et_security_policy_types_credentialstuff.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_credentialstuff.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: accf62814e87db5cfa15603ce1fe1b374c4941f9f94ab54b50e0b14271ad9d5c
description: Credential stuffing event policies monitor when a user successfully logs into Salesforce during an identified credential stuffing attack. Credential stuffing refers to large-scale automated login requests using stolen user credentials.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# CredentialStuffingEventStore Policies

Credential stuffing event policies monitor when a user successfully logs into Salesforce during an identified credential stuffing attack. Credential stuffing refers to large-scale automated login requests using stolen user credentials.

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

## Policy at a Glance

  
| Object | Conditions Available in Condition Builder | Actions |
| --- | --- | --- |
| CredentialStuffingEventStore | AcceptLanguage, LoginUrl, Score, SourceIp, UserAgent, UserId, Username | Notifications |

## What You Can Do with It

Create a policy that can:

- Send you an email when Salesforce detects that a user from a specific IP address successfully logged into your org during a credential stuffing attack.
- Generate an in-app notification when Salesforce detects a login from a specific page, such as `login.salesforce.com` or `MyDomainName.my.salesforce.com`, during a credential stuffing attack.