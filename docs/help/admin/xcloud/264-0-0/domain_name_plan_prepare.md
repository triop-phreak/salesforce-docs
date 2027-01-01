---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9acbd9679b28054063459b3abdfdeece5c1fedf20f30a1b07149fcbfd3b8129a
title: Prepare for and Schedule a My Domain Change
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_plan_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c61ef3236dd3abcc3040e0356ad765cfb31ae6fabba92a5e47adb22505cb6ab
description: "To prepare for a My Domain change, first gather the key information: the required updates, testing, and participants. Then review the deployment process for a My Domain change, identify your testing environment, and schedule your testing and production deployment."
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Prepare for and Schedule a My Domain Change

To prepare for a My Domain change, first gather the key information: the required updates, testing, and participants. Then review the deployment process for a My Domain change, identify your testing environment, and schedule your testing and production deployment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Enhanced domains were enforced in Winter ’24. For more information, see [Enhanced Domains Timeline](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced_timeline.htm&release=264.0.0&type=5 "To prevent disruption for your customers and users, review the enhanced domains timeline and prepare for upcoming changes. Redirections for legacy host names stopped in production and demo orgs in Spring ’26. And in Winter ’27, Salesforce ends support for API traffic that uses an incorrect instanced URL."). To assist customers who continue to test after deploying enhanced domains, this topic includes steps that are specific to that change.

