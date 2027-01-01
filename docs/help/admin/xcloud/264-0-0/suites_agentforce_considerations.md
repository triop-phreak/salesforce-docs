---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a431a967158719ede2c2fb0b651c264ca36f550a9c3d2b38dc76678f2dc6a41
title: Considerations and Limits for Agentforce and Generative AI in Salesforce Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/suites_agentforce_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.suites_agentforce_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 694e99e86b87f24cb42a472d2b2f002b25c1418500c945fa026556dd129ea330
description: Before using Agentforce Coworker and generative AI for Salesforce Suites, make sure you review key factors that can affect your implementation and usage.
products:
  - Cross Cloud
release: "264"
---
# Considerations and Limits for Agentforce and Generative AI in Salesforce Suites

Before using Agentforce Coworker and generative AI for Salesforce Suites, make sure you review key factors that can affect your implementation and usage.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Agentforce Coworker and generative AI considerations and limits">
      <caption>Agentforce Coworker and generative AI considerations and limits</caption>
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2699e39">CONSIDERATION</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2699e42">DETAIL</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="CONSIDERATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e39 ">
            <p style="margin-bottom:0;">Supported Large Language Models (LLMs)</p>
          </td>

          <td data-label="DETAIL" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e42 ">
            <p style="margin-bottom:0;">OpenAI</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CONSIDERATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e39 ">
            <p style="margin-bottom:0;">Supported languages</p>
          </td>

          <td data-label="DETAIL" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e42 ">
            <p style="margin-bottom:0;">English (US/UK), French, German, Italian, Japanese, Spanish, Spanish (Mexico),
              Portuguese (Brazil), Chinese, Korean, Dutch, Russian</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CONSIDERATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e39 ">
            <p style="margin-bottom:0;">Consumption-based pricing</p>
          </td>

          <td data-label="DETAIL" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e42 ">
            <p style="margin-bottom:0;">No consumption-based costs for Salesforce Suite customers using Agentforce.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CONSIDERATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e39 ">
            <p style="margin-bottom:0;">Usage limits</p>
          </td>

          <td data-label="DETAIL" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e42 ">
            <p>Agentforce Coworker: 4.15k tokens per hour (approx 12 queries) | 6,25 million
              tokens per month (approx 174 queries per month).</p>
            <p>Trial orgs have limits of 75k tokens per hour and 350k tokens per month.</p>
            <p>Employee Agent: 1.5 million tokens per hour | 27 million tokens per month.</p>
            <p style="margin-bottom:0;">If you reach a limit, agent responses temporarily pause and automatically resume at
              the start of the next hourly or monthly cycles. Users who exceed a limit will see a
              generic “Something went wrong. Try again” error. Wait an hour before trying again,
              or contact Salesforce about increasing your limits.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CONSIDERATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e39 ">
            <p style="margin-bottom:0;">Agentforce features</p>
          </td>

          <td data-label="DETAIL" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e42 ">
            <p>Agentforce Coworker has access to all features included with Salesforce
              Suites.</p>
            <p>Upgrade to Enterprise Edition or higher for access to Agent Builder
              and Prompt Builder.</p>
            <p>To turn off Coworker, be sure you are assigned the Agentforce Coworker Admin permission set. Go
              to Advanced Setup. Then go to Permission Sets. Click the Agentforce Coworker Admin
              permission set and then assign the permission set to yourself. Then enter
              <kbd>Coworker</kbd> in the Search box and then click <strong class="uicontrol">Get
                Started with Agentforce Coworker</strong>. Click the toggle at the top of the
              page.
            </p>
            <p>Agent Actions is on by default with Coworker in Suites. This setting
              lets Coworker edit records. To disable record editing by Coworker, go to Advanced
              Setup. Enter Coworker in the Search box and then click <strong class="uicontrol">Get Started with
                Agentforce Coworker</strong>. In the Manage Data section, uncheck
              <strong class="uicontrol">Agent Actions</strong> on the Salesforce row.
            </p>
            <p style="margin-bottom:0;">Third party data
              ingestion for Agentforce Coworker is not supported in Starter Suite and Pro Suite
              Editions. An error message will appear in Coworker Advanced Setup under ‘Manage
              Data’ for Starter Suite and Pro Suite customers. The Coworker Skills feature is not
              supported in Starter Suite and Pro Suite editions.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CONSIDERATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e39 ">
            <p style="margin-bottom:0;">Actions</p>
          </td>

          <td data-label="DETAIL" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e42 ">
            <p>Salesforce Suites provides a targeted set of actions. Upgrade to Enterprise Edition
              or higher to access more actions.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=xcloud.suites_agentforce_actions.htm&amp;release=264.0.0&amp;type=5" title="Actions are how agents and generative AI get things done. For example, if a user asks an agent for help with writing an email, the agent launches the action that drafts and revises the email and grounds it in your relevant data.">Delivered Actions for Salesforce Suites</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CONSIDERATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e39 ">
            <p style="margin-bottom:0;">Access to third-party data</p>
          </td>

          <td data-label="DETAIL" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e42 ">
            <p style="margin-bottom:0;">Agentforce Coworker can’t consume third-party data in Suites Editions.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CONSIDERATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e39 ">
            <p style="margin-bottom:0;">Protected health information</p>
          </td>

          <td data-label="DETAIL" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e42 ">
            <p style="margin-bottom:0;">The features included with Agentforce for Suites are not covered by the Business
              Associate Addendum Restrictions. You may not enable any Agentforce or generative AI
              features that could result in the submission or use of protected health
              information.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CONSIDERATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e39 ">
            <p style="margin-bottom:0;">Custom user profiles</p>
          </td>

          <td data-label="DETAIL" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e42 ">
            <p>If you’ve created a custom user profile, you must add the required AI licenses
              (PSLs) and Permission Sets to the profile.</p>
            <p>For more information about managing permissions, see:</p>
            <ul>
              <li>The 'Permissions Needed to Use Agentforce and Generative AI' section of <a href="https://help.salesforce.com/s/articleView?id=xcloud.suites_agentforce_understanding.htm&amp;release=264.0.0&amp;type=5" title="Conversational AI tools, like Agentforce Coworker and Agentforce, help you manage business tasks, surface key insights, and prep for meetings more efficiently. Use plain language to describe what you're looking for and these tools instantly pull up the information you need. Generative AI uses your data to automatically create brand-new content, such as personalized emails and account summaries.">Get to Know AI Features for Salesforce Suites</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&amp;type=5&amp;language=en_US" target="_blank">Assign a Permission Set License to a
                  User</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Permission Set Assignments</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="CONSIDERATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e39 ">
            <p style="margin-bottom:0;">Supported browsers</p>
          </td>

          <td data-label="DETAIL" class="slds-cell-wrap" style="vertical-align:top;" headers="d2699e42 ">
            <p style="margin-bottom:0;">Google Chrome, Mozilla Firefox, Microsoft Edge, Apple Safari</p>
          </td>

        </tr>
      </tbody>
    </table>