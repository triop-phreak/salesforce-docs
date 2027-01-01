---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 902986faa7f9f1642c5cec0d61f6cd373455143857716b0178d6da4d12de3725
title: Preview the Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_wpm_preview_the_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_preview_the_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7750fb1bdfbf2ca1ac577d1dc3dd3201410ca18125b7f733af909f5ea675a2
description: After creating personalized content, you can use the Web Personalization Manager to preview the content from the perspective of specific site visitors. The preview function helps ensure a consistent and engaging personalized experience before publishing.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Preview the Experience

After creating personalized content, you can use the Web Personalization Manager to preview the content from the perspective of specific site visitors. The preview function helps ensure a consistent and engaging personalized experience before publishing.

1. From the Personalization Experiences menu option, select a personalization experience.
    
    To create an experience, see [Creating a Personalization Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_create_personalization_experiences.htm&release=264.0.0&type=5 "A personalization experience helps you tailor the content displayed on your website, ensuring that it appears at the right moment and location. Each personalization experience is based on an available personalization point. You can create multiple personalization experiences and designate specific ones for different web pages. When creating a personalization experience, you can use an experience template or personalize page elements yourself.").
2. From the Personalization Decisions and Cohorts menu, select a decision or cohort that you want to base the preview experience on.
    
    | option | description |
    | --- | --- |
    | Select a preconfigured decision | Select a decision from the menu to preview personalized content based only on that decision. The preview ignores any preconfigured targeting rules. |
    | Select a cohort | When an experiment is defined on the personalization point, the cohorts defined for the experiment appear at the top of the selection menu. To preview personalized content curated for a particular group, select the cohort for that specific sampling. |
    | Select **Current User Decision** | Select this option to preview personalized results generated using targeting rules for the current user. |
3. Click **Preview**.
4. Check that the personalized content shows the expected values. Test any JavaScript interactions, such as carousel navigation.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note You can cancel the preview any time,. Canceling a preview in Web Personalization Manager triggers the revert() hook. If the template includes a revert() hook, check that its cleanup code undoes the custom changes it is intended to remove, such as event listeners, timers, or changes to page elements. See [How JavaScript and Lifecycle Hooks Work in Web Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_javascript.htm&release=264.0.0&type=5 "Add custom behavior to personalized web content with optional lifecycle hooks that prepare content, add interactions, and clean up custom changes.").

#### See Also

- [Manually Personalize Page Elements](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_manually_personalize_page_elements.htm&release=264.0.0&type=5 "The Web Personalization Manager enables you to modify HTML elements manually. Using the visual editor interface, you can select multiple elements on individual web pages, and modify attributes to provide personalized content to site visitors.")
- [Use Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_use_predefined_templates.htm&release=264.0.0&type=5 "You can use custom experience templates to add your personalized content to the website, or replace existing content with personalized options. Experience templates offer the benefits of reuse and extensive styling flexibility, enabling you to customize a wide range of attributes efficiently. Experience templates also provide faster creation, support for personalization features like product recommendations, and greater stability, especially on complex pages.")
- [Create an Experiment](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_create.htm&release=264.0.0&type=5 "Create and run experiments to determine which recommender or personalized content performs best for a defined personalization point. Selecting metrics for the experiment to measure, and creating targeting rules for selecting eligible participants, you can test recommender effectiveness against control and variant cohorts that you define.")