## Determine the Scope

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151015e98">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151015e101">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e98 ">Learn about enhanced domains</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e101 ">
              <p>If your My Domain change includes enhanced domains, review <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced.htm&amp;release=264.0.0&amp;type=5" title="Enhanced domains are the current version of My Domain that meets the latest browser requirements. With enhanced domains, all URLs across your org contain your company-specific My Domain name, including URLs for your Experience Cloud sites, Salesforce Sites, Visualforce pages, and content files. This feature changed domain suffixes (the part after the My Domain name) to meet the latest security standards. With no instance names, enhanced My Domain URLs are easier for users to remember and don’t change when your org is moved to another Salesforce instance. Because enhanced domains meet the latest browser requirements, this feature was enforced in Winter ’24.">Enhanced Domains</a> and the <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced_considerations.htm&amp;release=264.0.0&amp;type=5" title="Before you enable and deploy enhanced domains, understand the prerequisites. Learn about how URLs, including public-facing URLs, change across your org with enhanced domains. Review recommendations for preserving access to your org during the change, learn about redirections, and understand how enhanced domains improve your Experience Cloud sites.">considerations for
                  enhanced domains</a>. You can also watch the <a class="doc_video_link" href="https://salesforce.vidyard.com/watch/4b7gZyqBDXboC7Jz69aMqS?" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img class="doc_video_play_button" style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/play_btn.png" alt="video icon"></span><span class="doc_video_title">enhanced domains video</span></a>.</p>
              <p style="margin-bottom:0;">To get the
                latest updates and ask questions about this feature, join the <a href="https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000kF9qSAE" target="_blank">My Domain and Enhanced Domains</a> Trailblazer
                Community group.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e98 ">Review the My Domain provisioning and deployment process</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e101 ">When you save a change to your My Domain name, Salesforce provisions the new
              URLs before you can deploy them to your users. To learn about how each step of the
              process impacts your users’ access to Salesforce and why it’s important to test
              these changes in a sandbox, <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_setup.htm&amp;release=264.0.0&amp;type=5" title="Understand the provisioning and deployment process when you deploy a change to your org’s My Domain. Learn about how each step of the process impacts your user’s access to Salesforce and why it’s important to test these changes in a sandbox.">review the
                process</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e98 ">Determine the host names that change</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e101 ">Review the <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_app_url_changes.htm&amp;release=264.0.0&amp;type=5" title="Your My Domain name is a subdomain used in login URL and application URLs across your Salesforce org, including sites and Visualforce pages. Understand what determines your org’s URL formats and the structure of those formats.">My Domain URL formats</a> and
              determine which of those host names your My Domain change updates. If your project
              involves renaming your My Domain, all the host names in those lists change. If you
              plan to enable and deploy enhanced domains, review the <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_url_format_changes_enable_enhanced.htm&amp;release=264.0.0&amp;type=5" title="Understand how login and application URL formats changed when enhanced domains, the latest version of My Domain, were deployed. These changes apply only to orgs created in June 2022 or earlier.">changes</a> specific to that
              deployment. And if you plan to enable <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains.htm&amp;release=264.0.0&amp;type=5" title="With partitioned domains, My Domain host names for your Developer Edition org, demo org, patch org, sandbox, scratch org, or Trailhead Playground include a word related to the org type. For example, partitioned domains for Developer Edition and patch orgs include the word develop. Partitioned domains allow Salesforce to maximize the availability of your orgs by gradually rolling out delivery changes. And it’s easier to identify an org by a URL when the domain is partitioned.">partitioned domains</a> in a non-production org,
              review the list of host names that contain the partition name after the
              change.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e98 ">Note whether your login URLs change</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e101 ">If your My Domain login URL or site URL changes, authentication updates are
              required. Determine whether these changes apply to your My Domain change. Then note
              the authentication updates required and any third parties involved with those
              updates. For details, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_auth_update_determine.htm&amp;release=264.0.0&amp;type=5" title="If your My Domain login URL or site URL changes, authentication updates are required. Determine whether these changes apply to your My Domain change. Then understand the types of updates required.">Determine the Required Authentication Updates After a My Domain Change</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e98 ">Create an inventory of hard-coded Salesforce org URLs</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e101 ">
              <p>If your URLs change, some steps are required before and after you deploy your
                My Domain change. Search all your Salesforce orgs for hard-coded URLs that point to
                the Salesforce org where you’re making the My Domain change. Create an inventory so
                that you can address these URLs before or after you deploy your My Domain
                change.</p>
              <p style="margin-bottom:0;">To search your Salesforce code, download the metadata for each of your
                Salesforce orgs via a tool such as <a href="https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm" target="_blank">Salesforce CLI</a>.
                Then use a code editor such as Microsoft Visual Studio to search for URLs for the
                org in which you plan to change the My Domain.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e98 ">Identify the features that require an update</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e101 ">For a list of items to update before and after your My Domain change, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_guidelines.htm&amp;release=264.0.0&amp;type=5" title="When you deploy a change your My Domain, your Salesforce org’s login URL and application URLs change. URLs that are dynamically constructed—for example, URLs generated via the DomainCreator Apex class—use the new URLs automatically. However, some Salesforce functionality requires an update to work with your new URLs. Similarly, custom code, your network configuration, and third-party integrations that use the old URLs require updates. To ensure a smooth transition to your new URLs, update references to your old URLs.">Update Your Org for My Domain Changes</a>. However, you probably don’t use every feature on
              the list. Identify the updates to make as part of your testing and deployment
              process. Optionally, you can use the example <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan_checklist_pre.htm&amp;release=264.0.0&amp;type=5" title="The items on this checklist don’t require the new My Domain URLs to be accessible.">pre-deployment</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan_checklist_post.htm&amp;release=264.0.0&amp;type=5" title="The items on this checklist require your new My Domain URLs, so you can only complete them after you deploy the new My Domain.">post deployment</a> task checklists to track the
              items to update and test.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e98 ">Review recommended practices and identify any additional changes </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e101 ">Salesforce <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan_recommendations.htm&amp;release=264.0.0&amp;type=5" title="Before you deploy a change to your My Domain, consider configuring a custom domain to serve your sites, and review your My Domain settings. Review recommendations for testing and go-live plans. Understand the steps that you can make only after you deploy a My Domain change, and follow recommendations to minimize disruption during your deployment. After you complete testing, notify users, enable redirection logging, and determine when to disable redirections.">recommends several steps</a>
              before and after you deploy a My Domain. Determine which recommendations to adopt,
              and include any relevant steps in your testing and go-live plans. Also factor those
              steps into your project timelines. For example, if you decide to set up a custom
              domain to serve your sites, include the time required for that project in your
              overall project timeline.</td>

          </tr>
        </tbody>
      </table>

