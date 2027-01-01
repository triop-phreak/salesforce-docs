---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e55faec7b5af5e76dc311e7080e4f039dd8d3561be21c6ec0e94799c1842bdd7
title: Turn On Org Settings for the Applicant and Grantee Support Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_turn_on_org_settings_grantseeker_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_turn_on_org_settings_grantseeker_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56f2f2a5d098d0b6e9c0df176351c62b74d5c6a1648dc20c6b1c3af83f0ed1e4
description: Enable Einstein, Agentforce, Grantmaking, Chatter, and Digital Experiences settings in Setup before you create the Applicant and Grantee Support Agent.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Turn On Org Settings for the Applicant and Grantee Support Agent

Enable Einstein, Agentforce, Grantmaking, Chatter, and Digital Experiences settings in Setup before you create the Applicant and Grantee Support Agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

Before you begin, confirm that your org has the required licenses. See [Applicant and Grantee Support Agent Requirements](https://help.salesforce.com/s/articleView?id=ind.grmk_grantseeker_agent_requirements.htm&release=264.0.0&type=5 "Review the licenses, permission sets, and org settings required before you set up the Applicant and Grantee Support Agent.").

1. Verify that Einstein is turned on.
    
    1. From Setup, enter Einstein Generative AI in the Quick Find box, then select **Einstein Setup**.
    2. Confirm that **Einstein** is turned on. If it isn't, turn it on.
    
    Einstein is already enabled in eligible orgs.
2. Turn on Grantmaking and turn on the Applicant and Grantee Support Agent sub-settings.
    1. From Setup, enter Grantmaking Settings in the Quick Find box, then select **Grantmaking Settings**.
    2. Turn on **Grantmaking** and click **Save**.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_warning.png)
        
        Warning After you turn on Grantmaking, you can't turn it off. For full steps, see [Turn On Grantmaking](https://help.salesforce.com/s/articleView?id=ind.psc_enable_grantmaking_settings.htm&language=en_US).
    3. In the Applicant and Grantee Support Agent section, turn on **Grantseeker Agent for external users** and **Grantseeker Agent for internal employees**, then click **Save**.
3. Turn on Chatter.
    
    1. From Setup, enter Chatter Settings in the Quick Find box, then select **Chatter Settings**.
    2. Click **Edit**, select **Enable Chatter**, then click **Save**.
    
    Chatter is required to make the Grantmaking Experience Cloud site template available.
4. Turn on Digital Experiences.
    
    1. From Setup, enter Digital Experiences in the Quick Find box, then select **Settings**.
    2. Select **Enable Digital Experiences**.
    3. Select **Enable Experience Workspaces** and click **Save**.
    
    Digital Experiences is required to create the Grantmaking Experience Cloud site.

After you turn on all required settings, set up the Applicant and Grantee Support Agent. See [Set Up the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantseeker_agent.htm&release=264.0.0&type=5 "Create your own Applicant and Grantee Support Agent from the template and configure the agent user's permissions.").