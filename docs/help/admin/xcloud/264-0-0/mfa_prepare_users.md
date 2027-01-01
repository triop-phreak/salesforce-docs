---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 875586b03fa86328a733698c0369839c5c2f45a755592bab41ad3ba2ade3cc78
title: Prepare Your Users for MFA
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mfa_prepare_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mfa_prepare_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6589291cef939872ab8a69a8ba2f0a12deab900991e03196a90e89a34d06003
description: Most people these days are familiar with some form of multi-factor authentication (MFA). But don't assume your users are going to intuitively appreciate the value of MFA, or feel comfortable completing MFA registration when they log in, without some advance awareness and preparation. Whether you're launching a new production org where MFA is on by default, turning on MFA in an org that didn't previously use it, or adding MFA to your single sign-on (SSO) process, ensure that your users are trained for MFA ahead of time. A simple change management plan goes a long way in delivering a smooth onboarding experience.
products:
  - Security
release: "264"
---
# Prepare Your Users for MFA

Most people these days are familiar with some form of multi-factor authentication (MFA). But don't assume your users are going to intuitively appreciate the value of MFA, or feel comfortable completing MFA registration when they log in, without some advance awareness and preparation. Whether you're launching a new production org where MFA is on by default, turning on MFA in an org that didn't previously use it, or adding MFA to your single sign-on (SSO) process, ensure that your users are trained for MFA ahead of time. A simple change management plan goes a long way in delivering a smooth onboarding experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

We recommend a change management strategy that uses some or all of these activities.

- [Communication](https://help.salesforce.com/s/articleView?id=xcloud.mfa_prepare_users.htm&release=264.0.0&type=5)
- [Advance training](https://help.salesforce.com/s/articleView?id=xcloud.mfa_prepare_users.htm&release=264.0.0&type=5)
- [Self-service onboarding](https://help.salesforce.com/s/articleView?id=xcloud.mfa_prepare_users.htm&release=264.0.0&type=5)
- [Support when MFA goes into effect](https://help.salesforce.com/s/articleView?id=xcloud.mfa_prepare_users.htm&release=264.0.0&type=5)

## Engage Users with Communication

Promote MFA awareness by communicating with your Salesforce users before they have to log in with it, and use multiple channels so you're sure to reach everyone. Explain what MFA is, what users must do to be ready for it, and where they can find instructions and support. Address why your users should care by reinforcing the idea that MFA is an important safeguard for their accounts, their data, and their customers' well-being. Sharing these types of details ahead of time can head off user resistance.

Here are a few ideas for engaging your users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:28.57142857142857%"> <col style="width:71.42857142857143%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Communication Forum</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Create a central place, such as a Slack channel or Chatter group, for announcements, questions and answers, and peer collaboration.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Email Campaign</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Build awareness by sending emails that let users know MFA is required for Salesforce and that provide "how-to" guidance so they're prepared to register for, and log in with, MFA.</td></tr></tbody></table>

## Train Users on MFA Fundamentals

Providing some formal training on MFA fundamentals gives users confidence on what they're supposed to do, when they must do it, and how they can get help if they get stuck.

There are several training approaches you can take.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:28.57142857142857%"> <col style="width:71.42857142857143%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>On-Demand Training</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Create resources, such as a video, that users can access on their own time. If you're deploying Salesforce Authenticator as a verification method, consider sharing this <a href="https://salesforce.vidyard.com/watch/JyZ_mibupf6sOzMwvhtA3g" target="_blank">video tutorial from Salesforce</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>In-Person Training</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Set up real-time training opportunities, like webinars or lunch-and-learn sessions.</td></tr></tbody></table>

Cover these details in your training materials.

- What MFA is and why it's important for your company and your customers.
- The verification methods that you're supporting, and the steps for users to register them.
- How to log in using each of the verification methods that you're supporting.
- How long a user's session stays active after they log in, and how to reauthenticate if their session expires.
- Where to get help if users have problems registering a method, logging in, or if they forget or lose their verification method.

## Distribute Onboarding Materials

Training is important, but busy people probably won't remember everything they learned. Onboarding materials can help people get up and running on their own (and reduce calls to your support team).

Consider creating a quick start web page or a laminated cheat sheet that you can distribute to users before they have to log in with MFA. Focus on the step-by-step instructions for acquiring, registering, and logging in with the verification methods that are available in your implementation. Explain how users can get help if they're stuck or confused.

## Support Users When MFA Goes Into Effect

Prepare your support team to help users when MFA is in effect. Develop processes and documentation to quickly resolve problems that people can encounter as they start using MFA. For example:

- Deflect tickets or support team calls by creating self-help materials with troubleshooting information for the most common issues that users encounter when new to MFA.
- Hold office hours for a week or so after MFA is turned on. Make sure the people who staff these sessions are trained and can access your MFA troubleshooting documentation.
- Establish an SOS process for execs and business users who need priority help if they run into access problems.