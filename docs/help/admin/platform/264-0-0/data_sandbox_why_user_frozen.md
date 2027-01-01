---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f17e92267885ddcf715fedc6f9ead804c353d8d2e767af9834637fa8f5482073
title: Sandbox Login Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_why_user_frozen.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_why_user_frozen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 744d39b8b7e817eba624a2513ed36c8b13c043998710150038f77c35f94de686
description: Learn how to troubleshoot the most common reasons why users can’t log in to a sandbox.
products:
  - Salesforce Platform
release: "264"
---
# Sandbox Login Troubleshooting

Learn how to troubleshoot the most common reasons why users can’t log in to a sandbox.

## User Account Issues

Resolve login issues caused by a problem with the user’s account.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_tip.png)

Tip A frozen user is a common reason for sandbox login issues. As part of good application lifecycle management governance, be sure to include information about who needs access to your sandboxes in your project documentation. Be sure that sandbox users understand that they’ll be frozen if they don’t log in to the sandbox within the first 60 days that their user was granted access.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14541e47">Reason</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14541e50">Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Reason" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e47 ">The user is frozen because an admin froze the user in the sandbox.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e50 "><a href="https://help.salesforce.com/s/articleView?id=platform.users_freeze.htm&amp;type=5&amp;language=en_US" target="_blank">Unfreeze the affected user</a>. To avoid
              future sandbox login issues, tell users that you plan to remove their sandbox access
              (freeze them), or inform them after they’re frozen.</td>
          </tr>
          <tr class="">
            <td data-label="Reason" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e47 ">The user is frozen because they aren’t part of the public group used to determine access when creating or refreshing the sandbox.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e50 "><a href="https://help.salesforce.com/s/articleView?id=platform.users_freeze.htm&amp;type=5&amp;language=en_US" target="_blank">Unfreeze the affected user</a>. Add the relevant
              users to the public group, so that they're included during the next sandbox refresh.
              See <a href="https://help.salesforce.com/s/articleView?id=platform.data_sandbox_selective_access.htm&amp;language=en_US&amp;type=5" target="_blank">Determine Who Has Sandbox Access</a>.</td>
          </tr>
          <tr class="">
            <td data-label="Reason" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e47 ">The user is frozen due to inactivity because they didn’t log in to the sandbox within 60 days of the sandbox being created, refreshed, or cloned.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e50 "><a href="https://help.salesforce.com/s/articleView?id=platform.users_freeze.htm&amp;type=5&amp;language=en_US" target="_blank">Unfreeze the affected user</a>. To avoid future
              sandbox login issues, make sure to provide sandbox access when users require it and
              not too far ahead of time. See <a href="https://help.salesforce.com/s/articleView?id=platform.data_sandbox_inactive_user_freezing.htm&amp;language=en_US&amp;type=5" target="_blank">Inactive User Freezing</a>.</td>
          </tr>
          <tr class="">
            <td data-label="Reason" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e47 ">
              <p>The user is frozen because their account was frozen in the source org before the sandbox was
                created, cloned, or refreshed. </p>
              <p style="margin-bottom:0;">For new or refreshed sandboxes, the source org is
                production. For cloned sandboxes, the source org is another sandbox.</p>
            </td>

            <td data-label="Resolution" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e50 "><a href="https://help.salesforce.com/s/articleView?id=platform.users_freeze.htm&amp;type=5&amp;language=en_US" target="_blank">Unfreeze the affected user</a>. To avoid future
              sandbox login issues, make sure that the user is active in the source of the sandbox
              prior to the next refresh or clone. </td>
          </tr>
          <tr class="">
            <td data-label="Reason" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e47 ">The user doesn’t exist in the sandbox because they didn’t exist in the source org at the time that the sandbox was created.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e50 "><a href="https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&amp;type=5&amp;language=en_US" target="_blank">Add the user to the sandbox</a>. To avoid future
              sandbox login issues, make sure that the user exists in the source of the sandbox
              prior to the next refresh or clone.</td>
          </tr>
        </tbody>
      </table>

## Unavailable Sandbox

Resolve login problems caused by an issue with the sandbox.

 
| Reason | Resolution |
| --- | --- |
| The sandbox expired after 180 days of inactivity. | [Create a new sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_create.htm&type=5&language=en_US). To prevent the sandbox from expiring, make sure that at least one user logs in to the sandbox every 180 days. |
| The sandbox was deleted after its refresh interval. | [Create a new sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_create.htm&type=5&language=en_US). To avoid future sandbox login issues, make sure to notify users when sandboxes are deleted or refreshed. |
| The sandbox wasn’t activated after a refresh. | Confirm if the sandbox refresh has been activated and that the sandbox status is Completed. |

## Login Errors

Resolve errors while logging in to a sandbox.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14541e202">Reason</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14541e205">Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Reason" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e202 ">The incorrect username was entered.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e205 ">
              <p>Confirm that the format of the sandbox username is correct. A sandbox username
                is the production username with the sandbox name appended at the end. </p>
              <p>For
                example, if a username for a production org is user1@acme.com, and the sandbox is
                named “test,” the modified username to log in to the sandbox is
                user1@acme.com.test.</p>
              <p style="margin-bottom:0;">In some cases, the username might be appended with
                extra characters to make them unique. The Salesforce admin can check usernames
                from Setup within the sandbox environment.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Reason" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e202 ">The incorrect password was entered.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e205 ">
              <p>Confirm that the password entered is the same as the user’s password for the
                source org at the time of the sandbox creation. </p>
              <p style="margin-bottom:0;">You can reset your password by
                following the Forgot Your Password workflow. If you don’t receive the email from
                this workflow, the Salesforce admin can check the email address associated with
                the user in the sandbox. </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Reason" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e202 ">The sandbox is configured with single sign-on (SSO) and logging in with a username and password isn’t permitted. </td>

            <td data-label="Resolution" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e205 ">Enable sandbox login with a username and password, or set up the sandbox with SSO.</td>
          </tr>
          <tr class="">
            <td data-label="Reason" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e202 ">The sandbox URL is incorrect.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14541e205 ">Confirm that the URL matches the URL in the email sent when the sandbox was created and completed.</td>
          </tr>
        </tbody>
      </table>