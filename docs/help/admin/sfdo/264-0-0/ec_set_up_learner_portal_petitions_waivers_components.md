---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f7ffdc9c9bc31651cd505e002b202c8e37b754780bf3f17717c593bb9da4165
title: Set Up Your Learner Portal with Petitions and Waivers Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_learner_portal_petitions_waivers_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learner_portal_petitions_waivers_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 475a1f7fb083be96c9a1485e8d75b69bc9228b9c49af8773bb50a4a324a22147
description: Use Experience Builder to add the petitions and waivers components to your learner portal, and then configure them.
products:
  - Education
release: "264"
---
# Set Up Your Learner Portal with Petitions and Waivers Components

Use Experience Builder to add the petitions and waivers components to your learner portal, and then configure them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114913e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114913e75 ">To set up your learner portal with petitions and waivers components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114913e75 ">
              <p>Education Cloud Full Access permission set</p>
              <p>AND</p>
              <p>Create and Set Up
                Experiences</p>
              <p>AND</p>
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p>Omnistudio Admin
                permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio Admin User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- To create an Experience Cloud site, first enable Digital Experiences for your org and register the domain. See [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US).
- Be a member of the site, either as a Salesforce admin, or an experience admin, publisher, or builder.
- To configure pages and components, and control access to them, set up a learner portal. See [Set Up an Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_an_education_portal.htm&language=en_US).

1. Assign the required permission set licenses to the student.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click the student’s name.
    3. Make sure that the user license is **Customer Community Plus** and the profile is **Customer Community Plus User**.
    4. In the Permission Set License Assignments related list, click **Edit Assignments**.
    5. Select these permission set licenses.
        
        - Education Cloud for Experience Cloud User
        - Omnistudio User
        - Product Catalog Management Viewer
        - Unified Catalog Community User
    6. Save your changes.
    7. In the Permission Set Assignments related list, click **Edit Assignments**.
    8. Select these permission sets.
        
        - Education Cloud for Experience Cloud User
        - Omnistudio User
        - Product Catalog Management Viewer
        - Unified Catalog Community User
    9. Save your changes.
2. Enable access to the required objects.
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    2. Under Default Sharing Settings, click **Edit**.
    3. Modify access for objects as shown:
        
          
        | Object | Default Internal Access | Default External Access |
        | --- | --- | --- |
        | Catalog | Public Read Only | Public Read Only |
        | Omni Process | Public Read Only | Public Read Only |
        | Product | Public Read Only | Public Read Only |
        | Product Configuration Flow | Public Read Only | Public Read Only |
        | Product Configuration Flow Parameter | Public Read Only | Public Read Only |
        | Product Component Group | Public Read Only | Public Read Only |
        | Product Component Group Override | Public Read Only | Public Read Only |
        | Product Related Component Override | Public Read Only | Public Read Only |
        | Service Catalog Request | Public Read/Write | Public Read/Write |
    4. Save your changes.
3. Apply Public Read only permission to any other Education Cloud objects needed to execute the forms.
4. To ensure fields are visible, apply Visible field-level security on these object fields for the Customer Community Plus User profile.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <thead class="slds-text-title_caps ">
                <tr><th class="slds-cell-wrap" scope="col" id="d114913e457">Object</th>
                <th class="slds-cell-wrap" scope="col" id="d114913e460">Fields</th>
              </tr></thead>
              <tbody><tr class="">
                <td class="slds-cell-wrap" data-label="Object" headers="d114913e457">Omni Process Compilation</td>
                <td class="slds-cell-wrap" data-label="Fields" headers="d114913e460">
                  <p>Content</p>
                  <p>Sequence</p>
                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Object" headers="d114913e457">Case</td>
                <td class="slds-cell-wrap" data-label="Fields" headers="d114913e460">Case Source</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Object" headers="d114913e457">Product</td>
                <td class="slds-cell-wrap" data-label="Fields" headers="d114913e460">UsedFor</td>
              </tr>
            </tbody></table>
5. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites** under Digital Experiences.
6. Do one of these actions:
    
    \- To create an Experience Cloud site, see [Create an Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_education_portal.htm&language=en_US&type=5).
    
    \- To use an existing Experience Cloud site, click **Workspaces** for the site.
7. Under My Workspaces, click **Builder**.
8. Remove unnecessary components.
9. Add and configure a unified catalog page.
    1. Do one of these actions:
        
        \- To create a unified catalog page, click the Page Properties icon on top, and select **\+ New Page**, select **Standard Page**, select a preferred layout, and then click **Next**. Enter unified catalog as the name, enter a URL, and click **Create**.
        
        \- To use an existing page, open the page from Page Properties.
    2. Click **Components** on the top left, find and select the **Unified Catalog** component and drag it to the page.
    3. In Record ID, enter the ID of the catalog that you created. See [Create a Service in Unified Catalog](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_service_unified_catalog.htm&release=264.0.0&type=5 "Use Unified Catalog to create a service request that you can tailor to your needs.").
10. Apply additional customizations as required, then preview and publish the site. See [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&language=en_US).