## Determine Your Project Participants

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151015e296">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151015e299">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e296 ">Identify participants for the required updates</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e299 ">
              <p>Now that you know which of your features are impacted, determine who can make
                the required changes. For example, if your My Domain change requires an update to
                your domain allowlists, identify who can make that update.</p>
              <p style="margin-bottom:0;">Review your
                integrations and external applications, then determine the involvement and support
                required from each third party. For example, if your My Domain change requires
                updating authentication settings, connect with your identity provider
                (IdP).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e296 ">Identify testers</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e299 ">Use the list of impacted features and your test plan to identify testers. If
              possible, include knowledgeable end users in your testing, especially for key
              features. Many tasks in Salesforce can be performed in multiple ways. These users
              can uncover issues that automated tests can miss.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e296 ">Identify communication owners</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e299 ">Using your communication plan, identify the owners for each communication in
              your project participant list.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e296 ">Identify go-live participants</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e299 ">Use your go-live plan to determine participants for that event. In addition to
              people assigned specific tasks, identify anyone required to resolve potential issues
              discovered during testing. For example, if your custom domain serves your Experience
              Cloud site, arrange for coverage with the DNS provider and any external hosting
              providers.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e296 ">Collect contact information</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e299 ">Collect contact information for all project participants. For anyone involved
              in updating production, collect phone numbers and backup contacts. If you plan to
              publish a contact sheet for the go-live in production, verify whether the go-live
              participants are comfortable sharing their contact information with the
              group.</td>

          </tr>
        </tbody>
      </table>

