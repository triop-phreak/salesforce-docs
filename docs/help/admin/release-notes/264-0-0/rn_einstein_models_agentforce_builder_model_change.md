---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d5ecbd366699858e3dbbf21654a81f4bf1c853987e3d326f7feed7be6c6e7b8
title: Prepare for Agentforce Builder Engine Upgrade to GPT-5.6 Luna
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_models_agentforce_builder_model_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_agentforce_builder_model_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e48c50b39af81ecdda95f2eef1f1b137fa305e73004e0bc35fff81680342752
description: OpenAI is retiring GPT-4.1 near March 2027. Agents in Sandbox orgs will be upgraded January 4, 2027. Agents in production orgs are planned to be upgraded in early February.
products:
  - Cross Cloud
release: "264"
---
# Prepare for Agentforce Builder Engine Upgrade to GPT-5.6 Luna

OpenAI is retiring GPT-4.1 near March 2027. Agents in Sandbox orgs will be upgraded January 4, 2027. Agents in production orgs are planned to be upgraded in early February.

For agents in production orgs, we recommend upgrading early using the **Upgrade Now** button in Agentforce Builder. Changing the engine model requires thorough testing to ensure continued functionality and expected behavior in your agents. Use the new [Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&language=en_US) to test your agents.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note If your org has **Enable In-Region Model Requests Only** turned on and is in a region where GPT-5.6 Luna is not available, your agents will continue to use GPT-4.1 for the time being.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations or Agentforce 1 editions.

**When:** Agents in Sandbox orgs will be upgraded on a rolling basis starting the week of January 4th. Agents in production orgs will be upgraded on a rolling basis starting in early February.

**Why:** This change is in preparation for OpenAI GPT-4.1’s deprecation.

**How:** To upgrade your agent’s reasoning engine model to GPT-5.6 Luna, open your agent in Agentforce Builder and click the **Upgrade Now** button in the banner. Save and test your agent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note

If you don't see the banner and the upgrade button when you open your agent in Agentforce Builder, and click **New Version** first.

![View of the Upgrade Now button over Agent Summary.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/agentforce/rn_264_agentforce_builder_model_1.png)

The upgrade button makes upgrading faster. Clicking this button adds a `model_config` block without needing to go into Agent Script.

```
model_config:
	model: "model://sfdc_ai__DefaultGPT56Luna"
```

See [Configure Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-model.html) for more details.

After clicking **Upgrade Now**, click **Default Model** under Settings to make further changes to the default model selection.

![Canvas View of Model Selection option after pushing the Upgrade Now button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/agentforce/rn_264_agentforce_builder_model_2.png)

You can also add the `model_config` manually:

1. Open your agent in Agentforce Builder.
2. Toggle the mode to **Script**.
3. After the system: block, add the following code as a top-level block:
    
    ```
    model_config:
                  model: "model://sfdc_ai__DefaultGPT56Luna"
    ```
    
    ![View of code block added in Script view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/agentforce/rn_264_agentforce_new_builder_upgrade_manual.png)
4. Save and test your agent. We recommend the new [Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&language=en_US). First establish a baseline of test results for GPT-4.1, and then test the same agent for 5.6 Luna. Finally, use the testing center to compare the two.

#### See Also

- [_Developer Guide_: Configure Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-model.html)