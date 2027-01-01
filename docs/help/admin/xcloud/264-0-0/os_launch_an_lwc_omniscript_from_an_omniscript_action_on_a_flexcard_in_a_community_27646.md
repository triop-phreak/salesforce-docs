---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd8c40bc356763bea57bf91d361fe6ca0ff5a688a1b4020d340082a6a0f1397a
title: Launch an Omniscript from an Omniscript Action on a Flexcard in Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launch_an_lwc_omniscript_from_an_omniscript_action_on_a_flexcard_in_a_community_27646.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launch_an_lwc_omniscript_from_an_omniscript_action_on_a_flexcard_in_a_community_27646.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d684dd6ba444ed8ee7c396540ee537794dc0e78ffcb8b81a942ab27d32b00cbb
description: Omnistudio supports Omniscripts launched from Flexcards in Experience Builder. With the Omniscript for Experience Builder component, you can load a dynamic Omniscript launched from a Flexcard Action element into an Experience Cloud page.
products:
  - Omnistudio
release: "264"
---
# Launch an Omniscript from an Omniscript Action on a Flexcard in Experience Cloud

Omnistudio supports Omniscripts launched from Flexcards in Experience Builder. With the Omniscript for Experience Builder component, you can load a dynamic Omniscript launched from a Flexcard Action element into an Experience Cloud page.

Before you begin, add and configure the Omniscript Action element on a Flexcard. See [Launch an Omniscript from a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_launch_an_omniscript_from_a_flexcard_27563.htm&release=264.0.0&type=5 "Set up a Flexcard to call an Omniscript that updates the Flexcard’s data source. For example, users enter their account ID on a Flexcard. Then, when they click the Omniscript action, Omnistudio passes the entered value and launches a form that updates their account information.").

The Experience Cloud page created in this task serves as a dynamic placeholder and builds its URL from the type and subtype of the Omniscript in the linked Flexcard's actions. If you're working with an Aura site, the page must contain the Omniscript for Experience Cloud component, which doesn’t require pre-defined values for its type and subtype fields. This page is a central repository for all such components used within the Experience Cloud site. Regardless of the number of actions utilized on the site, an Open Omniscript action directs to this page, where the Omniscript associated with the clicked action is active. If you're working with a Lightning Web Runtime (LWR) site, you don't need to add this component. Instead, you can select the **Load Omniscript from URL** checkbox.

1. Create an Experience Cloud page with the URL /lwcos and the page name lwcos.
    
    See [Creating Custom Pages with Experience Builder](https://help.salesforce.com/articleView?id=community_builder_create_page.htm&type=5&language=en_US).
2. Depending on whether you're working with an Aura or LWR site, select one of these options.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d66092e69-option" id="d66092e73">For an Aura site:</th><td style="vertical-align:top;" headers="d66092e69-desc d66092e73">Drag an <strong class="uicontrol">Omniscript for Experience Builder</strong> component into the <samp class="filepath">/lwcos</samp> page.</td></tr><tr class=""><th style="vertical-align:top;" headers="d66092e69-option" id="d66092e88">For an LWR site:</th><td style="vertical-align:top;" headers="d66092e69-desc d66092e88">Select the <strong class="uicontrol">Load Omniscript from URL</strong> checkbox from the Omniscript Options section.</td></tr></tbody></table>
3. Add the Flexcard to the Experience Cloud page that launches the action, such as the Home page or Record Detail page.
    
    See [Add a Flexcard to an Experience Cloud Page](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_flexcard_to_an_experience_page_25183.htm&release=264.0.0&type=5 "After creating and activating your Flexcard, publish the generated component to an Experience Cloud page from the Experience Builder.").