## Develop Testing, Communication, and Go-Live Plans

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151015e374">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151015e377">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e374 ">Identify any features that automated tests cover</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e377 ">Review any automated tests that you plan to run as part of your verification.
              Identify features that are impacted by the My Domain change that are covered by
              these tests. This information can help you prioritize your testing.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e374 ">Create a test plan</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e377 ">Regardless of whether you have a small or large team for testing, a test plan
              helps ensure that you cover the required areas of testing. For more recommendations
              on test plans, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan_recommendations.htm&amp;release=264.0.0&amp;type=5" title="Before you deploy a change to your My Domain, consider configuring a custom domain to serve your sites, and review your My Domain settings. Review recommendations for testing and go-live plans. Understand the steps that you can make only after you deploy a My Domain change, and follow recommendations to minimize disruption during your deployment. After you complete testing, notify users, enable redirection logging, and determine when to disable redirections.">Review Recommended Practices for a My Domain Change</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e374 ">Determine how to capture testing results</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e377 ">
              <p>Provide a standard method for reporting issues discovered during testing. As
                you resolve issues, note the changes that are made in the sandbox. You can use that
                list to update production.</p>
              <p style="margin-bottom:0;">Some items that you uncover can only be performed after
                the change is deployed and your new My Domain URLs are available. Include these
                items in a checklist for the tasks to perform after you deploy in
                production.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e374 ">Develop a communication plan</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e377 ">
              <p>A My Domain change can impact users who log in to your Salesforce org and
                external users, such as visitors to your Experience Cloud sites. As part of your
                planning, develop a communication plan, and identify the owners for each
                communication. For more information on recommended communications, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan_comms.htm&amp;release=264.0.0&amp;type=5" title="A My Domain change can impact users who log in to your Salesforce org, and it can impact external users, such as visitors to your Experience Cloud sites. Review recommendations about communicating to these groups before and after you deploy the change.">Notify Users and Customers About a My Domain Change</a>.</p>
              <p style="margin-bottom:0;">After you identify the owners, confirm the lead time required
                for each communication method. As part of your plan, specify the conditions
                required before each communication is sent and methods for the owners to get
                updates on the status of the project.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e374 ">Create a go-live plan</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e377 ">A go-live plan ensures that you complete the essential steps when you deploy
              the change in production. For more recommendations on a go-live plan, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan_recommendations.htm&amp;release=264.0.0&amp;type=5" title="Before you deploy a change to your My Domain, consider configuring a custom domain to serve your sites, and review your My Domain settings. Review recommendations for testing and go-live plans. Understand the steps that you can make only after you deploy a My Domain change, and follow recommendations to minimize disruption during your deployment. After you complete testing, notify users, enable redirection logging, and determine when to disable redirections.">Review Recommended Practices for a My Domain Change</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e374 ">Develop a rollback plan</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e377 ">
              <p>The best deployment plans include contingency planning. If you discover a
                high-impact issue that can’t be resolved quickly during your go live, you can
                restore your original My Domain state. Define a plan for rolling back to the
                previous state.</p>
              <p>To roll back a deployed My Domain change, typically you provision
                and deploy a change with your previous My Domain details. In the rollback plan,
                include reversing the changes made after you deployed the My Domain change and
                testing again.</p>
              <p style="margin-bottom:0;">Because reversing a deployed My Domain change involves
                deploying another My Domain change, it can impact existing redirections. For more
                information, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections.htm&amp;release=264.0.0&amp;type=5" title="When you deploy a change to your My Domain, Salesforce redirects multiple host names automatically. Learn about the types of redirections, how to log redirections for the host names that Salesforce hosts for your org, and how you can control these redirections.">My Domain Redirections</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Schedule Your My Domain Change

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151015e497">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151015e500">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e497 ">Identify or create a sandbox for testing</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e500 ">
              <p>Decide the sandbox or sandboxes to use when you test the My Domain change.
                Confirm when the sandboxes are available, and identify any steps and lead time
                required to grant access to your testers.</p>
              <p>For more information on sandboxes, see
                <a href="https://help.salesforce.com/s/articleView?id=platform.deploy_sandboxes_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Sandboxes: Staging
                  Environments for Customizing and Testing</a> in Salesforce Help and the <a href="https://trailhead.salesforce.com/content/learn/modules/nonprofit-success-pack-maintenance/set-up-a-sandbox-in-your-salesforce-org" target="_blank">Set Up a Sandbox in Your Salesforce Org</a>
                unit in Trailhead.
              </p>
              <p style="margin-bottom:0;">You can’t test enabling partitioned domains in a sandbox.
                If you have multiple orgs of the same non-production type, you can test
                partitioned domains before enabling them in other orgs of the same type. For
                example, you can enable partitioned domains in a Developer Edition org that you
                use less often before you enable the feature in your primary Developer Edition
                org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e497 ">Determine your target project dates and dependencies</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e500 ">
              <p>To determine your target dates, discuss the project with stakeholders. If your
                My Domain change requires the completion of another project, work closely with the
                owner of that project to align the dates. If other projects require the new My
                Domain URLs, discuss their targeted completion date, then align the project dates
                and expectations.</p>
              <p style="margin-bottom:0;">If your My Domain change includes enabling and deploying
                enhanced domains, that feature is enforced in Winter ’24. To verify when enhanced
                domains are deployed or required in your org, you can find that information on the
                My Domain Setup page. To find the specific date that you get a release, go to
                <a href="https://status.salesforce.com/" target="_blank">Trust
                  Status</a>, search for your My Domain name, and select your Salesforce
                instance. Then select the <strong class="uicontrol">Maintenance</strong> tab. For more
                information, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_get_system_info.htm&amp;release=264.0.0&amp;type=5" title="Get information about system performance and availability from trust.salesforce.com. This trust page reports status information based on your Salesforce instance. If you don’t know your instance, use your My Domain name to look it up.">Get Your Org Status and Upcoming Maintenance Dates with My Domain</a>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e497 ">Choose your testing and deployment windows</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e500 ">
              <p>Identify any other projects planned or in flight during your planned project
                timeline, which Salesforce sandboxes those projects plan to use, and any overlapping
                feature changes. Given that project information, plus your project scope and
                participants, coordinate with your participants to determine the timeline for
                deploying the My Domain change in a sandbox, testing, and capturing test
                results.</p>
              <p style="margin-bottom:0;">Estimate the amount of time required to resolve any issues that arise,
                and then schedule a target deployment window for production. To minimize the
                impact on your users and customers, we recommend that you deploy your new My
                Domain when your org receives minimal traffic, such as during the
                weekend.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e497 ">Finalize and share your schedule</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d151015e500 ">After collecting input from all participants, share and confirm the timeline
              and the primary points of contact for participants and stakeholders.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")
- [Plan for a My Domain Change](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan.htm&release=264.0.0&type=5 "Whether you change your My Domain to update your brand, to adopt enhanced domains, or to enable partitioned domains, the URLs that Salesforce hosts for your org change. Those changes can have a large impact, and making the required updates can seem like a daunting project. To make the process as smooth as possible for you, your users, and your customers, review the high-level steps, the recommended practices, and how to reduce the impact on your users and customers.")