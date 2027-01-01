---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56dae03ee7530d6d8e7e58b34dbfe5e543b853ed27376cb05787ce40f8922260
title: Configure Customer Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_configure_life_sciences_with_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_configure_life_sciences_with_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 013c27b7556829c5c875492ae75241e4eed6acb6e7f0cde2fb4264f798d60386
description: Accelerate time to market and reduce setup complexity for field sales representatives by using an AI assistant to automatically deploy starter configurations, establish territory hierarchies, and provision test visit data in a new Life Sciences Cloud org.
products:
  - Life Sciences
release: "264"
---
# Configure Customer Engagement

Accelerate time to market and reduce setup complexity for field sales representatives by using an AI assistant to automatically deploy starter configurations, establish territory hierarchies, and provision test visit data in a new Life Sciences Cloud org.

These steps require certain editions and permissions. See [Requirements](https://help.salesforce.com/s/articleView?id=ind.lsc_setup_life_sciences_with_ai_skills.htm&release=264.0.0&type=5 "Configure a new Life Sciences org for field sales representatives through a guided conversation with an AI coding assistant, such as Claude Code or Agentforce Vibes, and Salesforce CLI. When you ask the assistant to set up Life Sciences, the Customer Engagement set up skill validates prerequisites, deploys the starter configuration, creates a three-level territory hierarchy, assigns the representative and admin to the territory, provisions a field sales representative, creates test visit data, and summarizes the results.") for details.

1. Connect the assistant to the target org and install Salesforce Skills.
    
    1. Connect the assistant to the target org through Salesforce CLI as an admin with the required access.
    2. Create a Salesforce DX project.
    3. Install Salesforce Skills in the project.
    
    - If you use Claude Code, from the project directory run this command.
        
        ```
        ! npx skills add forcedotcom/sf-skills --agent claude-code --skill '*' --project --copy
        ```
        
        Reload the skills registry with `/reload-skills`, and verify the registered skills with `/skills`.
    - If you use Agentforce Vibes, skip the install. Skills are installed and updated automatically.
2. Ask the assistant to check that the org is ready for Life Sciences setup.
    
    For example, enter “Set up Life Sciences for a field sales representative in my connected org.”
    
    1. Review the read-only prerequisite checks that the assistant runs for admin access, required permission sets, Life Sciences settings, sharing recommendations, and supporting Salesforce features.
    2. Review each category marked Pass, Fail, or Warning.
    3. Follow the remediation steps for each failure, and review each warning with your implementation team.
    4. Before the assistant deploys or creates configuration, confirm the setup plan.
3. Tell the assistant to deploy the Life Sciences starter configuration.
    
    The deployment includes objects, profiles, configuration records, layouts, and FlexiPages.
    
    1. When the assistant asks which page layouts and Lightning pages to include, select the pages you want.
    2. When the assistant asks for approval to deploy, approve the deployment.
    3. Review the deployment summary, and resolve any failure before you continue.
4. Review the territory hierarchy, and tell the assistant to create it.
    1. Review the proposed names for the territory type, territory model, region, district, and territory.
        
        Accept the names or provide replacements.
    2. Review the proposed three-level hierarchy and record-access settings.
        
        Accounts have Read access, Contacts have Edit access, and Cases and Opportunities have no access.
    3. Tell the assistant to create the territory type, territory model, region, district, and territory.
    4. Review the activation warning, and approve activation only when the hierarchy and access settings are correct.
5. Create the field sales representative user and assign the required access.
    1. Review the user details that the assistant fills in, and update them if needed.
        
        The assistant fills in the first name, last name, email, username, and alias. The email address is required so the representative can receive notifications and the password link.
    2. After the assistant creates the user, open the email inbox and copy the temporary password.
    3. Sign in with the representative’s credentials, and create a new password when prompted.
    4. Tell the assistant to assign the required permission set, and then verify the permission sets and territory assignment.
    5. Review the provisioning summary, and confirm that the representative is active and has the required access and territory assignment.
6. Ask the assistant to create test visit data, and then confirm the visit in the iPad app.
    1. Tell the assistant to create a test provider visit.
    2. Tell the assistant to generate the mobile metadata required to validate the field sales experience in the Life Sciences Cloud iPad app.
    3. Install the Life Sciences Cloud mobile app on your iPad.
    4. Sign in to the Life Sciences Cloud iPad app with the representative’s credentials, and confirm that the visit appears.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note The initial sync downloads org data and the mobile metadata cache. The first sign-in can take 3 to 5 minutes.
    5. From the Home page, go to the Visits tab, and then tap the visit name to open the details page.
    6. Confirm that the target visit appears in the list and opens without errors.
        
        For example, confirm that Visit 00000001 for Dr. Aaron Morita appears. You can ask the assistant, “Do you see Visit 00000001 for Account Dr. Aaron Morita in the iPad app?”
    7. Confirm that the assistant created the test records in this order.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128220e323">
                      <p style="margin-bottom:0;"><strong>Step</strong></p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128220e330">
                      <p style="margin-bottom:0;"><strong>Object / Entity</strong></p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128220e337">
                      <p style="margin-bottom:0;"><strong>Required Parent / Lookup</strong></p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128220e344">
                      <p style="margin-bottom:0;"><strong>Key Fields &amp; Configuration</strong></p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128220e351">
                      <p style="margin-bottom:0;"><strong>Verification Criteria</strong></p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e323 ">1</td>

                    <td data-label="Object / Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e330 ">Account</td>

                    <td data-label="Required Parent / Lookup" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e337 ">None (Root)</td>

                    <td data-label="Key Fields &amp; Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e344 ">Account Name, Owner</td>

                    <td data-label="Verification Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e351 ">Record exists (e.g., Dr. Aaron Morita) and is
                      owned by the field sales rep.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e323 ">2</td>

                    <td data-label="Object / Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e330 ">Healthcare Provider</td>

                    <td data-label="Required Parent / Lookup" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e337 ">Account (AccountId)</td>

                    <td data-label="Key Fields &amp; Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e344 ">Provider Details</td>

                    <td data-label="Verification Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e351 ">Linked directly to the created Account
                      record.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e323 ">3</td>

                    <td data-label="Object / Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e330 ">Visit</td>

                    <td data-label="Required Parent / Lookup" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e337 ">Account (AccountId) &amp; Territory
                      (Territory2Id)</td>

                    <td data-label="Key Fields &amp; Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e344 ">Visit Name, Owner, Territory</td>

                    <td data-label="Verification Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e351 ">Record exists (e.g., Visit 00000001), owned by
                      the rep, and mapped to the Level-3
                      Territory.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e323 ">4</td>

                    <td data-label="Object / Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e330 ">Provider Visit</td>

                    <td data-label="Required Parent / Lookup" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e337 ">Visit &amp; Healthcare Provider</td>

                    <td data-label="Key Fields &amp; Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e344 ">Junction Details</td>

                    <td data-label="Verification Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e351 ">Correctly links the Visit record to the target
                      Healthcare Provider.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e323 ">5</td>

                    <td data-label="Object / Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e330 ">Product Detailing</td>

                    <td data-label="Required Parent / Lookup" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e337 ">Visit</td>

                    <td data-label="Key Fields &amp; Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e344 ">Product &amp; Discussion Details</td>

                    <td data-label="Verification Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d128220e351 ">Sample and discussion records are populated and
                      attached to the Visit.</td>

                  </tr>
                </tbody>
              </table>
7. Review the Life Sciences Cloud setup summary.
    
    When setup finishes, check each area in the Life Sciences Cloud Setup Complete summary.
    
    - Prerequisites: Confirm every org prerequisite.
    - Deployments: Verify that objects, profiles, configuration records, <N> layouts, <N> FlexiPages, and 28 trigger handlers are deployed and active.
    - Territory structure: Confirm that territory model is active and includes level-3 territory.
    - User and permissions: Verify that user <firstName> <lastName> (<username>) has the LSC Custom Profile and these permission sets.
        
        - Life Sciences Core
        - Life Sciences Field Sales Representative
        - Health Cloud Starter
        - Life Sciences Key Account Management
        
        Confirm that both the user and the admin are assigned to the right territory name.
    - Records and cache: Check that the account, healthcare provider, and visit under the created territory are present, along with product detailing records and the generated mobile metadata cache.
    
    Confirm that the summary displays this message: “The org is ready for Life Sciences Cloud field sales workflows.”