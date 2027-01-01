---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ca9929cecc098a2fd10d36fc8c9a3a55b96417c71be5acf1280627c0f618070
title: Add the Persona-Based Summary Component to Person Account Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_add_persona_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_add_persona_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44b12dc5c7bfd7ff62fb3fb724b09f2f214d260118523f4af5952a86d6f13da3
description: To show generative AI summaries to healthcare users, add the Persona-Based Summary Lightning web component to your Person Account page layouts and map each instance to the flow for that persona.
products:
  - Health
release: "264"
---
# Add the Persona-Based Summary Component to Person Account Pages

To show generative AI summaries to healthcare users, add the Persona-Based Summary Lightning web component to your Person Account page layouts and map each instance to the flow for that persona.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d203471e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d203471e64 ">To edit Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203471e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Add the component to the Person Account page layout for each persona: member, patient, individual provider, and facility provider.

1. Open a Person Account record for the persona whose page layout you want to update.
2. Click the Setup gear, and then select **Edit Page**.
3. In the Components panel, search for **Persona-Based Summary Component**.
4. Drag the component onto the page in a horizontal or vertical position.
5. Map the component to the flow for the persona.
    1. For a member Person Account page, select **Generate Member Summary**.
    2. For a patient Person Account page, select **Generate Patient Summary**.
    3. For an individual provider Person Account page, select **Generate Provider Summary**.
    4. For a facility provider Person Account page, select **Generate Provider Summary**.
6. Save your work and activate the page.
7. Repeat for the Person Account page layout for each remaining persona.