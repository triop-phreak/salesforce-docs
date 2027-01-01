---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6b5d68d166d76054d8f8308e5ca0264e0e3c19afd3a17e27104992b58e65ec8
title: Logging In to Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_sign_in.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_sign_in.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b17473fc39a0a970dfd27dc7d5e9cb77710dc9939ef9286fdf85ac64b472d796
description: Log in to Regrello by using your invite email, and learn when you need to log in and when you don't need to log in.
products:
  - Cross Cloud
release: "264"
---
# Logging In to Regrello

Log in to Regrello by using your invite email, and learn when you need to log in and when you don't need to log in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d29545e34">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d29545e34 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

Regrello is invite-only. Only users added by another user can access the workspace. Users can’t sign up directly.

## When Logging In Is Necessary

Not everything in Regrello requires logging in to the workspace. Completing a task by email or web form, such as approving an item or filling out information, works without logging in. When a task is assigned to you, you receive an email with instructions for completing it without logging in.

Logging in is required for features such as viewing the Home Page, creating blueprints, managing users, and granting access levels.

## Logging In for the First Time

When you're added to Regrello, you receive a Welcome to Regrello email. Click **Accept Invite** and follow the prompts to complete sign-in setup. Regrello supports two log in methods.

Password

Create a password to use with your email address. Your password must be at least 15 characters and include at least 3 of these: lowercase letters, uppercase letters, numbers, and special characters. Your organization’s Salesforce org may use a different password policy. Contact your Salesforce Admin if you have questions about requirements.

SSO (Single Sign-On)

Log in by using your organization’s identity provider. SSO is configured in your Salesforce org. If SSO is enabled for your workspace, you're redirected to your organization’s login page when you log in.

Each user account is tied to one log in method. To log in after the first time, go to your workspace URL and log in with your chosen method.

If you can’t find your invite email, go to the login page and click **Resend email invite**, then enter your email address and click **Send**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note You can also log in for a web form.

## Session Timeout

By default, Regrello signs you out after 2 hours of inactivity. Your Salesforce Admin can configure the session timeout for your organization in the Salesforce org.

## Device Verification

When you log in from an unrecognized device, Regrello follows Salesforce device verification requirements and sends a verification email, if that's how your org is set up. Device verification is required only one time per device.

## ActionGuard Verification

Regrello uses ActionGuard to protect task links in notification emails from being consumed by email security scanners. If you see an ActionGuard verification page when you click a task link, confirm that you’re a human user to proceed to your task.

## Getting Help

If you have trouble signing in or receiving your invite email, contact your workspace admin or Regrello admin. For further assistance, contact Salesforce support at [agentsupplychain@salesforce.com](mailto:agentsupplychain@salesforce.com).

#### See Also

- [Get Started with Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_get_started.htm&release=264.0.0&type=5 "Regrello automates structured business processes by using blueprints, workflows, and AI agents. Learn the concepts and set up your workspace for the first time.")