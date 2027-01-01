---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d5987cd0c43512a78ae0c72780e1fbdbe550bd49f716093cff942ea99ccc130
title: Einstein Skills Generator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_einstein_skills_generator.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_einstein_skills_generator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: deed373147724ed328e26c9a559027858ccf8b002af5e77470700fa088642b1f
description: Use generative AI to find skills and associate them with your learning courses and learning programs with Einstein Skills Generator.
products:
  - Education
release: "264"
---
# Einstein Skills Generator

Use generative AI to find skills and associate them with your learning courses and learning programs with Einstein Skills Generator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              with Education Cloud and the Agentforce for Education add-on license.</p>
            <p style="margin-bottom:0;">To purchase
              the Agentforce for Education add-on, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

As the final step in the Learning Wizard, Einstein Skills Generator offers skills relevant to the learning course or learning program you’re creating. You can select any of Einstein’s suggested skills or choose from the skills you’ve used before.

![Einstein’s suggested skills](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/skills_generator_suggestions.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Generative AI can produce inaccurate or harmful responses. Review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

## Einstein and Data Usage in Skills Generator

Einstein Skills Generator is a usage-based product. The Skills Generator prompt sends data to Einstein from the learning record you’re creating, including course or program name and academic level. Selected skills are stored as unique learning achievement records.

Usage accumulates every time you generate skills by clicking Suggest Skills or Suggest More Skills. Previously returned skills are included in the Suggest More Skills prompt so that Einstein doesn’t return duplicates. Reach out to your Salesforce account executive if you have questions.

SEE ALSO:

- [Enable Einstein Skills Generator](https://help.salesforce.com/s/articleView?id=sfdo.ec_enable_einstein_skills_generator.htm&release=264.0.0&type=5 "Configure Salesforce to enable Einstein Skills Generator in the Learning Wizard.")
- [Add Skills to a Learning Course or Learning Program](https://help.salesforce.com/s/articleView?id=sfdo.ec_add_skills_to_a_learning_course_or_learning_program.htm&release=264.0.0&type=5 "As you create a learning course or learning program, use Einstein to suggest skills that fit the course, or choose from the skills that you’ve used before.")
- [Einstein Usage](https://help.salesforce.com/s/articleview?id=ai.generative_ai_usage.htm)
- [Einstein and Data Usage](https://help.salesforce.com/s/articleview?id=xcloud.admin_einstein_features_data_usage.htm)