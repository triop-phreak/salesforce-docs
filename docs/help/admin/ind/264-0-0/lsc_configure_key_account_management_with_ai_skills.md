---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb77658d6b97e2c4726bb9332ebb00c1708bf667ededc460d7e4d921abfe0214
title: Configure Key Account Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_configure_key_account_management_with_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_configure_key_account_management_with_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c9820977ed78b26921259a17d2911df02fc8b2e192d5be72bdb24cb593f6f38
description: Accelerate time to market and reduce setup complexity for key account managers by using an AI assistant to deploy starter configuration, establish a territory hierarchy, seed planning data, and provision a key account manager in a new Life Sciences Cloud org.
products:
  - Life Sciences
release: "264"
---
# Configure Key Account Management

Accelerate time to market and reduce setup complexity for key account managers by using an AI assistant to deploy starter configuration, establish a territory hierarchy, seed planning data, and provision a key account manager in a new Life Sciences Cloud org.

These steps require certain editions and permissions. See [Requirements](https://help.salesforce.com/s/articleView?id=ind.lsc_setup_key_account_management_with_ai_skills.htm&release=264.0.0&type=5) for details.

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
2. Ask the assistant to check that the org is ready for Key Account Management setup.
    
    For example, enter “Set up Key Account Management in my connected org.”
    
    1. Select an existing CLI-connected org, run `sf org login web`, or ask the assistant to start the login.
    2. Review the read-only prerequisite checks that the assistant runs for the managed package, admin permission sets, Life Sciences settings, sharing recommendations, and supporting Salesforce features.
    3. Review each category marked Pass, Fail, or Warning.
    4. Follow the remediation steps for each failure, and review each warning with your implementation team.
    5. Before the assistant deploys or creates configuration, confirm the setup plan.
3. Tell the assistant to deploy the Life Sciences starter configuration.
    
    The deployment includes objects, profiles, configuration records, layouts, and FlexiPages.
    
    1. When the assistant asks you to confirm Account Plan Stakeholder fields, plan statuses, and assessment task categories, accept the defaults or provide your values.
    2. When the assistant asks for approval to deploy, approve the deployment.
    3. Let the assistant activate the required Life Sciences trigger handlers.
    4. Review the deployment summary, and resolve any failure before you continue.
4. Review the territory hierarchy, and tell the assistant to create it.
    1. Review the proposed names for the territory type, territory model, region, district, and territory.
        
        Accept the names or provide replacements.
    2. Review the proposed three-level hierarchy and record-access settings.
        
        Accounts have Read access, Contacts have Edit access, and Cases and Opportunities have no access.
    3. Tell the assistant to deploy the territory metadata and activate the model.
    4. Review the activation warning, and approve activation only when the hierarchy and access settings are correct.
    5. Confirm that the territory hierarchy is Active before you continue to user setup.
5. Create participant roles, planning data, and the key account manager.
    1. Review the proposed participant role on the account plan and the sprint details, including the window duration and status.
        
        Accept the defaults or provide replacements. Then tell the assistant to create the participant role and sprint records.
    2. Tell the assistant to create the healthcare professional (HCP) and healthcare organization (HCO) accounts, with provider details, addresses, product mappings, and territory availability.
    3. Tell the assistant to create goal definitions, goal-product linkages, an action plan template with assessment tasks, template assignments, and territory sharing rules.
    4. Review the user details that the assistant fills in, and update them if needed.
        
        The assistant fills in the first name, last name, email, and username. The email address is required so the key account manager can receive notifications and the password link.
    5. Tell the assistant to assign the required custom profile, permission sets, and leaf-territory alignment for the key account manager and the admin.
    6. Copy the temporary password, and tell the assistant to build the object metadata cache for offline sync.
    7. Review the provisioning summary, and confirm that the records, access, and object metadata cache are active.
6. Review the setup summary, and then confirm the account plan on the iPad.
    
    When setup finishes, review the setup summary and the credentials handoff. Then validate the account planning experience in the Life Sciences Cloud iPad app.
    
    1. Install the Life Sciences Cloud mobile app on your iPad, sign in with the key account manager’s credentials, and confirm that the home screen loads.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note The initial sync downloads org data and the mobile metadata cache. The first sign-in can take 3 to 5 minutes.
    2. Create an account plan.
        
        - Tap **Account Plan**, and then tap **New**.
        - Enter the plan name, and select the target account, such as Partners Healthcare.
        - Enter the SWOT analysis, customer landscape, and competitive landscape details.
        - Save your changes.
    3. Import a plan blueprint.
        
        - Go to the Account Plan Objectives tab.
        - Tap **Import Template**.
        - Select **Immunexis: Secure Q3 Formulary Position**, and expand the hierarchy.
        - Tap **Select All**, tap **Next**, and then tap **Import**.
    4. Confirm that assessment tasks appear under the action plan.
    5. Complete a task and sync.
        
        - Edit an imported task, set the status to **Completed**, and tap **Done**.
        - Start a manual data sync.
        - Confirm that the progress bar updates after the sync finishes.